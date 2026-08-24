import { useMemo, useRef, useState, useEffect, type ElementRef, type MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'

const isCompactDevice =
  typeof window !== 'undefined' &&
  (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768)

const RADIUS = 1.7
const COUNT = isCompactDevice ? 6000 : 15000

function latLonToVec(lat: number, lon: number, r: number) {
  const phi = ((90 - lat) * Math.PI) / 180
  const theta = ((lon + 180) * Math.PI) / 180
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  )
}

type ArcData = [[number, number], [number, number]]

const ARCS: ArcData[] = [
  [[40.7, -74], [51.5, -0.1]],
  [[51.5, -0.1], [35.7, 139.7]],
  [[40.7, -74], [35.7, 139.7]],
  [[37.8, -122.4], [40.7, -74]],
  [[37.8, -122.4], [51.5, -0.1]],
  [[1.35, 103.8], [40.7, -74]],
  [[37.8, -122.4], [1.35, 103.8]],
  [[48.85, 2.35], [40.7, -74]],
  [[-33.87, 151.2], [51.5, -0.1]],
  [[51.5, -0.1], [48.85, 2.35]],
  [[30.04, 31.23], [35.7, 139.7]],
  [[-23.55, -46.63], [1.35, 103.8]],
]

const vertexShader = /* glsl */ `
  attribute vec3 aColor;
  attribute float aSize;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;

  // Compact 3D simplex noise (Ashima)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  void main() {
    // Organic turbulence: displace along surface normal with a pulsing simplex field
    float t = uTime * 0.4;
    float amp = 0.055 * (0.75 + 0.35 * sin(uTime * 0.55));
    vec3 displaced = position + normal * (snoise(position * 2.6 + t) * amp);

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    // aSize is authored in px; attenuate relative to the initial camera distance (4.8)
    gl_PointSize = aSize * uPixelRatio * (4.8 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;

    vColor = aColor;
  }
`

const fragmentShader = /* glsl */ `
  varying vec3 vColor;

  void main() {
    // Soft circular alpha falloff
    float d = distance(gl_PointCoord, vec2(0.5));
    float alpha = smoothstep(0.5, 0.12, d);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`

function Points() {
  const ref = useRef<THREE.Points>(null)
  const matRef = useRef<THREE.ShaderMaterial>(null)

  const { positions, normals, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3)
    const nor = new Float32Array(COUNT * 3)
    const col = new Float32Array(COUNT * 3)
    const size = new Float32Array(COUNT)
    const palette = [
      new THREE.Color('#16395f'),
      new THREE.Color('#1d4f8f'),
      new THREE.Color('#2b6cb0'),
      new THREE.Color('#4787b8'),
    ]
    const c = new THREE.Color()
    // Fibonacci lattice for even sphere coverage
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2
      const radius = Math.sqrt(1 - y * y)
      const theta = golden * i
      const r = RADIUS + (Math.random() - 0.5) * 0.05
      const x = radius * Math.cos(theta) * r
      const z = radius * Math.sin(theta) * r
      const yy = y * r
      pos[i * 3] = x
      pos[i * 3 + 1] = yy
      pos[i * 3 + 2] = z
      const len = Math.hypot(x, yy, z) || 1
      nor[i * 3] = x / len
      nor[i * 3 + 1] = yy / len
      nor[i * 3 + 2] = z / len
      const base = palette[(Math.random() * palette.length) | 0]
      c.copy(base).multiplyScalar(0.55 + Math.random() * 0.65)
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
      // Variable point sizing: 1.2px - 2.8px
      size[i] = isCompactDevice ? 1.8 + Math.random() * 2 : 1.2 + Math.random() * 1.6
    }
    return { positions: pos, normals: nor, colors: col, sizes: size }
  }, [])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
    }),
    [],
  )

  useFrame((state, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime
      matRef.current.uniforms.uPixelRatio.value = state.viewport.dpr
    }
    if (ref.current) ref.current.rotation.y += delta * 0.06
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-normal" args={[normals, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  )
}

function Arcs() {
  const refs = useRef<(ElementRef<typeof Line> | null)[]>([])

  const arcPoints = useMemo(
    () =>
      ARCS.map(([a, b]) => {
        const p1 = latLonToVec(a[0], a[1], RADIUS)
        const p2 = latLonToVec(b[0], b[1], RADIUS)
        const mid = p1.clone().add(p2).multiplyScalar(0.5).normalize().multiplyScalar(RADIUS * 1.9)
        return new THREE.QuadraticBezierCurve3(p1, mid, p2).getPoints(56)
      }),
    [],
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    refs.current.forEach((line, i) => {
      if (!line) return
      const mat = line.material as THREE.Material & { opacity: number; transparent: boolean }
      mat.opacity = 0.28 + Math.sin(t * 0.9 + i * 1.7) * 0.24
      mat.transparent = true
    })
  })

  return (
    <>
      {arcPoints.map((pts, i) => (
        <Line
          key={i}
          ref={(line) => {
            refs.current[i] = line
          }}
          points={pts}
          color={i % 2 === 0 ? '#1e6fa8' : '#16395f'}
          lineWidth={1.1}
          transparent
          opacity={0.5}
        />
      ))}
    </>
  )
}

function Globe() {
  // tiltGroup follows the cursor (lerp 0.05); spinGroup self-rotates;
  // OrbitControls live on a parent camera group so drag/zoom never fight the tilt.
  const tiltRef = useRef<THREE.Group>(null)
  const spinRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const tilt = tiltRef.current
    if (tilt) {
      tilt.rotation.x = THREE.MathUtils.lerp(tilt.rotation.x, state.pointer.y * 0.2, 0.05)
      tilt.rotation.y = THREE.MathUtils.lerp(tilt.rotation.y, state.pointer.x * 0.2, 0.05)
    }
    if (spinRef.current) spinRef.current.rotation.y += delta * 0.04
  })

  return (
    <group ref={tiltRef}>
      <group ref={spinRef}>
        <mesh>
          <sphereGeometry args={[RADIUS * 0.99, 48, 48]} />
          <meshBasicMaterial color="#1d4f8f" transparent opacity={0.07} />
        </mesh>
        <mesh>
          <sphereGeometry args={[RADIUS, 48, 48]} />
          <meshBasicMaterial color="#4787b8" wireframe transparent opacity={0.12} />
        </mesh>
        <Points />
        <Arcs />
      </group>
    </group>
  )
}

export default function ParticleGlobe({ cameraRef }: { cameraRef?: MutableRefObject<THREE.Camera | null> }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '200px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const reduce = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label="Interactive 3D particle sphere — move your cursor to tilt it"
      className="relative h-full w-full"
    >
      <Canvas
        dpr={[1, isCompactDevice ? 1.25 : 1.75]}
        camera={{ position: [0, 0.6, 4.8], fov: 42 }}
        gl={{ antialias: !isCompactDevice, alpha: true }}
        frameloop={inView && !reduce ? 'always' : 'never'}
        onCreated={({ camera }) => {
          if (cameraRef) cameraRef.current = camera
        }}>
        <Globe />
      </Canvas>
    </div>
  )
}
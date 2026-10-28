import { Link } from 'react-router-dom'

export function ValinoWordmark({ className = '' }: { className?: string }) {
  return (
    <Link
      to="/community/valino-comdies"
      className={`v-wordmark ${className}`}
      aria-label="Valino Comedies home"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <span className="v-wordmark-script">Valino</span>
      <span className="v-wordmark-sub">comedies</span>
    </Link>
  )
}

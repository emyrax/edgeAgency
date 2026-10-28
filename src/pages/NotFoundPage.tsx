import { CTAButton, Eyebrow } from '../components/edgeagen/Brand'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { PageMeta } from '../lib/seo'

export default function NotFoundPage() {
  return (
    <SiteLayout>
      <PageMeta title="Page not found — edgeagen" description="The page you are looking for does not exist." path="/404" />
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 ea-grid opacity-60" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[700px] -translate-x-1/2 ea-orange-glow opacity-40" />
        <div className="ea-container relative flex min-h-[66vh] flex-col items-center justify-center py-24 text-center">
          <Eyebrow>404</Eyebrow>
          <h1 className="ea-h1 mt-6 max-w-2xl text-white">This path does not exist.</h1>
          <p className="mt-5 max-w-md text-[14px] leading-7 text-white/46">
            The page may have moved, or the link may be incomplete. The catalog is still where you left it.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/">Back to home</CTAButton>
            <CTAButton href="/platform" variant="ghost">
              Explore platform
            </CTAButton>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}

import { useEffect, useState } from 'react'
import { Film, Loader2, MonitorPlay, Save } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { saveHeroSettings, useHeroSettings, youTubeEmbedUrl } from '../../lib/settings'

export default function AdminSettings() {
  const { user, isSuperAdmin } = useAuth()
  const { hero } = useHeroSettings()
  const [mediaUrl, setMediaUrl] = useState('')
  const [mediaType, setMediaType] = useState<'video' | 'youtube' | 'image'>('video')
  const [mediaBusy, setMediaBusy] = useState(false)
  const [actionError, setActionError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (hero && !mediaUrl) {
      setMediaUrl(hero.mediaUrl ?? '')
      setMediaType(hero.mediaType ?? 'video')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hero])

  const previewEmbed = mediaType === 'youtube' && mediaUrl ? youTubeEmbedUrl(mediaUrl) : null

  const onSaveMedia = async () => {
    setActionError('')
    setNotice('')
    if (!isSuperAdmin) return
    if (!mediaUrl.trim()) {
      setActionError('Paste a media URL first.')
      return
    }
    if (mediaType === 'youtube' && !youTubeEmbedUrl(mediaUrl.trim())) {
      setActionError('That does not look like a YouTube link. Use a youtube.com/watch or youtu.be URL.')
      return
    }
    setMediaBusy(true)
    try {
      await saveHeroSettings({ mediaType, mediaUrl: mediaUrl.trim() }, user?.email ?? '')
      setNotice('Hero demo media updated — live on the site immediately.')
    } catch (err) {
      setActionError((err as Error).message)
    } finally {
      setMediaBusy(false)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">Site settings</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Configure live site content. Changes publish instantly for all visitors.
      </p>

      {(notice || actionError) && (
        <div
          className={`mt-6 rounded-2xl px-5 py-3.5 text-sm font-medium ${
            actionError
              ? 'border border-red-500/20 bg-red-500/10 text-red-600'
              : 'border border-emerald-500/25 bg-emerald-500/10 text-emerald-700'
          }`}
        >
          {notice || actionError}
        </div>
      )}

      <section className="glass mt-8 rounded-3xl p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-navy text-white">
            <MonitorPlay size={18} />
          </span>
          <div>
            <h2 className="text-base font-bold text-ink">Hero demo media</h2>
            <p className="text-xs text-muted">
              What visitors see when they click "Watch Demo" on the homepage.
            </p>
          </div>
        </div>

        {isSuperAdmin ? (
          <>
            <div className="mt-5 flex flex-col gap-3 lg:flex-row">
              <div className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-frost/15 bg-white/70 px-4 transition-colors focus-within:border-frost/40">
                <Film size={15} className="shrink-0 text-muted" />
                <input
                  type="url"
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                  placeholder="https://… (.mp4/.webm link, YouTube link, or image URL)"
                  aria-label="Media URL"
                  maxLength={500}
                  className="h-full min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:ring-0"
                />
              </div>
              <select
                value={mediaType}
                onChange={(e) => setMediaType(e.target.value as 'video' | 'youtube' | 'image')}
                aria-label="Media type"
                className="h-11 rounded-full border border-frost/15 bg-white/70 px-4 text-sm font-semibold text-ink focus:outline-none focus:ring-0"
              >
                <option value="video">Video file</option>
                <option value="youtube">YouTube</option>
                <option value="image">Image</option>
              </select>
              <button
                type="button"
                onClick={() => void onSaveMedia()}
                disabled={mediaBusy}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-6 text-sm font-bold text-white transition-transform duration-200 hover:scale-[1.03] disabled:opacity-50 disabled:hover:scale-100"
              >
                {mediaBusy ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
                Save &amp; publish
              </button>
            </div>

            {previewEmbed && (
              <iframe
                src={previewEmbed}
                title="Preview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="mt-4 aspect-video w-full max-w-md rounded-xl border border-frost/10"
              />
            )}
            {mediaType === 'video' && mediaUrl.trim() && (
              <video src={mediaUrl.trim()} controls muted className="mt-4 w-full max-w-md rounded-xl border border-frost/10" />
            )}
            {mediaType === 'image' && mediaUrl.trim() && (
              <img src={mediaUrl.trim()} alt="Preview" className="mt-4 w-full max-w-md rounded-xl border border-frost/10" />
            )}

            <p className="mt-4 text-xs leading-relaxed text-muted">
              Tip: for video files, upload to Firebase Storage or any CDN and paste the direct link.
              Changes go live instantly for all visitors.
            </p>
          </>
        ) : (
          <p className="mt-5 rounded-xl bg-primary/5 px-4 py-3 text-xs text-muted">
            Only super admins can change the hero media. Current source:{' '}
            <span className="font-semibold">{hero?.mediaType ?? 'built-in concept video'}</span>.
          </p>
        )}
      </section>
    </div>
  )
}

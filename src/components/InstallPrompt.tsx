import { Download, X } from 'lucide-react'

interface Props {
  visible: boolean
  onInstall: () => void
  onDismiss: () => void
}

export function InstallPrompt({ visible, onInstall, onDismiss }: Props) {
  if (!visible) return null

  return (
    <div className="install-banner glass" role="region" aria-label="Install Sky">
      <div className="install-copy">
        <span className="install-badge" aria-hidden>
          <Download size={16} />
        </span>
        <div>
          <p className="install-title">Install Sky on Windows</p>
          <p className="install-sub">Pin to Start &amp; taskbar — opens in its own window</p>
        </div>
      </div>
      <div className="install-actions">
        <button type="button" className="install-btn" onClick={onInstall}>
          Install
        </button>
        <button type="button" className="icon-btn ghost" aria-label="Dismiss install prompt" onClick={onDismiss}>
          <X size={16} />
        </button>
      </div>
    </div>
  )
}

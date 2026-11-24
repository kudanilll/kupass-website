import { Icon, KupassMark, release } from "./site-ui";

/**
 * Server-rendered so it covers the first paint. CSS only shows it when JavaScript
 * runs, motion is allowed and this session hasn't seen it; motion.tsx drives it.
 */
export function Preloader() {
  return (
    <div id="loader" aria-hidden="true">
      <div className="loader-door loader-door--top" />
      <div className="loader-door loader-door--bottom" />
      <div className="loader-ui">
        <KupassMark size={44} />
        <div className="loader-field">
          {Array.from({ length: 8 }, (_, i) => <span key={i} className="loader-dot" />)}
          <span className="loader-check"><Icon name="check" size={22} /></span>
        </div>
        <p className="loader-meta"><span>Unlocking vault</span><span data-loader-count>000</span></p>
        <p className="loader-corner loader-corner--left">Kupass {release.version}</p>
        <p className="loader-corner loader-corner--right">AES-GCM · on device</p>
      </div>
    </div>
  );
}

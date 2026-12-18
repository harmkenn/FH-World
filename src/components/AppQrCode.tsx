import { useEffect, useState } from "react";
import { APP_URL, getAppQrDataUrl } from "../utils/appQrCode";

export function AppQrCode() {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    getAppQrDataUrl()
      .then((url) => {
        if (active) {
          setQrDataUrl(url);
        }
      })
      .catch(() => {
        // Leave fallback link visible if QR generation fails
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <aside className="qr-card" aria-label="App link QR code">
      {qrDataUrl && (
        <img
          src={qrDataUrl}
          alt={`QR code linking to ${APP_URL}`}
          className="qr-card-image"
          width={88}
          height={88}
        />
      )}
      <div className="qr-card-caption">
        <span className="qr-card-label">Scan to open app</span>
        <a
          href={APP_URL}
          target="_blank"
          rel="noreferrer"
          className="qr-card-link"
        >
          fh-world.vercel.app
        </a>
      </div>
    </aside>
  );
}

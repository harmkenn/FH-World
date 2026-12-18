import QRCode from "qrcode";

export const APP_URL = "https://fh-world.vercel.app";

let cachedQrDataUrlPromise: Promise<string> | null = null;

export function getAppQrDataUrl(): Promise<string> {
  if (!cachedQrDataUrlPromise) {
    cachedQrDataUrlPromise = QRCode.toDataURL(APP_URL, {
      width: 240,
      margin: 1,
      errorCorrectionLevel: "M",
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
    });
  }
  return cachedQrDataUrlPromise;
}

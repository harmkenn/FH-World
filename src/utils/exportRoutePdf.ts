import { jsPDF } from "jspdf";
import { FAMILY_HISTORY_ACTIVITIES } from "../data/familyHistoryActivities";
import {
  formatStops,
  routeDistanceKm,
  type City,
} from "../data/worldCities";
import { getAppQrDataUrl } from "./appQrCode";
import { renderRouteMapToPngDataUrl } from "./mapProjection";

export async function downloadRoutePdf(route: readonly City[]): Promise<void> {
  const mapWidthPx = 1400;
  const mapHeightPx = 800;
  const mapPngDataUrl = renderRouteMapToPngDataUrl(route, mapWidthPx, mapHeightPx);
  const qrDataUrl = await getAppQrDataUrl();

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "letter",
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 612 pt
  const pageHeight = doc.internal.pageSize.getHeight(); // 792 pt

  doc.setProperties({ title: "Around-the-world route" });

  // Title & total distance
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("Around-the-world route", 42, 42);

  const totalDistance = Math.round(routeDistanceKm(route)).toLocaleString("en-US");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Total distance: ${totalDistance} km`, 42, 60);

  // QR code in top-right corner linking to https://fh-world.vercel.app
  const qrSize = 56;
  const qrX = pageWidth - 42 - qrSize;
  const qrY = 18;
  doc.addImage(qrDataUrl, "PNG", qrX, qrY, qrSize, qrSize);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.setTextColor(71, 85, 105);
  doc.text("fh-world.vercel.app", qrX + qrSize / 2, qrY + qrSize + 8, {
    align: "center",
  });
  doc.setTextColor(0, 0, 0);

  // Map image (preserving aspect ratio inside the left bounding box)
  const boxX = 38;
  const boxTop = 120;
  const boxWidth = pageWidth * 0.58;
  const boxHeight = 210;
  const imageAspect = mapWidthPx / mapHeightPx;
  const boxAspect = boxWidth / boxHeight;

  let drawWidth = boxWidth;
  let drawHeight = boxHeight;
  if (imageAspect > boxAspect) {
    drawHeight = boxWidth / imageAspect;
  } else {
    drawWidth = boxHeight * imageAspect;
  }
  const drawX = boxX + (boxWidth - drawWidth) / 2;
  const drawY = boxTop + (boxHeight - drawHeight) / 2;

  doc.addImage(mapPngDataUrl, "PNG", drawX, drawY, drawWidth, drawHeight);

  // Stops column on the right
  const listX = pageWidth * 0.62;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Stops", listX, 92);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  let y = 108;
  const stopMaxWidth = pageWidth - listX - 36;
  for (const stop of formatStops(route).split("\n")) {
    const lines = doc.splitTextToSize(stop, stopMaxWidth) as string[];
    for (const line of lines) {
      doc.text(line, listX, y);
      y += 9;
    }
  }

  // Family history activities section on lower half of page
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("Family history activities", 42, pageHeight - 402);

  const margin = 42;
  const columnGap = 24;
  const columnWidth = (pageWidth - 2 * margin - columnGap) / 2;
  const columns = [
    { x: margin, sections: FAMILY_HISTORY_ACTIVITIES.slice(0, 4) },
    {
      x: margin + columnWidth + columnGap,
      sections: FAMILY_HISTORY_ACTIVITIES.slice(4),
    },
  ];

  for (const column of columns) {
    let colY = pageHeight - 382;
    for (const section of column.sections) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text(section.title, column.x, colY);
      colY += 12;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      for (const activity of section.activities) {
        const lines = doc.splitTextToSize(
          `- ${activity}`,
          columnWidth - 8
        ) as string[];
        for (const line of lines) {
          doc.text(line, column.x + 8, colY);
          colY += 9;
        }
      }
      colY += 5;
    }
  }

  doc.save("around-the-world-route.pdf");
}

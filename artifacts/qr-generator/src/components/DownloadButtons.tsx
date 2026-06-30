import { Download, Share2, Copy, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import QRCodeStyling from "qr-code-styling";
import { toast } from "sonner";
import jsPDF from "jspdf";

interface DownloadButtonsProps {
  qrInstance: QRCodeStyling | null;
  content: string;
}

export default function DownloadButtons({ qrInstance, content }: DownloadButtonsProps) {
  const [copied, setCopied] = useState(false);
  const disabled = !content || !qrInstance;

  async function downloadPNG() {
    if (!qrInstance) return;
    await qrInstance.download({ name: "qr-code", extension: "png" });
    toast.success("PNG downloaded");
  }

  async function downloadJPG() {
    if (!qrInstance) return;
    const canvas = document.querySelector("[data-testid='qr-preview-canvas'] canvas") as HTMLCanvasElement;
    if (!canvas) { toast.error("Canvas not ready"); return; }
    const link = document.createElement("a");
    link.download = "qr-code.jpg";
    link.href = canvas.toDataURL("image/jpeg", 0.95);
    link.click();
    toast.success("JPG downloaded");
  }

  async function downloadSVG() {
    if (!qrInstance) return;
    await qrInstance.download({ name: "qr-code", extension: "svg" });
    toast.success("SVG downloaded");
  }

  async function downloadPDF() {
    if (!qrInstance) return;
    const canvas = document.querySelector("[data-testid='qr-preview-canvas'] canvas") as HTMLCanvasElement;
    if (!canvas) { toast.error("Canvas not ready"); return; }
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ orientation: "portrait", unit: "px", format: [canvas.width + 80, canvas.height + 80] });
    pdf.addImage(imgData, "PNG", 40, 40, canvas.width, canvas.height);
    pdf.save("qr-code.pdf");
    toast.success("PDF downloaded");
  }

  async function handleCopy() {
    if (!content) return;
    await navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleShare() {
    if (!qrInstance) return;
    const canvas = document.querySelector("[data-testid='qr-preview-canvas'] canvas") as HTMLCanvasElement;
    if (!canvas) { toast.error("Canvas not ready"); return; }
    if (navigator.share && navigator.canShare) {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], "qr-code.png", { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ title: "QR Code", files: [file] });
        } else {
          fallbackCopyDataUrl(canvas);
        }
      });
    } else {
      fallbackCopyDataUrl(canvas);
    }
  }

  function fallbackCopyDataUrl(canvas: HTMLCanvasElement) {
    const dataUrl = canvas.toDataURL("image/png");
    navigator.clipboard.writeText(dataUrl).then(() => toast.success("QR data URL copied"));
  }

  return (
    <div className="space-y-3 w-full">
      <div className="grid grid-cols-2 gap-2">
        <Button
          size="sm"
          onClick={downloadPNG}
          disabled={disabled}
          className="gap-1.5 text-xs"
          data-testid="button-download-png"
        >
          <Download className="w-3.5 h-3.5" /> PNG
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={downloadJPG}
          disabled={disabled}
          className="gap-1.5 text-xs"
          data-testid="button-download-jpg"
        >
          <Download className="w-3.5 h-3.5" /> JPG
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={downloadSVG}
          disabled={disabled}
          className="gap-1.5 text-xs"
          data-testid="button-download-svg"
        >
          <Download className="w-3.5 h-3.5" /> SVG
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={downloadPDF}
          disabled={disabled}
          className="gap-1.5 text-xs"
          data-testid="button-download-pdf"
        >
          <Download className="w-3.5 h-3.5" /> PDF
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={handleCopy}
          disabled={!content}
          className="gap-1.5 text-xs"
          data-testid="button-copy-content"
        >
          {copied ? <CheckCheck className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Copied!" : "Copy Content"}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={handleShare}
          disabled={disabled}
          className="gap-1.5 text-xs"
          data-testid="button-share"
        >
          <Share2 className="w-3.5 h-3.5" /> Share
        </Button>
      </div>
    </div>
  );
}

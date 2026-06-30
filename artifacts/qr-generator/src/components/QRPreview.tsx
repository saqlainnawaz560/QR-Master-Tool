import { useEffect, useRef, useState } from "react";
import QRCodeStyling from "qr-code-styling";
import { motion, AnimatePresence } from "framer-motion";
import { QrCode } from "lucide-react";
import type { QRStyleOptions } from "../types/qr";

interface QRPreviewProps {
  content: string;
  options: QRStyleOptions;
  logoImage: string | null;
  useGradient: boolean;
  gradientStart: string;
  gradientEnd: string;
  gradientType: "linear" | "radial";
  frameEnabled: boolean;
  frameColor: string;
  frameLabel: string;
  onQRReady?: (qrInstance: QRCodeStyling) => void;
}

export default function QRPreview({
  content,
  options,
  logoImage,
  useGradient,
  gradientStart,
  gradientEnd,
  gradientType,
  frameEnabled,
  frameColor,
  frameLabel,
  onQRReady,
}: QRPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const qrRef = useRef<QRCodeStyling | null>(null);
  const [isReady, setIsReady] = useState(false);

  const buildOptions = () => {
    const dotsGradient = useGradient
      ? {
          type: gradientType,
          rotation: 45,
          colorStops: [
            { offset: 0, color: gradientStart },
            { offset: 1, color: gradientEnd },
          ],
        }
      : undefined;

    return {
      width: options.width,
      height: options.height,
      margin: options.margin,
      data: content || " ",
      image: logoImage || undefined,
      dotsOptions: {
        color: useGradient ? gradientStart : options.dotsOptions.color,
        type: options.dotsOptions.type,
        gradient: dotsGradient,
      },
      backgroundOptions: {
        color: options.backgroundOptions.color,
      },
      imageOptions: {
        crossOrigin: "anonymous",
        margin: options.imageOptions.margin,
        imageSize: options.imageOptions.imageSize,
        hideBackgroundDots: true,
      },
      cornersSquareOptions: {
        color: options.cornersSquareOptions.color,
        type: options.cornersSquareOptions.type,
      },
      cornersDotOptions: {
        color: options.cornersDotOptions.color,
        type: options.cornersDotOptions.type,
      },
      qrOptions: {
        errorCorrectionLevel: options.qrOptions.errorCorrectionLevel,
      },
    };
  };

  useEffect(() => {
    if (!containerRef.current) return;
    if (!qrRef.current) {
      qrRef.current = new QRCodeStyling(buildOptions());
      qrRef.current.append(containerRef.current);
      setIsReady(true);
      if (onQRReady && qrRef.current) onQRReady(qrRef.current);
    } else {
      qrRef.current.update(buildOptions());
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    content, options, logoImage, useGradient,
    gradientStart, gradientEnd, gradientType,
  ]);

  useEffect(() => {
    if (qrRef.current && onQRReady) {
      onQRReady(qrRef.current);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady]);

  const isEmpty = !content || content.trim() === "" || content.trim() === " ";

  return (
    <div className="flex flex-col items-center gap-4">
      <AnimatePresence mode="wait">
        {isEmpty ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center justify-center gap-4 text-center"
            style={{ width: Math.min(options.width, 280), height: Math.min(options.height, 280) }}
          >
            <div className="w-16 h-16 rounded-2xl bg-muted/50 border-2 border-dashed border-border flex items-center justify-center">
              <QrCode className="w-7 h-7 text-muted-foreground/50" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Your QR code will appear here</p>
              <p className="text-xs text-muted-foreground/60 mt-1">Fill in the form to generate</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div
        className={frameEnabled ? "p-4 rounded-2xl border-4" : ""}
        style={frameEnabled ? { borderColor: frameColor } : {}}
        data-testid="qr-preview-frame"
      >
        <div
          ref={containerRef}
          data-testid="qr-preview-canvas"
          className={isEmpty ? "hidden" : "rounded-xl overflow-hidden"}
          style={{ lineHeight: 0 }}
        />
      </div>

      {frameEnabled && frameLabel && !isEmpty && (
        <div
          className="text-center font-bold tracking-widest uppercase text-sm"
          style={{ color: frameColor }}
          data-testid="text-frame-label"
        >
          {frameLabel}
        </div>
      )}
    </div>
  );
}

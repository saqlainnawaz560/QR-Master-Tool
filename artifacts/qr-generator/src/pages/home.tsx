import { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import QRCodeStyling from "qr-code-styling";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";
import Header from "../components/Header";
import QRTypeSelector from "../components/QRTypeSelector";
import QRForm from "../components/QRForm";
import QRCustomizer from "../components/QRCustomizer";
import QRPreview from "../components/QRPreview";
import DownloadButtons from "../components/DownloadButtons";
import QRHistory from "../components/QRHistory";
import { generateQRContent } from "../lib/qr-content";
import { getHistory, addToHistory, removeFromHistory, clearHistory } from "../lib/qr-history";
import type { QRType, QRData, QRStyleOptions, QRHistoryItem } from "../types/qr";

const DEFAULT_OPTIONS: QRStyleOptions = {
  width: 280,
  height: 280,
  margin: 10,
  data: "",
  dotsOptions: { color: "#2563eb", type: "rounded" },
  backgroundOptions: { color: "#ffffff" },
  imageOptions: { crossOrigin: "anonymous", margin: 6, imageSize: 0.3 },
  cornersSquareOptions: { color: "#2563eb", type: "extra-rounded" },
  cornersDotOptions: { color: "#2563eb", type: "dot" },
  qrOptions: { errorCorrectionLevel: "M" },
};

function useTheme() {
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark" ||
        (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return { dark, toggle: () => setDark((d) => !d) };
}

export default function Home() {
  const { dark, toggle } = useTheme();
  const [qrType, setQrType] = useState<QRType>("url");
  const [qrData, setQrData] = useState<QRData>({ url: "" });
  const [options, setOptions] = useState<QRStyleOptions>(DEFAULT_OPTIONS);
  const [logoImage, setLogoImage] = useState<string | null>(null);
  const [useGradient, setUseGradient] = useState(false);
  const [gradientStart, setGradientStart] = useState("#2563eb");
  const [gradientEnd, setGradientEnd] = useState("#a855f7");
  const [gradientType, setGradientType] = useState<"linear" | "radial">("linear");
  const [frameEnabled, setFrameEnabled] = useState(false);
  const [frameColor, setFrameColor] = useState("#2563eb");
  const [frameLabel, setFrameLabel] = useState("Scan me");
  const [qrInstance, setQrInstance] = useState<QRCodeStyling | null>(null);
  const [history, setHistory] = useState<QRHistoryItem[]>(() => getHistory());

  const content = generateQRContent(qrType, qrData);

  const handleTypeChange = (type: QRType) => {
    setQrType(type);
    setQrData({});
  };

  const handleDataChange = useCallback((partial: Partial<QRData>) => {
    setQrData((prev) => ({ ...prev, ...partial }));
  }, []);

  const handleOptionsChange = useCallback(
    (opts: Partial<QRStyleOptions> | ((prev: QRStyleOptions) => QRStyleOptions)) => {
      if (typeof opts === "function") {
        setOptions(opts);
      } else {
        setOptions((prev) => ({ ...prev, ...opts }));
      }
    },
    []
  );

  const saveToHistory = useCallback(() => {
    if (!content || content.trim() === "") return;
    const canvas = document.querySelector("[data-testid='qr-preview-canvas'] canvas") as HTMLCanvasElement;
    const thumbnail = canvas ? canvas.toDataURL("image/png", 0.3) : undefined;
    const item: QRHistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      type: qrType,
      content,
      data: qrData,
      settings: options,
      timestamp: Date.now(),
      thumbnail,
    };
    addToHistory(item);
    setHistory(getHistory());
    toast.success("Saved to history");
  }, [content, qrType, qrData, options]);

  const handleRestore = (item: QRHistoryItem) => {
    setQrType(item.type);
    setQrData(item.data);
    setOptions(item.settings);
    toast.success("QR code restored");
  };

  const handleDelete = (id: string) => {
    removeFromHistory(id);
    setHistory(getHistory());
  };

  const handleClearAll = () => {
    clearHistory();
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header darkMode={dark} onToggleDark={toggle} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Create Beautiful QR Codes
          </h1>
          <p className="mt-2 text-base text-muted-foreground max-w-xl mx-auto">
            Generate, customize, and download professional QR codes — free, instant, no sign-up required.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
          {/* Left panel */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 }}
            className="space-y-5"
          >
            {/* Type Selector */}
            <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
              <h2 className="text-sm font-semibold text-foreground mb-4">QR Code Type</h2>
              <QRTypeSelector selected={qrType} onSelect={handleTypeChange} />
            </div>

            {/* Form */}
            <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
              <h2 className="text-sm font-semibold text-foreground mb-4">Content</h2>
              <QRForm type={qrType} data={qrData} onChange={handleDataChange} />
            </div>

            {/* Customizer */}
            <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
              <h2 className="text-sm font-semibold text-foreground mb-4">Customize</h2>
              <QRCustomizer
                options={options}
                onChange={handleOptionsChange}
                logoImage={logoImage}
                onLogoChange={setLogoImage}
                useGradient={useGradient}
                onUseGradientChange={setUseGradient}
                gradientStart={gradientStart}
                gradientEnd={gradientEnd}
                gradientType={gradientType}
                onGradientStartChange={setGradientStart}
                onGradientEndChange={setGradientEnd}
                onGradientTypeChange={setGradientType}
                frameEnabled={frameEnabled}
                onFrameEnabledChange={setFrameEnabled}
                frameColor={frameColor}
                onFrameColorChange={setFrameColor}
                frameLabel={frameLabel}
                onFrameLabelChange={setFrameLabel}
              />
            </div>
          </motion.div>

          {/* Right panel — sticky preview */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:sticky lg:top-24 space-y-4"
          >
            {/* QR Preview Card */}
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
              <h2 className="text-sm font-semibold text-foreground mb-4">Live Preview</h2>
              <div className="flex justify-center py-2">
                <QRPreview
                  content={content}
                  options={options}
                  logoImage={logoImage}
                  useGradient={useGradient}
                  gradientStart={gradientStart}
                  gradientEnd={gradientEnd}
                  gradientType={gradientType}
                  frameEnabled={frameEnabled}
                  frameColor={frameColor}
                  frameLabel={frameLabel}
                  onQRReady={setQrInstance}
                />
              </div>

              {content && (
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-1 font-medium">Generated content</p>
                  <p className="text-xs font-mono text-foreground break-all bg-muted/40 rounded-lg px-3 py-2 border border-border max-h-16 overflow-hidden">
                    {content}
                  </p>
                </div>
              )}
            </div>

            {/* Download */}
            <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-foreground">Download</h2>
                {content && (
                  <button
                    onClick={saveToHistory}
                    className="text-xs text-primary hover:underline underline-offset-2 font-medium"
                    data-testid="button-save-history"
                  >
                    Save to history
                  </button>
                )}
              </div>
              <DownloadButtons qrInstance={qrInstance} content={content} />
            </div>

            {/* History */}
            <QRHistory
              items={history}
              onRestore={handleRestore}
              onDelete={handleDelete}
              onClearAll={handleClearAll}
            />
          </motion.div>
        </div>
      </main>

      <footer className="border-t border-border py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>QRStudio — Professional QR Code Generator</p>
          <p>Free to use · No sign-up required · All processing happens in your browser</p>
        </div>
      </footer>
    </div>
  );
}

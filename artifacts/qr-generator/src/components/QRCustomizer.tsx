import { useState } from "react";
import { ChevronDown, Upload, X } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { QRStyleOptions } from "../types/qr";

interface QRCustomizerProps {
  options: QRStyleOptions;
  onChange: (opts: Partial<QRStyleOptions> | ((prev: QRStyleOptions) => QRStyleOptions)) => void;
  logoImage: string | null;
  onLogoChange: (img: string | null) => void;
  useGradient: boolean;
  onUseGradientChange: (v: boolean) => void;
  gradientStart: string;
  gradientEnd: string;
  gradientType: "linear" | "radial";
  onGradientStartChange: (v: string) => void;
  onGradientEndChange: (v: string) => void;
  onGradientTypeChange: (v: "linear" | "radial") => void;
  frameEnabled: boolean;
  onFrameEnabledChange: (v: boolean) => void;
  frameColor: string;
  onFrameColorChange: (v: string) => void;
  frameLabel: string;
  onFrameLabelChange: (v: string) => void;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
        onClick={() => setOpen((o) => !o)}
        data-testid={`section-${title.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <span className="text-sm font-semibold text-foreground">{title}</span>
        <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>
      {open && <div className="p-4 space-y-4 bg-card">{children}</div>}
    </div>
  );
}

function ColorRow({ label, value, onChange, testId }: { label: string; value: string; onChange: (v: string) => void; testId: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Label className="text-xs text-muted-foreground flex-1">{label}</Label>
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono text-muted-foreground">{value}</span>
        <div className="relative w-8 h-8 rounded-lg border border-border overflow-hidden cursor-pointer shadow-sm">
          <div className="absolute inset-0" style={{ backgroundColor: value }} />
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
            data-testid={testId}
          />
        </div>
      </div>
    </div>
  );
}

export default function QRCustomizer({
  options,
  onChange,
  logoImage,
  onLogoChange,
  useGradient,
  onUseGradientChange,
  gradientStart,
  gradientEnd,
  gradientType,
  onGradientStartChange,
  onGradientEndChange,
  onGradientTypeChange,
  frameEnabled,
  onFrameEnabledChange,
  frameColor,
  onFrameColorChange,
  frameLabel,
  onFrameLabelChange,
}: QRCustomizerProps) {
  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onLogoChange(reader.result as string);
    reader.readAsDataURL(file);
  }

  return (
    <div className="space-y-3">
      <Section title="Colors">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Use Gradient</Label>
            <Switch
              checked={useGradient}
              onCheckedChange={onUseGradientChange}
              data-testid="switch-gradient"
            />
          </div>
          {!useGradient ? (
            <ColorRow
              label="QR Color"
              value={options.dotsOptions.color}
              onChange={(v) => onChange((prev) => ({ ...prev, dotsOptions: { ...prev.dotsOptions, color: v } }))}
              testId="color-qr"
            />
          ) : (
            <>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Gradient Type</Label>
                <Select value={gradientType} onValueChange={(v) => onGradientTypeChange(v as "linear" | "radial")}>
                  <SelectTrigger className="h-8 text-xs bg-background" data-testid="select-gradient-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="linear">Linear</SelectItem>
                    <SelectItem value="radial">Radial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <ColorRow label="Start Color" value={gradientStart} onChange={onGradientStartChange} testId="color-grad-start" />
              <ColorRow label="End Color" value={gradientEnd} onChange={onGradientEndChange} testId="color-grad-end" />
            </>
          )}
          <ColorRow
            label="Background"
            value={options.backgroundOptions.color}
            onChange={(v) => onChange((prev) => ({ ...prev, backgroundOptions: { color: v } }))}
            testId="color-bg"
          />
        </div>
      </Section>

      <Section title="Style">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Dot Style</Label>
            <Select
              value={options.dotsOptions.type}
              onValueChange={(v) =>
                onChange((prev) => ({ ...prev, dotsOptions: { ...prev.dotsOptions, type: v as QRStyleOptions["dotsOptions"]["type"] } }))
              }
            >
              <SelectTrigger className="h-8 text-xs bg-background" data-testid="select-dot-style">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="square">Square</SelectItem>
                <SelectItem value="dots">Dots</SelectItem>
                <SelectItem value="rounded">Rounded</SelectItem>
                <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
                <SelectItem value="classy">Classy</SelectItem>
                <SelectItem value="classy-rounded">Classy Rounded</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Corner Square Style</Label>
            <Select
              value={options.cornersSquareOptions.type}
              onValueChange={(v) =>
                onChange((prev) => ({ ...prev, cornersSquareOptions: { ...prev.cornersSquareOptions, type: v as QRStyleOptions["cornersSquareOptions"]["type"] } }))
              }
            >
              <SelectTrigger className="h-8 text-xs bg-background" data-testid="select-corner-style">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="square">Square</SelectItem>
                <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
                <SelectItem value="dot">Dot</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Corner Dot Style</Label>
            <Select
              value={options.cornersDotOptions.type}
              onValueChange={(v) =>
                onChange((prev) => ({ ...prev, cornersDotOptions: { ...prev.cornersDotOptions, type: v as QRStyleOptions["cornersDotOptions"]["type"] } }))
              }
            >
              <SelectTrigger className="h-8 text-xs bg-background" data-testid="select-corner-dot-style">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="square">Square</SelectItem>
                <SelectItem value="dot">Dot</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Error Correction</Label>
            <Select
              value={options.qrOptions.errorCorrectionLevel}
              onValueChange={(v) =>
                onChange((prev) => ({ ...prev, qrOptions: { errorCorrectionLevel: v as "L" | "M" | "Q" | "H" } }))
              }
            >
              <SelectTrigger className="h-8 text-xs bg-background" data-testid="select-error-correction">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="L">L — Low (7%)</SelectItem>
                <SelectItem value="M">M — Medium (15%)</SelectItem>
                <SelectItem value="Q">Q — Quartile (25%)</SelectItem>
                <SelectItem value="H">H — High (30%)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-muted-foreground">Size</Label>
              <span className="text-xs font-mono text-muted-foreground">{options.width}px</span>
            </div>
            <Slider
              min={150}
              max={500}
              step={10}
              value={[options.width]}
              onValueChange={([v]) => onChange((prev) => ({ ...prev, width: v, height: v }))}
              data-testid="slider-size"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-muted-foreground">Margin</Label>
              <span className="text-xs font-mono text-muted-foreground">{options.margin}px</span>
            </div>
            <Slider
              min={0}
              max={50}
              step={2}
              value={[options.margin]}
              onValueChange={([v]) => onChange((prev) => ({ ...prev, margin: v }))}
              data-testid="slider-margin"
            />
          </div>
        </div>
      </Section>

      <Section title="Logo">
        <div className="space-y-3">
          {logoImage ? (
            <div className="flex items-center gap-3">
              <img src={logoImage} alt="Logo" className="w-12 h-12 rounded-lg object-contain border border-border bg-muted/30" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-foreground font-medium">Logo uploaded</p>
                <button
                  onClick={() => onLogoChange(null)}
                  className="text-xs text-destructive hover:underline flex items-center gap-1 mt-0.5"
                  data-testid="button-remove-logo"
                >
                  <X className="w-3 h-3" /> Remove
                </button>
              </div>
            </div>
          ) : (
            <label
              className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border rounded-xl p-4 cursor-pointer hover:bg-muted/30 transition-colors"
              data-testid="label-upload-logo"
            >
              <Upload className="w-5 h-5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground text-center">
                Click to upload logo<br />PNG, JPG, SVG
              </span>
              <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} data-testid="input-logo-upload" />
            </label>
          )}
          {logoImage && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-xs text-muted-foreground">Logo Size</Label>
                <span className="text-xs font-mono text-muted-foreground">{Math.round(options.imageOptions.imageSize * 100)}%</span>
              </div>
              <Slider
                min={0.1}
                max={0.5}
                step={0.05}
                value={[options.imageOptions.imageSize]}
                onValueChange={([v]) => onChange((prev) => ({ ...prev, imageOptions: { ...prev.imageOptions, imageSize: v } }))}
                data-testid="slider-logo-size"
              />
            </div>
          )}
        </div>
      </Section>

      <Section title="Frame">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Enable Frame</Label>
            <Switch
              checked={frameEnabled}
              onCheckedChange={onFrameEnabledChange}
              data-testid="switch-frame"
            />
          </div>
          {frameEnabled && (
            <>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Frame Label</Label>
                <Input
                  value={frameLabel}
                  onChange={(e) => onFrameLabelChange(e.target.value)}
                  placeholder="Scan me"
                  className="h-8 text-xs bg-background"
                  data-testid="input-frame-label"
                />
              </div>
              <ColorRow label="Frame Color" value={frameColor} onChange={onFrameColorChange} testId="color-frame" />
            </>
          )}
        </div>
      </Section>
    </div>
  );
}

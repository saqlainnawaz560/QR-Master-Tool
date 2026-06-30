import { Moon, Sun, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  darkMode: boolean;
  onToggleDark: () => void;
}

export default function Header({ darkMode, onToggleDark }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-sm">
            <QrCode className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-lg text-foreground tracking-tight">QRStudio</span>
            <span className="hidden sm:block text-xs text-muted-foreground -mt-0.5">Professional QR Generator</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden md:flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/50 rounded-full px-3 py-1.5 border border-border">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Free to use
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleDark}
            data-testid="button-toggle-dark"
            className="rounded-xl w-9 h-9"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </header>
  );
}

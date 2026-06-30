import { Trash2, Clock, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import type { QRHistoryItem, QRType } from "../types/qr";

interface QRHistoryProps {
  items: QRHistoryItem[];
  onRestore: (item: QRHistoryItem) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

const TYPE_LABELS: Record<QRType, string> = {
  url: "URL",
  text: "Text",
  email: "Email",
  phone: "Phone",
  sms: "SMS",
  wifi: "WiFi",
  location: "Location",
  vcard: "Contact",
  bank: "Payment",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  linkedin: "LinkedIn",
  telegram: "Telegram",
  discord: "Discord",
  twitter: "X",
};

function formatTime(ts: number) {
  const now = Date.now();
  const diff = now - ts;
  if (diff < 60000) return "Just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return new Date(ts).toLocaleDateString();
}

export default function QRHistory({ items, onRestore, onDelete, onClearAll }: QRHistoryProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
        onClick={() => setOpen((o) => !o)}
        data-testid="button-toggle-history"
      >
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-semibold text-foreground">History</span>
          {items.length > 0 && (
            <span className="text-xs font-medium bg-primary/10 text-primary rounded-full px-2 py-0.5">
              {items.length}
            </span>
          )}
        </div>
        <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="bg-card">
          {items.length === 0 ? (
            <div className="p-6 text-center">
              <Clock className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No history yet</p>
              <p className="text-xs text-muted-foreground/60 mt-1">Generated QR codes will appear here</p>
            </div>
          ) : (
            <>
              <div className="flex justify-end px-4 pt-3">
                <button
                  onClick={onClearAll}
                  className="text-xs text-destructive hover:underline"
                  data-testid="button-clear-history"
                >
                  Clear all
                </button>
              </div>
              <div className="divide-y divide-border max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-muted/20 transition-colors group"
                    data-testid={`history-item-${item.id}`}
                  >
                    {item.thumbnail ? (
                      <img
                        src={item.thumbnail}
                        alt="QR"
                        className="w-10 h-10 rounded-lg border border-border bg-white object-contain flex-shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg border border-border bg-muted flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onRestore(item)}>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-primary">
                          {TYPE_LABELS[item.type]}
                        </span>
                        <span className="text-xs text-muted-foreground/60">·</span>
                        <span className="text-xs text-muted-foreground">{formatTime(item.timestamp)}</span>
                      </div>
                      <p className="text-xs text-foreground truncate mt-0.5">{item.content}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-7 h-7 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive"
                      onClick={() => onDelete(item.id)}
                      data-testid={`button-delete-history-${item.id}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

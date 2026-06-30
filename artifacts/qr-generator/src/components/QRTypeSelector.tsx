import { 
  Link, Type, Mail, Phone, MessageSquare, Wifi, MapPin, 
  CreditCard, Contact, Youtube, Linkedin 
} from "lucide-react";
import { SiWhatsapp, SiInstagram, SiFacebook, SiTelegram, SiDiscord, SiX } from "react-icons/si";
import { cn } from "@/lib/utils";
import type { QRType } from "../types/qr";

interface QRTypeSelectorProps {
  selected: QRType;
  onSelect: (type: QRType) => void;
}

const CATEGORIES = [
  {
    label: "Basic",
    types: [
      { type: "url" as QRType, label: "Website URL", icon: Link },
      { type: "text" as QRType, label: "Plain Text", icon: Type },
      { type: "email" as QRType, label: "Email", icon: Mail },
      { type: "phone" as QRType, label: "Phone", icon: Phone },
      { type: "sms" as QRType, label: "SMS", icon: MessageSquare },
      { type: "wifi" as QRType, label: "WiFi", icon: Wifi },
      { type: "location" as QRType, label: "Location", icon: MapPin },
      { type: "vcard" as QRType, label: "Contact Card", icon: Contact },
      { type: "bank" as QRType, label: "Bank / Payment", icon: CreditCard },
    ],
  },
  {
    label: "Social",
    types: [
      { type: "whatsapp" as QRType, label: "WhatsApp", icon: SiWhatsapp },
      { type: "instagram" as QRType, label: "Instagram", icon: SiInstagram },
      { type: "facebook" as QRType, label: "Facebook", icon: SiFacebook },
      { type: "youtube" as QRType, label: "YouTube", icon: Youtube },
      { type: "linkedin" as QRType, label: "LinkedIn", icon: Linkedin },
      { type: "telegram" as QRType, label: "Telegram", icon: SiTelegram },
      { type: "discord" as QRType, label: "Discord", icon: SiDiscord },
      { type: "twitter" as QRType, label: "X (Twitter)", icon: SiX },
    ],
  },
];

export default function QRTypeSelector({ selected, onSelect }: QRTypeSelectorProps) {
  return (
    <div className="space-y-4">
      {CATEGORIES.map((cat) => (
        <div key={cat.label}>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2 px-0.5">
            {cat.label}
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {cat.types.map(({ type, label, icon: Icon }) => {
              const isSelected = selected === type;
              return (
                <button
                  key={type}
                  onClick={() => onSelect(type)}
                  data-testid={`button-type-${type}`}
                  className={cn(
                    "flex flex-col items-center gap-1.5 p-2.5 rounded-xl border text-center transition-all duration-150 cursor-pointer",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-card text-foreground border-border hover:bg-muted/50 hover:border-primary/30"
                  )}
                >
                  <Icon className={cn("w-4 h-4 flex-shrink-0", isSelected ? "text-primary-foreground" : "text-muted-foreground")} />
                  <span className={cn("text-[10px] font-medium leading-tight", isSelected ? "text-primary-foreground" : "text-foreground")}>
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

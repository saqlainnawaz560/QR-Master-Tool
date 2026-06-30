import type { QRType, QRData } from "../types/qr";

export function generateQRContent(type: QRType, data: QRData): string {
  switch (type) {
    case "url":
      return data.url || "";
    case "text":
      return data.text || "";
    case "email": {
      const params: string[] = [];
      if (data.subject) params.push(`subject=${encodeURIComponent(data.subject)}`);
      if (data.body) params.push(`body=${encodeURIComponent(data.body)}`);
      return `mailto:${data.email || ""}${params.length ? "?" + params.join("&") : ""}`;
    }
    case "phone":
      return `tel:${data.phone || ""}`;
    case "sms":
      return `SMSTO:${data.phone || ""}:${data.message || ""}`;
    case "wifi":
      return `WIFI:T:${data.encryption || "WPA"};S:${data.ssid || ""};P:${data.password || ""};H:${data.hidden ? "true" : "false"};;`;
    case "location":
      return `geo:${data.lat || "0"},${data.lng || "0"}`;
    case "vcard":
      return [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `N:${data.lastName || ""};${data.firstName || ""};;;`,
        `FN:${data.firstName || ""} ${data.lastName || ""}`.trim(),
        data.organization ? `ORG:${data.organization}` : "",
        data.jobTitle ? `TITLE:${data.jobTitle}` : "",
        data.phone ? `TEL;TYPE=WORK,VOICE:${data.phone}` : "",
        data.email ? `EMAIL;TYPE=PREF,INTERNET:${data.email}` : "",
        data.website ? `URL:${data.website}` : "",
        data.address ? `ADR;TYPE=WORK:;;${data.address};;;;` : "",
        "END:VCARD",
      ]
        .filter(Boolean)
        .join("\n");
    case "bank":
      return [
        "BCD",
        "002",
        "1",
        "SCT",
        "",
        data.accountName || "",
        data.accountNumber || "",
        data.amount ? `EUR${data.amount}` : "",
        "",
        data.reference || "",
        "",
        data.bank || "",
      ].join("\n");
    case "whatsapp": {
      const phone = (data.phone || "").replace(/\D/g, "");
      const msg = data.message ? `?text=${encodeURIComponent(data.message)}` : "";
      return `https://wa.me/${phone}${msg}`;
    }
    case "instagram":
      return `https://instagram.com/${data.username || ""}`;
    case "facebook":
      return data.url || `https://facebook.com/${data.username || ""}`;
    case "youtube":
      return data.channelUrl || data.url || `https://youtube.com/@${data.username || ""}`;
    case "linkedin":
      return data.url || `https://linkedin.com/in/${data.username || ""}`;
    case "telegram":
      return `https://t.me/${data.username || ""}`;
    case "discord":
      return data.inviteUrl || `https://discord.gg/${data.username || ""}`;
    case "twitter":
      return `https://x.com/${data.username || ""}`;
    default:
      return "";
  }
}

export function getTypePlaceholder(type: QRType): string {
  const placeholders: Record<QRType, string> = {
    url: "https://example.com",
    text: "Enter your text here...",
    email: "user@example.com",
    phone: "+1234567890",
    sms: "+1234567890",
    wifi: "MyWiFiNetwork",
    location: "40.7128",
    vcard: "John",
    bank: "Account Name",
    whatsapp: "+1234567890",
    instagram: "username",
    facebook: "https://facebook.com/page",
    youtube: "channel-name",
    linkedin: "https://linkedin.com/in/username",
    telegram: "username",
    discord: "https://discord.gg/invite",
    twitter: "username",
  };
  return placeholders[type] || "";
}

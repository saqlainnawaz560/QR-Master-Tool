import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { QRType, QRData } from "../types/qr";

interface QRFormProps {
  type: QRType;
  data: QRData;
  onChange: (data: Partial<QRData>) => void;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

export default function QRForm({ type, data, onChange }: QRFormProps) {
  const inp = (field: keyof QRData) => ({
    value: (data[field] as string) || "",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange({ [field]: e.target.value }),
    className: "h-9 text-sm bg-background",
  });

  switch (type) {
    case "url":
      return (
        <Field label="Website URL">
          <Input {...inp("url")} placeholder="https://example.com" data-testid="input-url" type="url" />
        </Field>
      );

    case "text":
      return (
        <Field label="Text Content">
          <Textarea
            value={data.text || ""}
            onChange={(e) => onChange({ text: e.target.value })}
            placeholder="Enter your text here..."
            rows={4}
            className="text-sm resize-none bg-background"
            data-testid="input-text"
          />
        </Field>
      );

    case "email":
      return (
        <div className="space-y-3">
          <Field label="Email Address">
            <Input {...inp("email")} placeholder="user@example.com" data-testid="input-email" type="email" />
          </Field>
          <Field label="Subject (optional)">
            <Input {...inp("subject")} placeholder="Hello there" data-testid="input-subject" />
          </Field>
          <Field label="Body (optional)">
            <Textarea
              value={data.body || ""}
              onChange={(e) => onChange({ body: e.target.value })}
              placeholder="Message body..."
              rows={3}
              className="text-sm resize-none bg-background"
              data-testid="input-body"
            />
          </Field>
        </div>
      );

    case "phone":
      return (
        <Field label="Phone Number">
          <Input {...inp("phone")} placeholder="+1234567890" data-testid="input-phone" type="tel" />
        </Field>
      );

    case "sms":
      return (
        <div className="space-y-3">
          <Field label="Phone Number">
            <Input {...inp("phone")} placeholder="+1234567890" data-testid="input-sms-phone" type="tel" />
          </Field>
          <Field label="Message (optional)">
            <Textarea
              value={data.message || ""}
              onChange={(e) => onChange({ message: e.target.value })}
              placeholder="Pre-filled SMS message..."
              rows={3}
              className="text-sm resize-none bg-background"
              data-testid="input-sms-message"
            />
          </Field>
        </div>
      );

    case "wifi":
      return (
        <div className="space-y-3">
          <Field label="Network Name (SSID)">
            <Input {...inp("ssid")} placeholder="MyWiFiNetwork" data-testid="input-ssid" />
          </Field>
          <Field label="Password">
            <Input {...inp("password")} placeholder="WiFi password" data-testid="input-wifi-password" type="password" />
          </Field>
          <Field label="Security Type">
            <Select
              value={data.encryption || "WPA"}
              onValueChange={(v) => onChange({ encryption: v as "WEP" | "WPA" | "nopass" })}
            >
              <SelectTrigger className="h-9 text-sm bg-background" data-testid="select-encryption">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="WPA">WPA/WPA2</SelectItem>
                <SelectItem value="WEP">WEP</SelectItem>
                <SelectItem value="nopass">No Password</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <div className="flex items-center justify-between">
            <Label className="text-xs font-medium text-muted-foreground">Hidden Network</Label>
            <Switch
              checked={data.hidden || false}
              onCheckedChange={(v) => onChange({ hidden: v })}
              data-testid="switch-hidden"
            />
          </div>
        </div>
      );

    case "location":
      return (
        <div className="space-y-3">
          <Field label="Latitude">
            <Input {...inp("lat")} placeholder="40.7128" data-testid="input-lat" />
          </Field>
          <Field label="Longitude">
            <Input {...inp("lng")} placeholder="-74.0060" data-testid="input-lng" />
          </Field>
          <p className="text-xs text-muted-foreground">
            Find coordinates at{" "}
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-2 hover:underline"
            >
              maps.google.com
            </a>
          </p>
        </div>
      );

    case "vcard":
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Field label="First Name">
              <Input {...inp("firstName")} placeholder="John" data-testid="input-firstname" />
            </Field>
            <Field label="Last Name">
              <Input {...inp("lastName")} placeholder="Doe" data-testid="input-lastname" />
            </Field>
          </div>
          <Field label="Phone">
            <Input {...inp("phone")} placeholder="+1234567890" data-testid="input-vcard-phone" type="tel" />
          </Field>
          <Field label="Email">
            <Input {...inp("email")} placeholder="john@example.com" data-testid="input-vcard-email" type="email" />
          </Field>
          <Field label="Organization">
            <Input {...inp("organization")} placeholder="Company Inc." data-testid="input-org" />
          </Field>
          <Field label="Job Title">
            <Input {...inp("jobTitle")} placeholder="Software Engineer" data-testid="input-jobtitle" />
          </Field>
          <Field label="Website">
            <Input {...inp("website")} placeholder="https://example.com" data-testid="input-vcard-website" type="url" />
          </Field>
          <Field label="Address">
            <Input {...inp("address")} placeholder="123 Main St, New York, NY" data-testid="input-address" />
          </Field>
        </div>
      );

    case "bank":
      return (
        <div className="space-y-3">
          <Field label="Account Name">
            <Input {...inp("accountName")} placeholder="John Doe" data-testid="input-account-name" />
          </Field>
          <Field label="Account Number / IBAN">
            <Input {...inp("accountNumber")} placeholder="GB29NWBK60161331926819" data-testid="input-account-number" />
          </Field>
          <Field label="Bank Name">
            <Input {...inp("bank")} placeholder="Barclays Bank" data-testid="input-bank" />
          </Field>
          <Field label="Amount (optional)">
            <Input {...inp("amount")} placeholder="100.00" data-testid="input-amount" type="number" />
          </Field>
          <Field label="Reference / Note">
            <Input {...inp("reference")} placeholder="Invoice #123" data-testid="input-reference" />
          </Field>
        </div>
      );

    case "whatsapp":
      return (
        <div className="space-y-3">
          <Field label="Phone Number (with country code)">
            <Input {...inp("phone")} placeholder="+1234567890" data-testid="input-whatsapp-phone" type="tel" />
          </Field>
          <Field label="Pre-filled Message (optional)">
            <Textarea
              value={data.message || ""}
              onChange={(e) => onChange({ message: e.target.value })}
              placeholder="Hello, I saw your QR code!"
              rows={3}
              className="text-sm resize-none bg-background"
              data-testid="input-whatsapp-message"
            />
          </Field>
        </div>
      );

    case "instagram":
      return (
        <Field label="Instagram Username">
          <div className="flex">
            <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-border bg-muted text-sm text-muted-foreground">
              @
            </span>
            <Input
              {...inp("username")}
              placeholder="username"
              data-testid="input-instagram"
              className="rounded-l-none h-9 text-sm bg-background"
            />
          </div>
        </Field>
      );

    case "twitter":
      return (
        <Field label="X (Twitter) Username">
          <div className="flex">
            <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-border bg-muted text-sm text-muted-foreground">
              @
            </span>
            <Input
              {...inp("username")}
              placeholder="username"
              data-testid="input-twitter"
              className="rounded-l-none h-9 text-sm bg-background"
            />
          </div>
        </Field>
      );

    case "telegram":
      return (
        <Field label="Telegram Username">
          <div className="flex">
            <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-border bg-muted text-sm text-muted-foreground">
              @
            </span>
            <Input
              {...inp("username")}
              placeholder="username"
              data-testid="input-telegram"
              className="rounded-l-none h-9 text-sm bg-background"
            />
          </div>
        </Field>
      );

    case "discord":
      return (
        <div className="space-y-3">
          <Field label="Server Invite URL">
            <Input {...inp("inviteUrl")} placeholder="https://discord.gg/invite" data-testid="input-discord-invite" type="url" />
          </Field>
        </div>
      );

    case "facebook":
      return (
        <Field label="Facebook Profile or Page URL">
          <Input {...inp("url")} placeholder="https://facebook.com/yourpage" data-testid="input-facebook" type="url" />
        </Field>
      );

    case "youtube":
      return (
        <Field label="YouTube Channel or Video URL">
          <Input {...inp("channelUrl")} placeholder="https://youtube.com/@channel" data-testid="input-youtube" type="url" />
        </Field>
      );

    case "linkedin":
      return (
        <Field label="LinkedIn Profile or Company URL">
          <Input {...inp("url")} placeholder="https://linkedin.com/in/username" data-testid="input-linkedin" type="url" />
        </Field>
      );

    default:
      return null;
  }
}

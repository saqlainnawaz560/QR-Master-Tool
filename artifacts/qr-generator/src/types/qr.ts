export type QRType = 
  | 'url' 
  | 'text' 
  | 'email' 
  | 'phone' 
  | 'sms' 
  | 'wifi' 
  | 'location' 
  | 'vcard' 
  | 'bank' 
  | 'whatsapp' 
  | 'instagram' 
  | 'facebook' 
  | 'youtube' 
  | 'linkedin' 
  | 'telegram' 
  | 'discord' 
  | 'twitter';

export interface QRData {
  url?: string;
  text?: string;
  email?: string;
  subject?: string;
  body?: string;
  phone?: string;
  message?: string;
  ssid?: string;
  password?: string;
  encryption?: 'WEP' | 'WPA' | 'nopass';
  hidden?: boolean;
  lat?: string;
  lng?: string;
  firstName?: string;
  lastName?: string;
  organization?: string;
  jobTitle?: string;
  address?: string;
  website?: string;
  accountName?: string;
  accountNumber?: string;
  bank?: string;
  amount?: string;
  reference?: string;
  username?: string;
  channelUrl?: string;
  inviteUrl?: string;
}

export interface QRStyleOptions {
  width: number;
  height: number;
  margin: number;
  data: string;
  image?: string;
  dotsOptions: {
    color: string;
    type: 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'square' | 'extra-rounded';
  };
  backgroundOptions: {
    color: string;
  };
  imageOptions: {
    crossOrigin: string;
    margin: number;
    imageSize: number;
  };
  cornersSquareOptions: {
    color: string;
    type: 'dot' | 'square' | 'extra-rounded';
  };
  cornersDotOptions: {
    color: string;
    type: 'dot' | 'square';
  };
  qrOptions: {
    errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  };
}

export interface QRHistoryItem {
  id: string;
  type: QRType;
  content: string;
  data: QRData;
  settings: QRStyleOptions;
  timestamp: number;
  thumbnail?: string;
}

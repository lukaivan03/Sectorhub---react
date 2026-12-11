// ღონისძიების დრო: შეცვალეთ მხოლოდ აქ
export const EVENT_TIME = '21:30';
export const EVENT_ISO = `2026-12-21T${EVENT_TIME}:00+04:00`;

export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://blgtbkunmyactjqiliog.supabase.co';
export const SUPABASE_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJsZ3Ria3VubXlhY3RqcWlsaW9nIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MTA2NTUsImV4cCI6MjExMjQ4NjY1NX0.V2Y6Tu88QGAJ1aifXZE_hiMMYD6EaaQMkgFSr9rVrac';

// მძიმით გამოყავით რამდენიმე; შედარება ასოების სიდიდეს არ აქცევს ყურადღებას
export const ADMIN_EMAILS = (import.meta.env.VITE_ADMIN_EMAIL || 'sectorhub.03@gmail.com')
  .split(',')
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

export const LINKS = {
  instagram: 'https://www.instagram.com/_sectorhub_?knvt=MWMwNHBqZXN0c20wcg%3D%3D&utm_source=qr',
  facebook: 'https://www.facebook.com/share/1cTcDS5ZaZ/?mibextid=wwXIfr',
  tiktok: 'https://www.tiktok.com/@_sectorhub_?_r=1&_t=ZS-9C8fBjJNV2a',
  rules: 'https://drive.google.com/file/d/1uABCtTfkeZh-4DG5V-NjCaYwi7LAM3Hu/view?usp=drivesdk',
  maps: 'https://www.google.com/maps/search/?api=1&query=PUB+44+Zandukeli+St+1%2F22+Tbilisi',
};

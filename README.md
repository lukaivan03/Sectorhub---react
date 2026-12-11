# SectorHub სპორტული ვიქტორინა — React პროექტი

Vite + React 18 + React Router + Supabase. ფაილები: `src/` (კოდი), `public/logo.png` (ლოგო), `supabase/schema.sql` (ბაზა და RLS), `vercel.json` (SPA მარშრუტები, რომ `/admin` პირდაპირ იხსნებოდეს).

## Environment Variables (Vercel-ში და ლოკალურად `.env`-ში)

| სახელი | მნიშვნელობა |
|---|---|
| `VITE_SUPABASE_URL` | `https://blgtbkunmyactjqiliog.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | თქვენი anon public გასაღები (იხ. `.env.example`) |
| `VITE_ADMIN_EMAIL` | `sectorhub.03@gmail.com` (რამდენიმე — მძიმით) |

ეს სამი მნიშვნელობა კოდში ნაგულისხმევადაც წერია (`src/config.js`), ამიტომ საიტი ცვლადების გარეშეც იმუშავებს. `service_role` გასაღები არასდროს ჩაწეროთ.

## 1. Supabase (ერთხელ)
1. Supabase → SQL Editor → ჩასვით და გაუშვით `supabase/schema.sql`.
2. Authentication → Users → Add user: `sectorhub.03@gmail.com` + თქვენი პაროლი (Auto Confirm User ჩართეთ).
3. Authentication → Sign In / Providers → Email: გამორთეთ ახალი მომხმარებლების რეგისტრაცია (Allow new users to sign up).

## 2. GitHub
1. github.com → New repository (`sectorhub`, Private ან Public).
2. ტერმინალში პროექტის საქაღალდეში:
```
git init
git add .
git commit -m "SectorHub"
git branch -M main
git remote add origin https://github.com/<თქვენი-სახელი>/sectorhub.git
git push -u origin main
```
(ან GitHub-ის გვერდზე "uploading an existing file" და ჩააგდეთ ყველა ფაილი, `node_modules`-ის გარეშე.)

## 3. Vercel
1. vercel.com → Add New → Project → აირჩიეთ GitHub რეპო → Import.
2. Framework Preset: Vite (ავტომატურად); Build Command `npm run build`; Output `dist`.
3. Environment Variables: დაამატეთ ზემოთ მოცემული სამი ცვლადი.
4. Deploy. შემდეგ ყოველი `git push` ავტომატურად განაახლებს საიტს.

## 4. ტესტი
1. გახსენით Vercel-ის ბმული → "გუნდის რეგისტრაცია" → შეავსეთ სატესტო განაცხადი. უნდა გამოჩნდეს „თქვენი განაცხადი მიღებულია!"
2. გახსენით `/admin` → შედით `sectorhub.03@gmail.com`-ით. ცხრილში სატესტო განაცხადი უნდა ჩანდეს; სცადეთ სტატუსის შეცვლა, ძებნა, CSV, წაშლა (ორი დაჭერა).
3. გამოსვლის შემდეგ `/admin`-ზე ცხრილი არ უნდა ჩანდეს (RLS).

## 5. საკუთარი დომეინი
1. Vercel → პროექტი → Settings → Domains → Add → ჩაწერეთ დომეინი (მაგ. `sectorhub.ge`).
2. Vercel გაჩვენებთ ზუსტ DNS ჩანაწერებს. ჩვეულებრივ: მთავარ დომეინზე `A` ჩანაწერი `76.76.21.21`, `www`-ზე `CNAME` → `cname.vercel-dns.com`. ჩაწერეთ დომეინის რეგისტრატორთან.
3. HTTPS სერტიფიკატი Vercel-ს ავტომატურად გამოაქვს (რამდენიმე წუთიდან რამდენიმე საათამდე).

## ლოკალურად გაშვება
```
npm install
npm run dev      # http://localhost:5173
npm run build
```
ღონისძიების დრო იცვლება მხოლოდ `src/config.js`-ში (`EVENT_TIME`).

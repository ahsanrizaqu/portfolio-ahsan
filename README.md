# Portfolio Ahsan Rizaqu

Website portofolio pribadi berbasis **Next.js App Router**, **TypeScript**, dan **Tailwind CSS**. Project sudah disusun agar dapat langsung di-deploy ke Vercel.

## Menjalankan project

Pastikan Node.js versi LTS terbaru sudah terpasang.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Pemeriksaan sebelum deploy

```bash
npm run lint
npm run build
```

## Bagian yang perlu diganti

1. **Link GitHub**
   Cari `https://github.com/ahsanrizaqu07` bila username berbeda.

2. **Email**
   Cari `ahsanrizaqu07@gmail.com` bila ingin memakai email profesional lain.

3. **Isi proyek**
   Edit `src/data/portfolio.ts` untuk mengubah skill, proyek, pengalaman, tautan demo, dan repository.

4. **Domain metadata**
   Edit `metadataBase` di `src/app/layout.tsx` setelah memperoleh domain final dari Vercel.

5. **Tautan proyek**
   Isi `codeUrl` atau `demoUrl` pada setiap proyek. Tombol proyek baru muncul ketika salah satu link diisi.

## Deploy melalui GitHub dan Vercel

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/portfolio-ahsan.git
git push -u origin main
```

Setelah repository tersedia di GitHub:

1. Login ke Vercel menggunakan GitHub.
2. Pilih **Add New → Project**.
3. Import repository `portfolio-ahsan`.
4. Framework akan terdeteksi sebagai Next.js.
5. Klik **Deploy**.

Project ini tidak membutuhkan database atau environment variable untuk versi awal.

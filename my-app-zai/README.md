This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Cara Install

Untuk menginstall dependencies proyek ini, jalankan perintah:

```bash
npm install
```

## Cara Menjalankan

Jalankan development server dengan perintah:

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) dengan browser untuk melihat hasilnya.

## Struktur Folder

Proyek ini menggunakan Next.js 15 dengan App Router. Berikut adalah struktur folder utama:

```
my-app-zai/
├── app/                    # Folder utama untuk routing dan halaman
│   ├── layout.tsx         # Layout utama aplikasi
│   ├── page.tsx           # Halaman Home (/)
│   ├── globals.css        # Styling global
│   └── profile/           # Folder untuk route /profile
│       └── page.tsx       # Halaman Profil (/profile)
├── public/                # File statis (gambar, icon, dll)
├── node_modules/          # Dependencies yang terinstall
├── package.json           # Konfigurasi project dan dependencies
├── next.config.ts         # Konfigurasi Next.js
├── tsconfig.json          # Konfigurasi TypeScript
└── README.md             # Dokumentasi proyek
```

### Penjelasan Folder:
- **app/**: Folder utama yang menggunakan App Router Next.js. Setiap subfolder menjadi route otomatis
- **public/**: Menyimpan file statis seperti gambar, favicon, dll yang bisa diakses langsung
- **node_modules/**: Berisi semua dependencies yang diinstall melalui npm

## Getting Started

### Fitur Aplikasi

Aplikasi ini memiliki 2 halaman:
1. **Home** (/) - Halaman utama dengan informasi proyek Next.js
2. **Profile** (/profile) - Halaman profil mahasiswa dengan data diri

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

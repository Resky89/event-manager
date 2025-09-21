# Event Manager

Aplikasi manajemen acara berbasis web yang dibangun dengan Next.js dan React.

## Deskripsi

Event Manager adalah aplikasi yang memungkinkan pengguna untuk membuat, mengelola, dan mengatur berbagai jenis acara. Aplikasi ini menyediakan fitur kalender interaktif, dashboard untuk melihat statistik acara, dan manajemen pengguna.

## Fitur

- Dashboard untuk melihat statistik dan ringkasan acara
- Kalender interaktif untuk melihat jadwal acara
- Manajemen acara (tambah, edit, hapus)
- Manajemen pengguna
- Tema yang dapat disesuaikan

## Teknologi

- [Next.js](https://nextjs.org/) - Framework React untuk aplikasi web
- [React](https://reactjs.org/) - Library JavaScript untuk membangun antarmuka pengguna
- [TypeScript](https://www.typescriptlang.org/) - Superset JavaScript dengan pengetikan statis
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS untuk desain yang cepat
- [React Big Calendar](https://github.com/jquense/react-big-calendar) - Komponen kalender untuk React

## Memulai

### Prasyarat

- Node.js (versi 14 atau lebih tinggi)
- npm atau yarn

### Instalasi

1. Clone repositori ini
   ```
   git clone <url-repositori>
   cd event-manager
   ```

2. Instal dependensi
   ```
   npm install
   # atau
   yarn install
   ```

3. Jalankan server pengembangan
   ```
   npm run dev
   # atau
   yarn dev
   ```

4. Buka [http://localhost:3000](http://localhost:3000) di browser Anda

5. Login dengan kredensial berikut:
   - **Username**: admin
   - **Password**: admin123

## Struktur Proyek

```
event-manager/
├── public/           # Aset statis
├── src/
│   ├── app/          # Komponen halaman Next.js
│   ├── components/   # Komponen React yang dapat digunakan kembali
│   ├── context/      # Konteks React (Auth, Theme)
│   ├── data/         # Data statis dan mock
│   ├── styles/       # File CSS global
│   └── utils/        # Fungsi utilitas
├── .gitignore        # File yang diabaikan oleh git
├── next.config.js    # Konfigurasi Next.js
├── package.json      # Dependensi dan skrip
└── tsconfig.json     # Konfigurasi TypeScript
```

## Skrip

- `npm run dev` - Menjalankan server pengembangan
- `npm run build` - Membangun aplikasi untuk produksi
- `npm run start` - Menjalankan aplikasi yang sudah dibangun
- `npm run lint` - Menjalankan linter

## Lisensi

ISC
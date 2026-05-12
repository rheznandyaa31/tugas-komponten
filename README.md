# Agenda Nusantara — Mobile Todo App

Agenda Nusantara adalah aplikasi mobile untuk mencatat dan mengelola daftar tugas (todo list) dengan fokus pada kemudahan penggunaan dan privasi data. Seluruh data disimpan secara lokal di perangkat pengguna menggunakan SQLite.

## 🚀 Fitur Utama

- **Multi-User System**: Mendukung beberapa akun lokal dalam satu perangkat.
- **Manajemen Tugas (CRUD)**: Tambah, edit, hapus, dan tandai tugas sebagai selesai.
- **Kategorisasi**: Kelompokkan tugas berdasarkan tingkat kepentingan (Penting/Biasa).
- **Statistik Produktivitas**: Visualisasi performa penyelesaian tugas dalam 7 hari terakhir menggunakan chart.
- **Penyimpanan Lokal**: 100% offline, data aman di dalam database SQLite perangkat.
- **UI Modern**: Desain bersih dan responsif dengan micro-animations.

## 🛠️ Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) dengan [Expo SDK 54](https://expo.dev/)
- **Bahasa**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- **Navigation**: [React Navigation v6](https://reactnavigation.org/)
- **Icons**: [Lucide React Native](https://lucide.dev/guide/packages/lucide-react-native)
- **Charts**: [react-native-chart-kit](https://github.com/indie6/react-native-chart-kit)

## 📦 Cara Menjalankan Project

### Prasyarat
- Node.js (versi terbaru direkomendasikan)
- npm atau yarn
- Expo Go (di smartphone) atau Android Emulator/iOS Simulator

### Langkah-langkah

1. **Clone Repository**
   ```bash
   git clone <repository-url>
   cd to-do-list-react-native
   ```

2. **Install Dependensi**
   ```bash
   npm install
   ```

3. **Jalankan Aplikasi**
   ```bash
   # Menjalankan bundler Expo
   npm start
   ```

4. **Buka di Perangkat**
   - **Android**: Tekan `a` di terminal atau scan QR code menggunakan aplikasi Expo Go.
   - **iOS**: Tekan `i` di terminal (membutuhkan macOS dan Xcode).
   - **Web**: Tekan `w` di terminal.

## 📁 Struktur Folder

```txt
src/
├── components/     # Komponen UI yang dapat digunakan kembali
├── constants/      # Token warna, spacing, dan konfigurasi lainnya
├── context/        # State management (Authentication)
├── database/       # Konfigurasi SQLite dan Repository Pattern
├── hooks/          # Custom hooks (Task management logic)
├── navigation/     # Konfigurasi App Navigator
├── screens/        # Komponen halaman (Login, Home, Task, dll)
├── services/       # Business logic dan data processing
└── types/          # Definisi tipe TypeScript
```

## 🔒 Catatan Keamanan
Aplikasi ini menggunakan penyimpanan lokal. Jika aplikasi dihapus, data di dalam SQLite juga akan terhapus kecuali dilakukan backup database secara manual.

---
Dikembangkan untuk memenuhi kriteria penilaian Mobile Developer.

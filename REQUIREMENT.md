# Agenda Nusantara — Mobile Todo App

## 1. About Project

### Deskripsi

Agenda Nusantara adalah aplikasi mobile sederhana untuk mencatat dan mengelola daftar tugas (todo list) pengguna. Aplikasi berjalan secara offline dan menyimpan seluruh data pada database lokal SQLite tanpa menggunakan backend/API.

Aplikasi ditujukan untuk memenuhi requirement assessment mobile developer dengan fokus pada:

- CRUD task
- Penyimpanan lokal SQLite
- Kategori task
- Status penyelesaian
- Statistik task

---

### Teknologi

- React Native
- TypeScript
- React Navigation
- SQLite
- React Native CLI

---

### Tujuan Aplikasi

Membantu pengguna:

- Menambahkan tugas
- Mengatur deadline
- Mengelompokkan tugas
- Menandai tugas selesai/belum
- Melihat statistik produktivitas

---

### Requirement yang Dipenuhi

✅ Mobile app  
✅ Offline/local database  
✅ SQLite  
✅ CRUD data  
✅ Statistik task  
✅ Android compatible  
✅ Tanpa backend/API/server

---

# 2. Arsitektur Project

## Architecture Pattern

Menggunakan pattern sederhana:

```txt
Presentation Layer
    ↓
Service Layer
    ↓
Database Layer (SQLite)
```

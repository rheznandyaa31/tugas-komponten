# SPLASH

```
  App dibuka
  ↓
  Splash screen tampil
  ↓
  Inisialisasi database SQLite
  ↓
  Navigate ke Home Screen
```

# HOME

```
  User membuka Home
  ↓
  App mengambil semua task dari SQLite
  ↓
  Task ditampilkan dalam list
  ↓
  Tampilkan statistik task
```

# ADD TASK

```
  User klik tombol tambah
  ↓
  Masuk ke Add Task Screen
  ↓
  Input:
  - judul
  - deskripsi
  - deadline
  - kategori
  ↓
  Klik simpan
  ↓
  Validasi input
  ↓
  Insert ke SQLite
  ↓
  Kembali ke Home
  ↓
  List auto refresh
```

# EDIT TASK

```
  User pilih task
  ↓
  Masuk detail/edit screen
  ↓
  Edit data
  ↓
  Klik update
  ↓
  Update SQLite
  ↓
  Refresh Home Screen
```

# DELETE TASK

```
  User klik delete
  ↓
  Muncul confirmation dialog
  ↓
  User confirm
  ↓
  Delete dari SQLite
  ↓
  Refresh list
```

# STATUS TOGGLE

```
  User klik checkbox
  ↓
  Update is_completed
  ↓
  Refresh statistik
  ↓
  Update tampilan task
```

# FILTER TASk

```
  User memilih filter
  ↓
  Query/filter data
  ↓
  Render hasil filter
```

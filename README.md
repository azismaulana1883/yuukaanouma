# Yuukaa No Uma (ゆうかあのうま)

Game balap kuda & *name picker* 3D di browser yang terinspirasi dari mekanik **Uma Musume: Pretty Derby**, dibangun menggunakan **Node.js + React.js (`.jsx`) + Three.js (`@react-three/fiber`)**.

---

## Fitur Utama

- **2 Mode Karakter**:
  - **Kuda 3D (`Horse.glb`)**: Model kuda 3D dengan animasi lari *morph-target* yang kecepatannya menyesuaikan laju lari serta kemiringan alami (*banking*) saat berbelok.
  - **Lab Cewek Anime (`AnimeTestPage.jsx`)**: 16 desain karakter *Uma Musume* (Special Week, Silence Suzuka, Tokai Teio, Gold Ship, Daiwa Scarlet, Mejiro McQueen, Oguri Cap, Vodka, Rice Shower, Haru Urara, Symboli Rudolf, Maruzensky, Agnes Tachyon, Kitasan Black, Tamamo Cross, Mihono Bourbon) dengan animasi lari 4-frame.
- **3 Arena Balapan 3D**:
  - **Tokyo Racecourse (東京競馬場)** — Turf dengan *homestretch* panjang & pohon sakura.
  - **Nakayama Racecourse (中山競馬場)** — Turf dengan tikungan tajam dan tanjakan (*uphill slope*) menjelang garis finis.
  - **Oi Racecourse Twinkle (大井競馬場)** — Dirt balapan malam dengan lampu sorot stadion.
- **Jarak, Cuaca, & Stamina Adil**:
  - Pilihan jarak **Sprint**, **Mile**, **Medium**, dan **Long**, serta cuaca **Acak**, **Cerah**, **Berawan**, **Hujan**, dan **Salju** (partikel GPU Shader).
  - Seluruh kuda memulai dengan stamina `100%`; menguras stamina terlalu banyak memicu status **`LELAH`** (`0.84x` kecepatan), sementara **All-Out 10 Detik Terakhir** memaksa semua kuda mengeluarkan sisa skill & staminanya.
- **Koleksi Lengkap Skill Acak *Uma Musume***:
  - **Hijau (Pasif)**, **Biru (Recovery)**, **Kuning (Speed/Accel)**, **Emas (Rare)**, **Merah (Debuff ke lawan)**, dan **Special / Unique Skill**.
- **Pendaftaran Peserta & Timer Kustom**:
  - Mendukung *paste* daftar nama per baris (`1. Nama` atau `Nama`), durasi balapan kustom (terkalibrasi dengan *Dynamic Pack Pacer*), pilihan kamera **Dari Atas / Dari Samping / Ikuti / Bebas**, indikator **Live FPS**, audio **Umapyoi Densetsu (2021)** + atmosfer tegang **Final 100m**, serta modal **? How To Play**.

---

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173/` di browser.

*(Opsional)* Letakkan file MP3 **Umapyoi Densetsu (2021)** di `public/audio/umapyoi-densetsu-2021.mp3` atau unggah langsung melalui tombol **Pilih File MP3/OGG** di panel setup.

---

**Created by Azis Maulana (Yuukaa)**

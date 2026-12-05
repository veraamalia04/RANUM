import { BookOpenCheck, GraduationCap, Heart, LogIn, PartyPopper, Shapes, Sprout, type LucideIcon } from 'lucide-react'
import type { Category } from '../../lib/categories'
import { t } from '../../lib/i18n'

// All guide text for #/panduan; GuidePage only renders it. Photos are screenshots in backend/Data/GuidancePhotos,
// served behind login by GET /api/guide/{name}.

// gif: a step-by-step recording ({name}.gif); {name}.jpg is the still shown when the reader prefers reduced motion
export type Photo = { name: string; alt: string; gif?: boolean }
export type Part = { title: string; text?: string; steps?: string[]; points?: string[]; note?: string; photo?: Photo }
export type Section = { id: string; title: string; icon: LucideIcon; tint: string; intro?: string; audience?: 'Guru' | 'Siswa'; parts: Part[] }

export const photoUrl = (name: string, ext: 'jpg' | 'gif' = 'jpg') => `/api/guide/${name}.${ext}`

export const sections: Section[] = [
  {
    id: 'mengenal', title: t('Mengenal RANUM'), icon: Sprout, tint: 'bg-mint',
    parts: [{
      title: t('Apa itu RANUM?'),
      text: t('RANUM (Ruang Eksplorasi Bakat dan Pengembangan Diri Anak) adalah aplikasi web yang membantu anak mengenali minat, mencoba berbagai aktivitas, mengerjakan tantangan kreatif, serta menyimpan dan membagikan karyanya.'),
      points: [
        t('Guru membuat tantangan, memantau aktivitas dan karya siswa, dan menilai jawaban yang perlu diperiksa.'),
        t('Siswa mengikuti tantangan, membagikan karya, berkomentar, mencari teman, dan mengisi portofolio pribadi.'),
      ],
      note: t('Tumbuh dengan Caramu.'),
    }],
  },
  {
    id: 'umum', title: t('Panduan Umum'), icon: LogIn, tint: 'bg-sky/40',
    parts: [
      {
        title: t('Masuk ke aplikasi'),
        steps: [
          t('Buka browser di laptop, komputer, tablet, atau HP yang terhubung ke internet.'),
          t('Buka alamat website RANUM dari pengelola sekolah.'),
          t('Pilih tombol untuk mulai, atau langsung buka halaman Login.'),
          t('Masukkan username dan password dari guru atau administrator.'),
          t('Tekan Masuk.'),
        ],
        note: t('Ada tiga peran akun: Siswa, Guru, dan Admin. Menu yang tampil berbeda sesuai peranmu.'),
        photo: { name: 'login', gif: true, alt: t('Halaman login RANUM') },
      },
      {
        title: t('Profil'),
        text: t('Profil berisi avatar, mood, bio singkat, tempat lahir, dan tanggal lahir. Kelimanya wajib diisi.'),
        points: [
          t('Siswa wajib melengkapi profil sebelum bisa memakai fitur lain.'),
          t('Guru bisa melengkapi profil lewat halaman Profil.'),
          t('Untuk mengubah profil nanti, buka menu avatar lalu pilih Pengaturan.'),
          t('Username dan kelas tidak bisa diubah sendiri. Minta bantuan guru atau admin.'),
        ],
      },
      {
        title: t('Menu avatar: Profil, Pengaturan, dan Keluar'),
        points: [
          t('Klik avatar di pojok kanan atas untuk membuka Profil, Pengaturan, atau Keluar.'),
          t('Di Pengaturan kamu bisa memperbarui profil dan mengganti password.'),
          t('Pilih Keluar kalau sudah selesai, apalagi di perangkat bersama.'),
          t('Tombol ID / EN di sebelahnya mengganti bahasa tampilan.'),
        ],
        photo: { name: 'menu-avatar', gif: true, alt: t('Menu avatar yang terbuka') },
      },
      {
        title: t('Pengaturan'),
        text: t('Ubah avatar, mood, bio, tempat dan tanggal lahir, lalu tekan Simpan perubahan. Ganti password di bagian bawah halaman.'),
        photo: { name: 'pengaturan', alt: t('Halaman Pengaturan') },
      },
    ],
  },
  {
    id: 'guru', title: t('Panduan untuk Guru'), icon: GraduationCap, tint: 'bg-sun/50', audience: 'Guru',
    intro: t('Guru mengelola akun siswa, membuat tantangan, memeriksa dan menilai jawaban, serta mendampingi siswa menjelajahi minat dan bakatnya.'),
    parts: [
      {
        title: t('Beranda Guru'),
        text: t('Setelah masuk, Beranda menampilkan ringkasan aktivitas:'),
        points: [
          t('Jumlah tantangan buatanmu, jawaban masuk, jawaban yang menunggu nilai, dan jumlah siswa.'),
          t('Daftar Perlu Dinilai: tantangan yang punya jawaban belum dinilai.'),
          t('Tantanganku, siswa per kelas, dan karya terbaru di Jelajah.'),
          t('Tombol cepat: Buat tantangan, Kelola akun, dan Jelajah.'),
        ],
        note: t('Menu Guru: Beranda, Tantangan, Jelajah, dan Kelola Akun.'),
        photo: { name: 'guru-beranda', alt: t('Beranda Guru') },
      },
      {
        title: t('Mengelola akun siswa'),
        steps: [
          t('Pilih menu Kelola Akun.'),
          t('Lihat daftar akun. Gunakan pencarian dan filter kelas untuk menemukan siswa.'),
          t('Di kartu Buat akun baru, isi username, password, dan kelas siswa.'),
          t('Tekan Buat akun siswa, lalu berikan username dan password itu ke siswa.'),
          t('Untuk mengubah username, kelas, atau password siswa, pilih Edit akun. Untuk menghapus, pilih Hapus akun.'),
        ],
        note: t('Guru hanya bisa membuat akun Siswa. Admin bisa membuat akun Guru dan Siswa. Menghapus akun ikut menghapus semua karya dan jawaban miliknya.'),
        photo: { name: 'guru-kelola-akun', gif: true, alt: t('Halaman Kelola Akun') },
      },
      {
        title: t('Membuat tantangan'),
        steps: [
          t('Buka menu Tantangan, lalu pilih Buat tantangan.'),
          t('Isi judul dan cerita tantangan dengan bahasa yang mudah dipahami siswa.'),
          t('Pilih kelas yang disarankan (opsional). Ini hanya label, semua siswa tetap bisa mengambilnya.'),
          t('Pilih satu atau beberapa kategori.'),
          t('Tambahkan poster kalau mau (opsional).'),
          t('Tambah soal: Pilihan Ganda, Essay, atau Menggambar.'),
          t('Pilihan Ganda: tulis pertanyaan dan 2–6 pilihan, lalu klik lingkaran di pilihan yang benar.'),
          t('Essay: tulis pertanyaan yang dijawab siswa dengan teks.'),
          t('Menggambar: tulis perintah gambar. Siswa bisa menggambar langsung atau mengunggah foto gambarnya.'),
          t('Periksa lagi, lalu tekan Posting challenge.'),
        ],
        photo: { name: 'guru-buat-tantangan', gif: true, alt: t('Formulir membuat tantangan') },
      },
      {
        title: t('Menilai jawaban siswa'),
        steps: [
          t('Buka Tantangan, lalu pilih tantangannya. Dari Beranda, kamu juga bisa membuka daftar Perlu Dinilai.'),
          t('Di bagian Jawaban siswa, klik nama siswa untuk membuka jawabannya.'),
          t('Pilihan Ganda sudah dinilai otomatis (100 kalau benar, 0 kalau salah).'),
          t('Untuk Essay dan Menggambar, isi nilai 1–100 atau pilih tombol cepat 50, 70, 85, 100.'),
          t('Tulis catatan untuk siswa kalau perlu (opsional).'),
          t('Tekan Simpan nilai.'),
        ],
        note: t('Nilai akhir adalah rata-rata nilai semua soal, dan muncul di profil siswa setelah semua soal dinilai. Bagian Soal & kunci jawaban menunjukkan jawaban yang benar.'),
        photo: { name: 'guru-menilai', gif: true, alt: t('Membuka dan menilai jawaban siswa') },
      },
      {
        title: t('Menghapus tantangan'),
        text: t('Di daftar Tantangan, pilih ikon hapus pada tantangan buatanmu lalu konfirmasi. Semua jawaban siswa untuk tantangan itu ikut terhapus, jadi periksa dulu sebelum menghapus.'),
      },
      {
        title: t('Jelajah Karya'),
        steps: [
          t('Pilih menu Jelajah.'),
          t('Tulis cerita atau keterangan karya, tambahkan foto kalau ada. Unggahan boleh teks, foto, atau keduanya.'),
          t('Pilih kategori karya, lalu tekan Unggah karya.'),
          t('Pakai filter kategori dan Tampilkan kelas untuk menyaring feed.'),
          t('Buka komentar di sebuah karya untuk membaca dan menulis komentar.'),
        ],
        note: t('Guru dan Admin bisa menghapus karya atau komentar yang tidak pantas. Tidak ada tombol suka, hanya komentar yang membangun.'),
        photo: { name: 'jelajah', gif: true, alt: t('Halaman Jelajah Karya') },
      },
    ],
  },
  {
    id: 'siswa', title: t('Panduan untuk Siswa'), icon: Heart, tint: 'bg-blush/35', audience: 'Siswa',
    intro: t('Kenali fitur RANUM, ikuti tantangan, bagikan karya, cari teman, dan simpan hasil eksplorasimu di portofolio.'),
    parts: [
      {
        title: t('Melengkapi profil'),
        text: t('Saat pertama kali masuk, kamu harus melengkapi profil dulu:'),
        steps: [
          t('Pilih avatar yang paling kamu suka.'),
          t('Pilih mood yang menggambarkan perasaanmu hari ini.'),
          t('Tulis bakat dan hobimu.'),
          t('Isi tempat dan tanggal lahir.'),
          t('Tekan Simpan & mulai.'),
        ],
        photo: { name: 'siswa-lengkapi-profil', gif: true, alt: t('Formulir melengkapi profil siswa') },
      },
      {
        title: t('Beranda dan Temukan Bakatmu'),
        steps: [
          t('Buka Beranda setelah masuk.'),
          t('Lihat kartu tantangan yang belum kamu ambil.'),
          t('Pilih kategori di Temukan Bakatmu untuk menyaring tantangan sesuai minatmu.'),
          t('Baca judul dan cerita tantangannya.'),
          t('Tekan Terima & Kerjakan untuk langsung mulai.'),
        ],
        note: t('Label kelas pada tantangan hanya saran. Kamu boleh mengambil tantangan dari kelas mana pun.'),
        photo: { name: 'siswa-beranda', gif: true, alt: t('Beranda siswa') },
      },
      {
        title: t('Daftar tantangan'),
        text: t('Menu Tantangan membagi tantanganmu ke empat tab:'),
        points: [
          t('Baru: tantangan yang belum kamu ambil.'),
          t('Dikerjakan: sudah kamu ambil tapi belum dikumpulkan.'),
          t('Menunggu nilai: sudah dikumpulkan, sedang diperiksa guru.'),
          t('Selesai: sudah dinilai.'),
        ],
        photo: { name: 'siswa-tantangan', gif: true, alt: t('Daftar tantangan dengan tab status') },
      },
      {
        title: t('Mengerjakan tantangan'),
        steps: [
          t('Pilih tantangan. Kalau belum diambil, tekan Terima & Kerjakan.'),
          t('Pilihan Ganda: pilih satu jawaban.'),
          t('Essay: tulis jawabanmu di kotak yang tersedia.'),
          t('Menggambar: gambar langsung di kanvas, atau pilih Upload foto untuk mengunggah foto gambarmu.'),
          t('Periksa lagi semua jawaban.'),
          t('Tekan Kumpulkan jawaban.'),
        ],
        note: t('Jawaban hanya bisa dikumpulkan satu kali dan tidak bisa diubah lagi. Pastikan semuanya sudah lengkap.'),
        photo: { name: 'siswa-kerjakan', gif: true, alt: t('Mengerjakan soal tantangan') },
      },
      {
        title: t('Melanjutkan tantangan'),
        text: t('Jawabanmu tersimpan otomatis sebagai draft setiap kali kamu mengubahnya. Buka tab Dikerjakan dan pilih tantangan bertanda Draft tersimpan · Lanjutkan untuk meneruskan, bahkan dari perangkat lain dengan akun yang sama.'),
      },
      {
        title: t('Melihat hasil'),
        points: [
          t('Pilihan Ganda langsung dinilai otomatis.'),
          t('Essay dan Menggambar dinilai guru dulu. Selama itu, tantangan ada di tab Menunggu nilai.'),
          t('Setelah dinilai, tantangan pindah ke tab Selesai, lengkap dengan nilai dan catatan guru.'),
          t('Semua nilaimu juga tampil di Prestasi Tantangan pada halaman Profil.'),
        ],
        photo: { name: 'siswa-hasil', alt: t('Hasil tantangan yang sudah dinilai') },
      },
      {
        title: t('Membagikan karya di Jelajah'),
        steps: [
          t('Pilih menu Jelajah.'),
          t('Tulis cerita, pengalaman, atau ide tentang karyamu.'),
          t('Tambahkan foto karyamu kalau ada.'),
          t('Pilih kategori yang cocok, misalnya Seni, Musik, atau Teknologi.'),
          t('Tekan Unggah karya.'),
          t('Lihat karya teman dan guru, lalu beri komentar yang baik dan membangun.'),
        ],
        note: t('Kamu bisa melihat karya teman sekelas, temanmu, dan guru.'),
        photo: { name: 'jelajah', gif: true, alt: t('Halaman Jelajah Karya') },
      },
      {
        title: t('Mencari dan menambah teman'),
        steps: [
          t('Pilih menu Teman.'),
          t('Buka tab Cari, ketik username teman, lalu tekan Enter. Kalau kolom pencarian kosong, teman sekelasmu yang tampil.'),
          t('Tekan Tambah teman untuk mengirim permintaan.'),
          t('Buka tab Permintaan untuk melihat permintaan yang masuk dan yang sudah kamu kirim.'),
          t('Terima permintaan kalau kamu mau berteman.'),
        ],
        note: t('Angka kecil di menu Teman menunjukkan jumlah permintaan yang masuk.'),
        photo: { name: 'siswa-teman', gif: true, alt: t('Halaman Teman') },
      },
      {
        title: t('Portofolioku'),
        steps: [
          t('Pilih menu Portofolioku.'),
          t('Tekan Unggah Karya.'),
          t('Isi judul karya dan cerita singkatnya.'),
          t('Pilih satu file: foto JPEG atau dokumen PDF, maksimal 5 MB.'),
          t('Tekan Simpan ke portofolio.'),
          t('Klik sebuah karya untuk melihat file dan keterangannya.'),
          t('Pakai tombol hapus untuk menghapus karya dari portofolio.'),
        ],
        note: t('Teman sekelas, temanmu, dan guru bisa melihat portofoliomu.'),
        photo: { name: 'siswa-portofolio', gif: true, alt: t('Halaman Portofolioku') },
      },
      {
        title: t('Profil'),
        text: t('Halaman Profil menampilkan avatar, mood, bio, umur, dan Prestasi Tantangan: jumlah tantangan selesai, rata-rata nilai, dan nilai tertinggi.'),
        photo: { name: 'siswa-profil', alt: t('Halaman profil siswa') },
      },
    ],
  },
  {
    id: 'kategori', title: t('Kategori Bakat dan Minat'), icon: Shapes, tint: 'bg-peach/25',
    intro: t('Kategori mengelompokkan tantangan dan karya supaya kamu mudah menemukan aktivitas sesuai minatmu. Satu tantangan atau karya boleh punya lebih dari satu kategori.'),
    parts: [],
  },
  {
    id: 'tips', title: t('Tips dan Keamanan Akun'), icon: BookOpenCheck, tint: 'bg-sky/30',
    parts: [{
      title: t('Tips penggunaan'),
      points: [
        t('Jaga username dan password. Jangan bagikan ke siapa pun.'),
        t('Gunakan bahasa yang sopan di unggahan dan komentar.'),
        t('Jangan bagikan data pribadi seperti alamat rumah atau nomor HP.'),
        t('Periksa jawaban sebelum dikumpulkan, karena hanya bisa sekali.'),
        t('Pastikan internet stabil saat mengunggah foto atau dokumen.'),
        t('Gunakan file sesuai ketentuan: foto JPEG, atau PDF maksimal 5 MB untuk portofolio.'),
        t('Kalau tidak bisa masuk atau ada fitur yang tidak berjalan, hubungi guru atau administrator.'),
      ],
    }],
  },
  {
    id: 'penutup', title: t('Penutup'), icon: PartyPopper, tint: 'bg-mint',
    parts: [{
      title: t('Selamat bereksplorasi!'),
      text: t('RANUM ingin menjadi ruang yang menyenangkan bagi siswa untuk mengenali minat, mencoba hal baru, dan mengumpulkan karya. Guru mendampingi lewat tantangan, pemantauan, dan umpan balik yang membangun.'),
    }],
  },
]

// Shown in the "Kategori" section, next to each category's icon and label from lib/categories
export const categoryExamples: Record<Category, string> = {
  Seni: t('Menggambar, membuat karya visual, dan berekspresi secara kreatif.'),
  Musik: t('Bunyi, lagu, alat musik, dan irama.'),
  Teknologi: t('Ide, alat, teknologi, dan memecahkan masalah.'),
  Olahraga: t('Gerak tubuh, kebugaran, dan permainan olahraga.'),
  Komunikasi: t('Menyampaikan ide, bercerita, berdiskusi, dan berinteraksi.'),
  Alam: t('Mengamati lingkungan, tumbuhan, hewan, dan fenomena alam.'),
  Bahasa: t('Membaca, menulis, menyusun cerita, dan menggunakan bahasa.'),
}

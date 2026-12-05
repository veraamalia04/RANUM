import { t } from './i18n'
// "Trivia Hari Ini" on Beranda: a random general-knowledge fact on every visit
// shortcut: a fixed list in code, move to the database if teachers should write their own
export type Trivia = { topic: string; title: string; body: string }

const TRIVIA: Trivia[] = [
  // Hewan
  { topic: t('Hewan'), title: t('Gurita punya tiga jantung!'), body: t('Dua jantung memompa darah ke insang, satu lagi ke seluruh tubuhnya.') },
  { topic: t('Hewan'), title: t('Lebah bisa menari!'), body: t('Lebah menari berputar-putar untuk memberi tahu temannya letak bunga.') },
  { topic: t('Hewan'), title: t('Komodo hanya ada di Indonesia!'), body: t('Kadal terbesar di dunia ini hidup di Pulau Komodo, Rinca, dan Flores.') },
  { topic: t('Hewan'), title: t('Kupu-kupu mengecap dengan kaki!'), body: t('Kupu-kupu punya perasa di kakinya untuk mencicipi daun dan bunga.') },
  { topic: t('Hewan'), title: t('Paus biru adalah hewan terbesar!'), body: t('Panjangnya bisa lebih dari 30 meter, lebih panjang dari 2 bus sekolah.') },
  { topic: t('Hewan'), title: t('Lumba-lumba tidur sebelah otak!'), body: t('Separuh otaknya istirahat, separuhnya tetap bangun supaya bisa bernapas.') },
  // Luar angkasa
  { topic: t('Luar Angkasa'), title: t('Satu hari di Venus lebih lama dari setahunnya!'), body: t('Venus berputar sangat lambat: 243 hari Bumi untuk sekali berputar.') },
  { topic: t('Luar Angkasa'), title: t('Matahari adalah sebuah bintang!'), body: t('Matahari begitu besar sehingga sekitar 1,3 juta Bumi bisa muat di dalamnya.') },
  { topic: t('Luar Angkasa'), title: t('Bulan menjauh dari Bumi!'), body: t('Setiap tahun, Bulan bergeser sekitar 4 cm menjauhi Bumi.') },
  { topic: t('Luar Angkasa'), title: t('Jejak kaki di Bulan masih ada!'), body: t('Di Bulan tidak ada angin, jadi jejak astronaut bisa bertahan jutaan tahun.') },
  { topic: t('Luar Angkasa'), title: t('Saturnus bisa mengapung!'), body: t('Saturnus lebih ringan dari air untuk ukurannya, jadi ia akan mengapung di kolam raksasa.') },
  // Tubuh manusia
  { topic: t('Tubuh Kita'), title: t('Tulang paling kecil ada di telinga!'), body: t('Namanya tulang sanggurdi, ukurannya hanya sekitar 3 milimeter.') },
  { topic: t('Tubuh Kita'), title: t('Jantungmu berdetak 100.000 kali sehari!'), body: t('Jantung terus bekerja memompa darah, bahkan saat kamu tidur.') },
  { topic: t('Tubuh Kita'), title: t('Bayi punya lebih banyak tulang!'), body: t('Bayi lahir dengan sekitar 300 tulang, lalu sebagian menyatu menjadi 206 saat dewasa.') },
  { topic: t('Tubuh Kita'), title: t('Sidik jarimu tidak ada kembarannya!'), body: t('Bahkan anak kembar identik punya sidik jari yang berbeda.') },
  // Bumi & alam
  { topic: t('Bumi'), title: t('Pelangi sebenarnya bulat!'), body: t('Dari pesawat, pelangi kadang terlihat berbentuk lingkaran penuh.') },
  { topic: t('Bumi'), title: t('Petir lebih panas dari Matahari!'), body: t('Suhu petir bisa mencapai 30.000°C, sekitar lima kali permukaan Matahari.') },
  { topic: t('Bumi'), title: t('Sebagian besar Bumi adalah air!'), body: t('Sekitar 71% permukaan Bumi tertutup air, kebanyakan berupa lautan.') },
  { topic: t('Bumi'), title: t('Gunung tertinggi ada di bawah laut!'), body: t('Mauna Kea di Hawaii lebih tinggi dari Everest kalau diukur dari dasar laut.') },
  { topic: t('Bumi'), title: t('Pohon bisa "berbicara"!'), body: t('Pohon saling mengirim zat kimia lewat akar dan jamur di dalam tanah.') },
  // Indonesia
  { topic: t('Indonesia'), title: t('Indonesia punya lebih dari 17.000 pulau!'), body: t('Indonesia adalah negara kepulauan terbesar di dunia.') },
  { topic: t('Indonesia'), title: t('Ada lebih dari 700 bahasa daerah!'), body: t('Indonesia adalah salah satu negara dengan bahasa daerah terbanyak di dunia.') },
  { topic: t('Indonesia'), title: t('Candi Borobudur adalah candi Buddha terbesar!'), body: t('Borobudur dibangun sekitar 1.200 tahun lalu dan punya 504 arca Buddha.') },
  { topic: t('Indonesia'), title: t('Rafflesia adalah bunga terbesar!'), body: t('Rafflesia arnoldii dari Sumatra bisa selebar 1 meter.') },
  // Sains & teknologi
  { topic: t('Sains'), title: t('Madu tidak pernah basi!'), body: t('Madu yang ditemukan di makam kuno Mesir masih bisa dimakan.') },
  { topic: t('Sains'), title: t('Cahaya sangat cepat!'), body: t('Cahaya bisa mengelilingi Bumi sekitar 7 kali hanya dalam 1 detik.') },
  { topic: t('Sains'), title: t('Air bisa mendidih dan membeku bersamaan!'), body: t('Pada tekanan dan suhu tertentu, air bisa berupa es, cair, dan uap sekaligus.') },
  { topic: t('Teknologi'), title: t('Komputer pertama sebesar ruangan!'), body: t('ENIAC, salah satu komputer pertama, beratnya sekitar 27 ton.') },
  { topic: t('Teknologi'), title: t('Robot pertama dibuat untuk pabrik!'), body: t('Robot industri pertama, Unimate, bekerja di pabrik mobil tahun 1961.') },
  // Seni, musik, bahasa, olahraga
  { topic: t('Seni'), title: t('Lukisan Mona Lisa tidak punya alis!'), body: t('Para ahli masih menebak apakah alisnya memang tidak dilukis atau hilang karena dibersihkan.') },
  { topic: t('Musik'), title: t('Angklung berasal dari Jawa Barat!'), body: t('Angklung diakui UNESCO sebagai warisan budaya dunia sejak 2010.') },
  { topic: t('Musik'), title: t('Piano punya 88 tuts!'), body: t('Ada 52 tuts putih dan 36 tuts hitam pada piano standar.') },
  { topic: t('Bahasa'), title: t('Ada kata yang sama dibaca bolak-balik!'), body: t('"Katak" dan "kasur rusak" terbaca sama dari depan maupun belakang. Namanya palindrom.') },
  { topic: t('Olahraga'), title: t('Bulu tangkis adalah olahraga raket tercepat!'), body: t('Kok bisa melesat lebih dari 400 km/jam saat di-smash.') },
  { topic: t('Olahraga'), title: t('Bola sepak dulu dibuat dari kandung kemih babi!'), body: t('Sebelum ada karet, bola dibuat dari kantung hewan yang ditiup.') },
]

// A random fact, never the same one as `current` (so "Fakta lain" always changes)
export function randomTrivia(current?: Trivia) {
  const pool = TRIVIA.filter((t) => t !== current)
  return pool[Math.floor(Math.random() * pool.length)]
}

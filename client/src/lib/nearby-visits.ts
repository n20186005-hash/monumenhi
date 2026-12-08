type Translation = readonly [id: string, en: string];

export interface Visit {
  source: string;
  entrance?: Translation;
  entranceSource?: string;
  hours?: Translation;
  hoursSource?: string;
  tickets?: Translation;
  operator?: string;
}

const registry = "https://museum.kemenbud.go.id/museum/profile/";
const city = "https://mitramuseumjakarta.id/";
const front = ["Pintu depan", "Front entrance"] as const;
const weekdayPrice = ["Rp10.000 pada hari kerja; Rp15.000 pada akhir pekan.", "Rp10,000 on weekdays; Rp15,000 on weekends."] as const;
const historyUnit = "Unit Pengelola Museum Kesejarahan Jakarta";
const artUnit = "Unit Pengelola Museum Seni";

const allDayParks = "https://pusat.jakarta.go.id/berita/general/perekonomian-dan-pembangunan/gubernur-jakarta-resmi-buka-aktivasi-lima-taman-selama-24-jam";

export const nearbyVisits: Record<string, Visit> = {
  katedral: {
    source: "https://katedraljakarta.or.id/misa-dan-sakramen",
  },
  "taman-menteng": {
    source: allDayParks,
    hours: ["Area taman buka 24 jam setiap hari.", "The park grounds are open 24 hours daily."],
  },
  monas: {
    source: "https://enjoy.jakarta.go.id/article/monumen-nasional-monas",
    hours: ["Selasa–Kamis: kawasan 06.00–18.00 WIB, tugu 08.00–18.00 WIB. Jumat–Minggu: kawasan 06.00–22.00 WIB, tugu 08.00–22.00 WIB. Senin tutup.", "Tuesday–Thursday: grounds 06:00–18:00 WIB, monument 08:00–18:00 WIB. Friday–Sunday: grounds 06:00–22:00 WIB, monument 08:00–22:00 WIB. Closed Monday."],
    tickets: ["Dewasa: Rp8.000 untuk pelataran cawan dan museum; Rp24.000 untuk akses puncak. Tarif anak/pelajar dan mahasiswa tercantum pada daftar tiket.", "Adults: Rp8,000 for the cup platform and museum; Rp24,000 for summit access. Child, school pupil and university student rates are listed on the ticket page."],
  },
  "galeri-nasional": {
    source: "https://gni.kemenbud.go.id/kunjungi-kami",
    hours: ["Selasa–Kamis 10.00–18.00 WIB; Jumat–Minggu 10.00–20.00 WIB. Senin tutup.", "Tuesday–Thursday 10:00–18:00 WIB; Friday–Sunday 10:00–20:00 WIB. Closed Monday."],
    tickets: ["Pilih kategori tiket pada halaman kunjungan Galeri Nasional. Tiket berlaku untuk pameran yang sedang berlangsung.", "Choose your ticket category on the National Gallery’s visitor page. Tickets cover exhibitions currently on display."],
  },
  "lapangan-banteng": {
    source: "https://pusat.jakarta.go.id/kelurahan/kelurahan-pasar-baru/fasilitas/taman-hutan-kota/taman-lapangan-banteng",
    hours: ["Area taman buka 24 jam setiap hari.", "The park grounds are open 24 hours daily."],
    tickets: ["Masuk ke taman gratis.", "Park admission is free."],
  },
  "taman-suropati": {
    source: "https://www.jakarta.go.id/taman-kota",
    hours: ["Setiap hari 07.00–22.00 WIB.", "Daily 07:00–22:00 WIB."],
  },
  istiqlal: {
    source: "https://www.indonesia.travel/id/id/travel-ideas/pilgrimage/masjid-istiqlal",
    entrance: ["Dari Stasiun Juanda, lanjutkan dengan berjalan kaki menuju area masjid di Jalan Taman Wijaya Kusuma dan ikuti petunjuk pengunjung.", "Walk from Juanda Station towards the mosque on Jalan Taman Wijaya Kusuma and follow visitor signs."],
    hours: ["Masjid buka setiap hari. Jam kunjungan wisata mengikuti kegiatan ibadah dan jadwal tur.", "The mosque opens daily. Tourist visits depend on worship and tour schedules."],
  },
  "joang-45": {
    source: registry + "museum%2Bjoang%2B45",
    entrance: ["Masuk dari plaza depan Gedung Joang ’45 menuju loket.", "Enter from the front plaza of Gedung Joang ’45 and continue to the ticket desk."],
    hours: ["Selasa–Minggu 08.00–16.00 WIB; Jumat sampai 16.30; Senin tutup.", "Tuesday–Sunday 08:00–16:00 WIB; Friday until 16:30; closed Monday."],
    operator: historyUnit,
  },
  "perumusan-proklamasi": {
    source: registry + "museum%2Bperumusan%2Bnaskah%2Bproklamasi",
    entrance: ["Jalan Imam Bonjol No. 1", "1 Jalan Imam Bonjol"],
    hours: ["Selasa–Minggu 08.00–16.00 WIB; Jumat sampai 16.30. Tutup Senin dan hari libur nasional.", "Tuesday–Sunday 08:00–16:00 WIB; Friday until 16:30. Closed Mondays and public holidays."],
    tickets: ["Rp2.000 menurut registri museum nasional.", "Rp2,000 as listed in the national museum registry."],
    operator: "Museum dan Cagar Budaya",
  },
  prasasti: {
    source: registry + "museum%2B%2Bprasasti",
    entrance: ["Pintu utama, Jalan Tanah Abang I No. 1.", "Main entrance at 1 Jalan Tanah Abang I."],
    hours: ["Selasa–Minggu 09.00–15.00 WIB. Tutup Senin dan hari libur nasional.", "Tuesday–Sunday 09:00–15:00 WIB. Closed Mondays and public holidays."],
    operator: historyUnit,
  },
  tekstil: {
    source: registry + "museum%2Btekstil",
    entrance: front,
    hours: ["Selasa–Minggu 09.00–16.00 WIB; Senin tutup.", "Tuesday–Sunday 09:00–16:00 WIB; closed Monday."],
    operator: artUnit,
  },
  maritim: {
    source: registry + "museum%2Bbahari",
    hours: ["Selasa–Minggu 08.00–16.00 WIB; Senin tutup.", "Tuesday–Sunday 08:00–16:00 WIB; closed Monday."],
    tickets: weekdayPrice,
    operator: "Unit Pengelola Museum Kebaharian Jakarta",
  },
  fatahillah: {
    source: registry + "museum%2Bsejarah%2Bjakarta",
    entrance: ["Dari Taman Fatahillah, ikuti jalur pengunjung di depan bekas balai kota.", "From Fatahillah Square, follow the visitor approach in front of the former city hall."],
    hours: ["Selasa–Jumat 09.00–15.00 WIB; Sabtu–Minggu 09.00–20.00 WIB; Senin tutup.", "Tuesday–Friday 09:00–15:00 WIB; weekends 09:00–20:00 WIB; closed Monday."],
    tickets: weekdayPrice,
    operator: historyUnit,
  },
  wayang: {
    source: registry + "museum%2Bwayang",
    entrance: ["Pintu depan di sisi barat Taman Fatahillah.", "Front entrance on the west side of Fatahillah Square."],
    hours: ["Selasa–Kamis 09.00–16.00 WIB; Jumat sampai 16.30; Sabtu–Minggu 09.00–20.00; Senin tutup.", "Tuesday–Thursday 09:00–16:00 WIB; Friday until 16:30; weekends 09:00–20:00; closed Monday."],
    tickets: weekdayPrice,
    operator: artUnit,
  },
  keramik: {
    source: city + "seni",
    entrance: ["Pintu depan dari Taman Fatahillah, Jalan Pos Kota No. 2.", "Front entrance from Fatahillah Square at 2 Jalan Pos Kota."],
    operator: artUnit,
  },
  "bank-indonesia": {
    source: "https://www.bi.go.id/en/layanan/kunjungan-bi/default.aspx",
    entrance: ["Jalan Pintu Besar Utara No. 3", "3 Jalan Pintu Besar Utara"],
    hours: ["Selasa–Minggu 08.00–15.30 WIB. Tutup Senin dan hari libur nasional.", "Tuesday–Sunday 08:00–15:30 WIB. Closed Mondays and public holidays."],
    tickets: ["Rp5.000 per orang. Gratis bagi pelajar dengan kartu yang berlaku dan rombongan yang telah disetujui.", "Rp5,000 per person. Free for students with valid ID and approved groups."],
  },
  "bank-mandiri": {
    source: registry + "museum%2Bmandiri",
    entrance: ["Jalan Lapangan Stasiun No. 1, di depan Stasiun Jakarta Kota.", "1 Jalan Lapangan Stasiun, across from Jakarta Kota Station."],
    hours: ["Selasa–Minggu 09.00–15.00 WIB. Tutup Senin dan hari libur nasional.", "Tuesday–Sunday 09:00–15:00 WIB. Closed Mondays and public holidays."],
  },
  "sunda-kelapa": {
    source: "https://pelindo.co.id/index.php/port/pelabuhan-sunda-kelapa",
    entrance: ["Gunakan Jalan Maritim No. 8 sebagai titik acuan dan tanyakan kepada petugas jalur yang dibuka untuk pengunjung.", "Use 8 Jalan Maritim as a reference and ask port staff which route is open to visitors."],
    operator: "PT Pelabuhan Indonesia (Persero) · Pelindo",
  },
  "m-bloc": {
    source: "https://enjoy.jakarta.go.id/article/m-bloc-hub-kreatif-untuk-hangout-seru",
    entranceSource: "https://sisparnas.kemenpar.go.id/p/6114",
    entrance: ["Jalan Panglima Polim Raya No. 37, Melawai.", "37 Jalan Panglima Polim Raya, Melawai."],
    hours: ["Hari kerja 10.00–22.00 WIB; akhir pekan 07.00–22.00 WIB.", "Weekdays 10:00–22:00 WIB; weekends 07:00–22:00 WIB."],
  },
  "taman-literasi": {
    source: "https://www.tamanliterasi.id/index_p-libinfo.html",
    hoursSource: allDayParks,
    hours: ["Area taman buka 24 jam setiap hari. Ruang baca mengikuti jadwal perpustakaan.", "The park grounds are open 24 hours daily. The reading room follows the library’s schedule."],
    operator: "PT Integrasi Transit Jakarta",
  },
  "museum-nasional": {
    source: "https://www.museumnasional.or.id/layanan-blu/",
    entrance: ["Jalan Medan Merdeka Barat No. 12", "12 Jalan Medan Merdeka Barat"],
    hours: ["Selasa–Kamis 08.00–18.00 WIB; Jumat–Minggu 08.00–20.00 WIB. Tutup Senin dan hari libur nasional.", "Tuesday–Thursday 08:00–18:00 WIB; Friday–Sunday 08:00–20:00 WIB. Closed Mondays and public holidays."],
    tickets: ["Dewasa WNI Rp50.000; pelajar WNI Rp30.000; pengunjung asing Rp150.000; pemegang KITAS Rp50.000. ImersifA Rp35.000 di luar tiket museum.", "Indonesian adults Rp50,000; Indonesian school students Rp30,000; foreign visitors Rp150,000; KITAS holders Rp50,000. ImersifA costs Rp35,000 in addition to museum admission."],
  },
};

const nearbyGoogleTravel = "https://www.google.com/travel/hotels/entity/CgoI-_2H7-fT4fUkEAE";

export type ReviewSnapshot = { stars: number; count: number; source: string };

// Google Travel attraction listings consulted on 8 December 2026.
export const nearbyReviewSnapshots: Record<string, ReviewSnapshot | undefined> = {
  monas: { stars: 4.6, count: 122729, source: nearbyGoogleTravel },
  istiqlal: { stars: 4.8, count: 22001, source: nearbyGoogleTravel },
  "museum-nasional": { stars: 4.7, count: 21109, source: nearbyGoogleTravel },
  fatahillah: { stars: 4.6, count: 22934, source: nearbyGoogleTravel },
  wayang: { stars: 4.5, count: 5251, source: nearbyGoogleTravel },
  "bank-indonesia": {
    stars: 4.7,
    count: 11623,
    source: "https://www.google.com/travel/hotels/entity/CgoI-vyY8YvB764TEAE",
  },
};

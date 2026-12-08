type Translation = readonly [id: string, en: string];

const areas = [
  ["Gambir dan Sawah Besar", "Gambir and Sawah Besar",
    "Pilih Gambir untuk Monas dan galeri, atau sekitar Juanda untuk memasangkan Istiqlal, Katedral, dan Pasar Baru dalam satu hari.",
    "Stay near Gambir for Monas and the gallery, or near Juanda to combine Istiqlal, the Cathedral and Pasar Baru in one day."],
  ["Menteng dan Cikini", "Menteng and Cikini",
    "Pilih sekitar Cikini untuk akses KRL dan acara malam di TIM. Pilih Menteng dekat Thamrin jika rencana berikutnya berangkat dari MRT Bundaran HI.",
    "Stay near Cikini for commuter rail and evening events at TIM. Choose Menteng near Thamrin if your next leg starts at Bundaran HI MRT."],
  ["Kota Tua dan Glodok", "Kota Tua and Glodok",
    "Pilih sekitar Stasiun Jakarta Kota untuk jalan kaki ke museum. Glodok lebih praktis bila kunjungan dimulai di Petak Sembilan.",
    "Stay near Jakarta Kota Station to walk to the museums. Glodok is more convenient if your visit starts in Petak Sembilan."],
  ["Senayan dan Blok M", "Senayan and Blok M",
    "Pilih Senayan untuk acara stadion atau Blok M untuk ruang kreatif dan taman baca. Keduanya memberi akses ke jalur MRT.",
    "Stay in Senayan for stadium events or in Blok M for creative venues and the reading park. Both give access to the MRT line."],
] as const;

const styles = {
  museum: {
    label: ["Museum atau galeri", "Museum or gallery"],
    note: ["Berangkat lebih awal untuk menyisakan waktu di pameran utama. Simpan makanan dan minuman sebelum masuk dan ikuti ketentuan foto tiap ruang.", "Arrive early enough for the main exhibition. Put away food and drink before entering and follow the photography rules in each room."],
  },
  worship: {
    label: ["Tempat ibadah", "Place of worship"],
    note: ["Gunakan pakaian yang menutupi bahu dan lutut. Beri ruang pada orang yang beribadah dan ikuti arahan petugas sebelum masuk.", "Cover shoulders and knees. Give worshippers space and follow staff directions before entering."],
  },
  park: {
    label: ["Taman atau ruang publik", "Park or public space"],
    note: ["Bawa air minum saat menyusuri ruang terbuka. Tetap di jalur taman dan sisakan ruang bagi pengunjung yang berolahraga.", "Bring water for the outdoor walk. Stay on park paths and leave space for people exercising."],
  },
  venue: {
    label: ["Gedung pertunjukan atau arena", "Performance venue or arena"],
    note: ["Simpan tiket dan nama gedung atau nomor gerbang sebelum berangkat. Datang lebih awal bila ada pemeriksaan tiket atau antrean acara.", "Have the ticket and venue name or gate number ready before leaving. Arrive early for admission checks or event queues."],
  },
  landmark: {
    label: ["Landmark atau kawasan bersejarah", "Landmark or historic area"],
    note: ["Gunakan trotoar dan penyeberangan resmi. Saat berhenti untuk mengamati bangunan atau memotret, beri ruang bagi lalu lintas setempat.", "Use pavements and designated crossings. When stopping to see a building or take a photograph, leave space for local traffic."],
  },
} as const satisfies Record<string, { label: Translation; note: Translation }>;

const museumIds = new Set([
  "museum-nasional", "galeri-nasional", "joang-45", "sumpah-pemuda", "perumusan-proklamasi",
  "prasasti", "tekstil", "maritim", "fatahillah", "wayang", "keramik",
  "bank-indonesia", "bank-mandiri", "museum-satria-mandala",
]);
const parkIds = new Set(["lapangan-banteng", "taman-menteng", "taman-suropati", "taman-situ-lembang", "taman-literasi"]);
const worshipIds = new Set(["istiqlal", "katedral", "dharma-bhakti", "gereja-sion"]);
const venueIds = new Set(["gedung-kesenian", "tim", "gbk", "m-bloc"]);

export function nearbyPlanning(id: string, index: number, lang: "id" | "en") {
  const l = lang === "id" ? 0 : 1;
  const area = areas[index < 8 ? 0 : index < 17 ? 1 : index < 27 ? 2 : 3];
  const style = styles[museumIds.has(id) ? "museum"
    : parkIds.has(id) ? "park" : worshipIds.has(id) ? "worship"
    : venueIds.has(id) ? "venue" : "landmark"];
  return { area: area[l], lodging: area[l + 2], category: style.label[l], note: style.note[l] };
}

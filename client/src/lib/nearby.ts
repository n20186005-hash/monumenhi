import { nearbyPlanning } from "./nearby-planning";
import { nearbyVisits } from "./nearby-visits";
import editorial from "./nearby-editorial.json";
import photoSources from "./nearby-photo-sources.json";
import type { Lang } from "./site-content";
import type { TopicContent, TopicDef } from "./topics";
import rows from "./nearby.json";

export const nearbyEditorial: Record<string, { history: string[]; walk: string[]; photo: string[]; highlight: string[] }> = editorial;

export interface PlaceDetails {
  directions?: string;
  address: string;
  map: string;
  transit: string;
  source?: string;
  photo?: string;
  photoSource?: string;
  operator?: string;
  rating?: boolean;
}

export const monumentMap = "https://maps.app.goo.gl/woG2tFVduxw75efG8";

function mapSearch(name: string, address: string) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name + ", " + address + ", Jakarta");
}

export function transitLabel(transit: string, lang: Lang) {
  if (lang === "id") return transit;
  return transit
    .replace(/^Stasiun (.+)$/, "$1 Station")
    .replace(/^MRT (.+)$/, "$1 MRT Station")
    .replace(/^Transjakarta (.+)$/, "$1 TransJakarta stop");
}

const details = new Map<string, PlaceDetails>();
const malls = [
  ["grand-indonesia", "Grand Indonesia", "Jalan M.H. Thamrin No. 1", "PT Grand Indonesia", "https://www.grand-indonesia.com/"],
  ["plaza-indonesia", "Plaza Indonesia", "Jalan M.H. Thamrin Kav. 28–30", "PT Plaza Indonesia Realty Tbk", "https://www.plazaindonesia.com/"],
  ["sarinah", "Sarinah", "Jalan M.H. Thamrin No. 11", "PT Sarinah", "https://sarinah.co.id/"],
];
for (const [id, name, address, operator, source] of malls) {
  details.set(id, { address, map: mapSearch(name, address), transit: "MRT Bundaran HI", operator, source });
}

export const nearbyTopics: TopicDef[] = rows.map(([id, name, english, , address, transit, visitId, visitEn, source, photo], index) => {
  const guide = nearbyEditorial[id];
  const destination = name + ", " + address + ", Jakarta";
  const directions = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(destination);
  details.set(id, {
    address, transit, map: mapSearch(name, address), directions, source, photo,
    photoSource: photo ? (photoSources as Record<string, string>)[id] ?? "https://en.wikipedia.org/wiki/" + encodeURIComponent(rows[index][3].replaceAll(" ", "_")) : undefined,
    operator: ({
      "galeri-nasional": "Galeri Nasional Indonesia · Kementerian Kebudayaan",
      "bank-indonesia": "Bank Indonesia",
      "bank-mandiri": "Bank Mandiri",
      "gbk": "Pusat Pengelolaan Komplek Gelora Bung Karno",
    } as Record<string, string>)[id],
  });

  const corridors = [
    [0, 8], [8, 17], [17, 27], [27, rows.length],
  ];
  const [start, end] = corridors.find(([first, last]) => index >= first && index < last)!;
  const related = rows.slice(start, end)
    .filter(other => other[0] !== id)
    .sort((first, second) => Number(second[5] === transit) - Number(first[5] === transit) ||
      Math.abs(rows.indexOf(first) - index) - Math.abs(rows.indexOf(second) - index))
    .slice(0, 3);

  function content(lang: Lang): TopicContent {
    const local = lang === "id";
    const museum = name.startsWith("Museum") || id === "galeri-nasional";
    const worship = ["istiqlal", "katedral", "dharma-bhakti", "gereja-sion"].includes(id);
    const access = museum
      ? local ? "Datang dengan waktu yang cukup sebelum penutupan loket. Cek apakah pameran, tur berpemandu, dan lokakarya memiliki tiket terpisah." : "Allow time before the ticket desk closes. Check whether exhibitions, guided tours and workshops require separate tickets."
      : worship
        ? local ? "Pilih waktu di luar ibadah dan ikuti ketentuan berpakaian serta petunjuk petugas mengenai area yang bisa dikunjungi." : "Plan around worship times and follow dress requirements and staff directions for visitor areas."
        : local ? "Periksa agenda setempat sebelum berangkat karena acara dapat mengubah akses. Gunakan jalur publik untuk menuju titik kunjungan." : "Check the local schedule before leaving, as events can change access. Use public paths to reach the site.";
    const planning = nearbyPlanning(id, index, lang);
    const facts = nearbyVisits[id];
    const l = local ? 0 : 1;
    const visitFaqs = [
      { q: local ? "Apa yang perlu disiapkan sebelum berkunjung?" : "What should I prepare before visiting?", a: planning.note },
      { q: local ? "Di kawasan mana sebaiknya menginap?" : "Where should I stay for this visit?", a: planning.lodging },
      ...(facts?.entrance ? [{ q: local ? "Pintu masuk mana yang digunakan?" : "Which entrance should I use?", a: facts.entrance[l] }] : []),
      ...(facts?.hours ? [{ q: local ? "Kapan tempat ini buka?" : "When is the site open?", a: facts.hours[l] }] : []),
      ...(facts?.tickets ? [{ q: local ? "Berapa biaya masuk?" : "How much is admission?", a: facts.tickets[l] }] : []),
    ];
    return {
      eyebrow: local ? "Panduan wisata Jakarta" : "Jakarta visitor guide",
      title: local ? name : english,
      lead: local ? visitId : visitEn,
      updated: "",
      sections: local ? [
        { heading: "Rute jalan kaki dan transportasi", body: [guide.walk[0], `Patokan angkutan umum: ${transit}. Gunakan tautan arah perjalanan untuk menyesuaikan rute dari titik berangkat Anda.`] },
        { heading: "Saran berkunjung", body: [access, `Jika masih ada waktu, lanjutkan ke ${related[0][1]}.`] },
        { heading: "Sudut foto", body: [guide.photo[0]] },
      ] : [
        { heading: "Walking route and transport", body: [guide.walk[1], `Public transport reference: ${transitLabel(transit, lang)}. Use the directions link to plan from your own starting point.`] },
        { heading: "Visit tips", body: [access, `If you have time, continue to ${related[0][2]}.`] },
        { heading: "Photo spot", body: [guide.photo[1]] },
      ],
      faqs: [...(local ? [
        { q: `Di mana ${name}?`, a: `Tuju ${address}, Jakarta. Tautan Google Maps membuka pencarian untuk lokasi ini.` },
        { q: "Apa yang bisa dilihat saat berkunjung?", a: visitId },
        { q: "Bagaimana rute jalan kaki menuju lokasi?", a: guide.walk[0] },
        { q: "Di mana sudut yang baik untuk mengambil foto?", a: guide.photo[0] },
        { q: "Ke mana setelah kunjungan?", a: `Pertimbangkan ${related[0][1]}. Buka panduan terkait untuk melihat akses dan rutenya.` },
      ] : [
        { q: `Where is ${english}?`, a: `Head to ${address}, Jakarta. The Google Maps link opens a search for this location.` },
        { q: "What can I see on a visit?", a: visitEn },
        { q: "How do I approach the site on foot?", a: guide.walk[1] },
        { q: "Where is a good place to take a photo?", a: guide.photo[1] },
        { q: "Where can I go after this visit?", a: `Consider ${related[0][2]}. Open the related guide for access and directions.` },
      ]), ...visitFaqs],
      related: [...related.map(other => other[0]), "panduan"],
    };
  }
  return { id, slug: { id: "sekitar/" + id, en: "nearby/" + id }, group: "nearby", content: { id: content("id"), en: content("en") } };
});

const monumentTopics = new Set(["foto", "sejarah", "apa-itu-bundaran-hi", "panduan", "pejalan-kaki"]);
export function placeDetails(id: string): PlaceDetails | undefined {
  return details.get(id) ?? (monumentTopics.has(id) ? {
    address: "Bundaran Hotel Indonesia, Jalan M.H. Thamrin, Jakarta Pusat",
    transit: "MRT Bundaran HI · Transjakarta Bundaran HI",
    map: monumentMap,
    rating: true,
  } : undefined);
}

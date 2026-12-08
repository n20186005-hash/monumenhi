import photoSources from "./nearby-photo-sources.json";
import type { Lang } from "./site-content";
import type { TopicContent, TopicDef } from "./topics";
import rows from "./nearby.json";

export interface PlaceDetails {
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
  const routeStartsAtBundaran = transit === "MRT Bundaran HI";
  details.set(id, {
    address, transit, map: mapSearch(name, address), source, photo,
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
    return {
      eyebrow: local ? "Panduan wisata Jakarta" : "Jakarta visitor guide",
      title: local ? name : english,
      lead: local ? visitId : visitEn,
      updated: "",
      sections: local ? [
        { heading: "Rute kunjungan", body: [routeStartsAtBundaran
          ? `Mulai dari kawasan Bundaran HI dan gunakan jalur pedestrian menuju ${address}. Pilih pintu masuk sesuai pin tujuan.`
          : `Jadikan ${transit} sebagai titik acuan perjalanan. Lanjutkan menuju ${address} dengan mengikuti rute pejalan kaki atau sambungan angkutan dari peta.`] },
        { heading: "Jam kunjungan dan akses", body: [access] },
        { heading: "Mengatur kunjungan", body: [`Untuk pemberhentian berikutnya, pertimbangkan ${related[0][1]} dalam perjalanan yang sama. Cek jam kunjungan dan ketentuan tiket pada tautan lokasi sebelum berangkat.`] },
      ] : [
        { heading: "Visit route", body: [routeStartsAtBundaran
          ? `Start around Bundaran HI and follow pedestrian routes towards ${address}. Use the destination pin to choose the entrance.`
          : `Use ${transit} as a journey reference. Continue to ${address} using the walking route or onward transit shown on the map.`] },
        { heading: "Visitor hours and access", body: [access] },
        { heading: "Planning the visit", body: [`For your next stop, consider pairing ${english} with ${related[0][2]} on the same trip. Use the location link to check visitor hours and ticket requirements before leaving.`] },
      ],
      faqs: local ? [
        { q: `Di mana ${name}?`, a: `Cari ${name} di sekitar ${address}, Jakarta. Buka tautan peta untuk melihat pin tujuan.` },
        { q: "Apa yang bisa dilihat saat berkunjung?", a: visitId },
        { q: "Apa patokan angkutan umum terdekat untuk merencanakan perjalanan?", a: `Gunakan ${transit} sebagai acuan dan periksa rute lanjutan pada peta.` },
      ] : [
        { q: `Where is ${english}?`, a: `Find it around ${address}, Jakarta. Open the map link for the destination pin.` },
        { q: "What can I see on a visit?", a: visitEn },
        { q: "What public transport stop can I use to plan the journey?", a: `Use ${transit} as a reference and check onward directions on the map.` },
      ],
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

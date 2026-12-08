import type { ReactNode } from "react";
import { transitLabel, type PlaceDetails } from "@/lib/nearby";
import type { ReviewSnapshot, Visit } from "@/lib/nearby-visits";
import type { TopicContent } from "@/lib/topics";
import { nearbyPlanning } from "@/lib/nearby-planning";

interface Props {
  lang: "id" | "en";
  topicId: string;
  index: number;
  topic: TopicContent;
  place: PlaceDetails;
  guide: { history: string[]; walk: string[]; photo: string[]; highlight: string[] };
  visit?: Visit;
  operator?: string;
  managementSource?: string;
  review?: ReviewSnapshot;
}

function GuideSection({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return <section className="topic-faq" id={id}>
    <h2 className="side-title">{title}</h2>
    {children}
  </section>;
}

export default function NearbyGuide({ lang, topicId, index, topic, place, guide, visit, operator, managementSource, review }: Props) {
  const local = lang === "id";
  const l = local ? 0 : 1;
  const transit = transitLabel(place.transit, lang);
  const plan = nearbyPlanning(topicId, index, lang);
  const facts = [
    [local ? "Nama" : "Name", topic.title],
    [local ? "Jenis tempat" : "Type", plan.category],
    [local ? "Kawasan untuk merencanakan perjalanan" : "Area for trip planning", plan.area],
    [local ? "Alamat atau lokasi" : "Address or location", place.address],
    [local ? "Pintu masuk" : "Entrance", visit?.entrance?.[l]],
    [local ? "Angkutan umum" : "Public transport", transit],
    [local ? "Pengelola" : "Operator", operator],
  ];
  const venueSource = visit?.source ?? place.source ?? place.map;
  const [route, tips] = topic.sections;
  const routeSteps = guide.walk[l].split(/(?<!No\.)(?<!H\.O\.S\.)(?<=\.)\s+(?=[A-Z])/);
  const hours = visit?.hours?.[l];
  const admission = visit?.tickets?.[l];

  return <>
    <GuideSection title={local ? "Mulai menjelajah" : "Start exploring"}>
      <p>{topic.lead}</p>
      {place.photo && <figure>
        <img src={place.photo} alt={topic.title} loading="lazy" decoding="async" />
        <figcaption><a href={place.photoSource}>{local ? "Sumber foto" : "Photo source"}</a></figcaption>
      </figure>}
    </GuideSection>
    <GuideSection title={local ? "Saran berkunjung" : "Visit tips"}>
      {tips.body.map(tip => <p key={tip}>{tip}</p>)}
    </GuideSection>
    <GuideSection title={local ? "Hal yang patut diperhatikan" : "What to look for"}>
      <p>{guide.highlight[l]}</p>
    </GuideSection>
    <GuideSection id="about-place" title={(local ? "Tentang " : "About ") + topic.title}>
      {operator && <p>{local ? `Pengelola ${topic.title} adalah ${operator}.` : `${operator} manages ${topic.title}.`}</p>}
      <p>{local ? `${topic.title} berada di sekitar ${place.address}, Jakarta.` : `${topic.title} is around ${place.address}, Jakarta.`}</p>
      {managementSource && operator && <a href={managementSource}>{local ? "Rujukan pengelola" : "Management source"}</a>}
    </GuideSection>
    <GuideSection title={local ? "Informasi dasar" : "At a glance"}>
      <table className="guide-facts"><tbody>
        {facts.map(([label, value]) => value && <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}
      </tbody></table>
      {visit?.entranceSource && <a href={visit.entranceSource}>{local ? "Rujukan alamat masuk" : "Entrance address source"}</a>}
    </GuideSection>
    <GuideSection id="jam-kunjungan" title={local ? "Jam kunjungan" : "Opening hours"}>
      {hours && <p>{hours}</p>}
      <a href={visit?.hoursSource ?? venueSource}>{local ? "Lihat informasi kunjungan" : "View visit information"}</a>
    </GuideSection>
    <GuideSection title={local ? "Tiket dan biaya" : "Admission and fees"}>
      {admission && <p>{admission}</p>}
      <a href={venueSource}>{local ? "Informasi tiket dan akses" : "Ticket and access information"}</a>
    </GuideSection>
    <GuideSection title={local ? "Cara menuju lokasi" : "Getting there"}>
      <p>{route.body[1]}</p>
      {visit?.entrance && <p>{visit.entrance[l]}</p>}
    </GuideSection>
    <GuideSection title={local ? "Sejarah, arsitektur, dan pengalaman" : "History, architecture and experience"}>
      <p>{guide.history[l]}</p>
    </GuideSection>
    <GuideSection title={local ? "Rute kunjungan" : "Suggested visit route"}>
      <ol className="topic-bullets guide-steps">
        <li>{local ? `Mulai dari ${transit}.` : `Start from ${transit}.`}</li>
        {routeSteps.map(step => <li key={step}>{step}</li>)}
      </ol>
    </GuideSection>
    <GuideSection title={local ? "Yang perlu disiapkan" : "Before you go"}>
      <p>{plan.note}</p>
    </GuideSection>
    <GuideSection title={local ? "Sudut foto" : "Photo spot"}>
      <p>{guide.photo[l]}</p>
    </GuideSection>
    <GuideSection title={local ? "Pilihan kawasan menginap" : "Where to stay"}>
      <p>{plan.lodging}</p>
    </GuideSection>
    <GuideSection id="ulasan-pengunjung" title={local ? "Ulasan pengunjung" : "Visitor reviews"}>
      {review && <p><a href={review.source}>Google Travel · {review.stars.toLocaleString(local ? "id-ID" : "en-US")}/5 · {review.count.toLocaleString(local ? "id-ID" : "en-US")} {local ? "ulasan (8 Desember 2026)" : "reviews (8 December 2026)"}</a></p>}
      <a href={place.map}>{local ? "Baca ulasan di Google Maps" : "Read Google Maps reviews"}</a>
    </GuideSection>
    <GuideSection title={local ? "Alamat dan petunjuk arah" : "Address and directions"}>
      <p>{place.address}, Jakarta</p>
      <p><a href={place.map}>{local ? "Lihat lokasi di Google Maps" : "Find this place on Google Maps"}</a></p>
      {place.directions && <a href={place.directions}>{local ? "Buka navigasi" : "Open directions"}</a>}
    </GuideSection>
  </>;
}

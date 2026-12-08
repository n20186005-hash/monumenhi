import NearbyGuide from "@/components/NearbyGuide";
import { nearbyManagement } from "@/lib/nearby-management";
import { nearbyReviewSnapshots, nearbyVisits } from "@/lib/nearby-visits";
/**
 * TopicPage: data-driven long-tail page for Monumen Selamat Datang / Bundaran HI.
 * Renders breadcrumb, H1, sections, FAQ + FAQPage JSON-LD, and internal related links.
 */
import SiteShell, { useLanguage } from "@/components/SiteShell";
import { getTopic, topicSlug, type TopicContent } from "@/lib/topics";
import { nearbyEditorial, nearbyTopics, placeDetails } from "@/lib/nearby";
import { languagePath } from "@/const";

export default function TopicPage({ topicId, group }: { topicId: string; group?: string }) {
  const { lang, t } = useLanguage();
  const topic = getTopic(lang, topicId);
  if (!topic) return null;
  const place = placeDetails(topicId);
  const local = lang === "id";
  const visit = nearbyVisits[topicId];
  const guide = nearbyEditorial[topicId];
  const management = nearbyManagement[topicId];
  const operator = management?.operator ?? visit?.operator ?? place?.operator;
  const managementSource = management?.source ?? visit?.source ?? place?.source;
  const review = nearbyReviewSnapshots[topicId];
  const locale = local ? "id-ID" : "en-US";
  const fields = [
    [local ? "Pintu masuk" : "Entrance", visit?.entrance],
    [local ? "Jam kunjungan" : "Visitor hours", visit?.hours],
    [local ? "Harga tiket" : "Admission", visit?.tickets],
  ] as const;
  const nearbyIndex = nearbyTopics.findIndex(({ id }) => id === topicId);
  const isNearby = nearbyIndex >= 0;
  const home = languagePath(lang);
  const relatedLinks = topic.related
    .map((id) => ({ id, slug: topicSlug(lang, id), title: getTopic(lang, id)?.title }))
    .filter((r) => r.slug && r.title) as { id: string; slug: string; title: string }[];

  return (
    <SiteShell page={topicSlug(lang, topicId) || ""}>
      <main className="topic-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(topicSchema(lang, topicId, topic, home)) }} />
        <div className="topic-inner">
          <nav className="topic-breadcrumb" aria-label={lang === "id" ? "Lokasi halaman" : "Breadcrumb"}>
            <a href={home}>{lang === "id" ? "Beranda" : "Home"}</a>
            <span aria-hidden="true">/</span>
            <span>{topic.title}</span>
          </nav>
          <header className="topic-head">
            <p className="section-number">{topic.eyebrow}</p>
            <h1>{topic.title}</h1>
            <p className="topic-lead">{guide ? guide.highlight[local ? 0 : 1] : topic.lead}</p>
            {guide && place && <p className="topic-updated">
              <a href="#ulasan-pengunjung">{review
                ? `${review.stars.toLocaleString(locale)}/5 · ${review.count.toLocaleString(locale)} ${local ? "ulasan" : "reviews"}`
                : local ? "Ulasan pengunjung" : "Visitor reviews"}</a>
              {" · "}
              <a href="#jam-kunjungan">{visit?.hours?.[local ? 0 : 1] ?? (local ? "Jam kunjungan" : "Opening hours")}</a>
            </p>}
            {topic.updated && <p className="topic-updated">{topic.updated}</p>}
            {place && <a href={place.map}>{local ? "Lihat " : "Find "}{topic.title}{local ? " di Google Maps" : " on Google Maps"}</a>}
            {place?.directions && <p><a href={place.directions}>{local ? "Petunjuk arah ke " : "Directions to "}{topic.title}</a></p>}
          </header>

          {guide && place ? (
            <NearbyGuide lang={lang} topicId={topicId} index={nearbyIndex} topic={topic} place={place}
              guide={guide} visit={visit} operator={operator} managementSource={managementSource} review={review} />
          ) : <>
          {place && (
            <section className="topic-faq">
              <h2 className="side-title">{local ? "Informasi kunjungan" : "Visitor information"}</h2>
              <dl>
                <dt>{local ? "Lokasi" : "Location"}</dt>
                <dd>{place.address}</dd>
                {!guide && operator && <><dt>{local ? "Pengelola" : "Operator"}</dt><dd>{operator}</dd></>}
                {fields.map(([label, values]) => values && <div key={label}><dt>{label}</dt><dd>{values[local ? 0 : 1]}</dd></div>)}
                <dt>{local ? "Akses angkutan umum" : "Public transport"}</dt>
                <dd>{place.transit}</dd>
                <dt>{local ? "Penilaian pengunjung" : "Visitor reviews"}</dt>
                <dd>{review ? (
                  <>
                    <a href={review.source}>Google Travel · {review.stars.toLocaleString(locale)}/5 · {review.count.toLocaleString(locale)} {local ? "ulasan (8 Desember 2026)" : "reviews (8 December 2026)"}</a>
                    {" · "}<a href={place.map}>{local ? "Lihat di Google Maps" : "View on Google Maps"}</a>
                  </>
                ) : <a href={place.map}>{place.rating
                  ? local ? "Google Maps · 4,7/5 dari 8.655 ulasan (19 Oktober 2026)" : "Google Maps · 4.7/5 from 8,655 reviews (19 October 2026)"
                  : local ? "Lihat penilaian dan ulasan di Google Maps" : "View ratings and reviews on Google Maps"}</a>}</dd>
              </dl>
              {visit && <a href={visit.source}>{local ? "Sumber informasi kunjungan" : "Visitor information source"}</a>}
            </section>
          )}
          {place?.photo && (
            <figure className="topic-faq">
              <img src={place.photo} alt={topic.title} loading="lazy" decoding="async" />
              <figcaption><a href={place.photoSource}>{local ? "Sumber foto" : "Photo source"}</a></figcaption>
            </figure>
          )}
          <div className="topic-body">
            {topic.sections.map((section, i) => (
              <section className="topic-section" key={i}>
                <p className="section-number">{String(i + 1).padStart(2, "0")}</p>
                <div>
                  <h2 className="side-title">{section.heading}</h2>
                  {section.body.map((p, j) => <p key={j}>{p}</p>)}
                  {section.bullets && (
                    <ul className="topic-bullets">
                      {section.bullets.map((b, k) => <li key={k}>{b}</li>)}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          </>}

          {topic.faqs.length > 0 && (
            <section className="topic-faq">
              <p className="section-number">{lang === "id" ? "Pertanyaan umum" : "Common questions"}</p>
              <div className="faq-list">
                {topic.faqs.map((f, i) => (
                  <details key={i}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {relatedLinks.length > 0 && (
            <section className="topic-related">
              <p className="section-number">{lang === "id" ? "Bacaan lanjutan" : "Related reading"}</p>
              <div className="related-grid">
                {relatedLinks.map((r) => (
                  <a key={r.id} href={languagePath(lang, r.slug)} className="related-card">
                    <h3>{r.title}</h3>
                  </a>
                ))}
              </div>
            </section>
          )}

          {!isNearby && (
            <section className="topic-related">
              <h2 className="side-title">{local ? "Wisata sekitar" : "Nearby attractions"}</h2>
              <div className="related-grid">
                {nearbyTopics.filter(({ id }) => ["taman-menteng", "monas", "perumusan-proklamasi"].includes(id)).map(destination => (
                  <a className="related-card" key={destination.id} href={languagePath(lang, destination.slug[lang])}>{destination.content[lang].title}</a>
                ))}
              </div>
            </section>
          )}
          {isNearby ? (
            <section className="topic-sources">
              <h2 className="section-number">{t.sourcesLabel}</h2>
              <ul className="source-links">
                {place?.source && <li><a href={place.source}>{topic.title}</a></li>}
                <li><a href="https://enjoy.jakarta.go.id/">{local ? "Pariwisata Jakarta" : "Jakarta Tourism"}</a></li>
              </ul>
            </section>
          ) : <section className="topic-sources">
            <h2 className="section-number">{t.sourcesLabel}</h2>
            <p className="topic-sources-copy">{lang === "id"
              ? "Halaman ini adalah panduan informasi independen, bukan situs resmi. Riwayat merujuk Galeri Nasional Indonesia; lokasi merujuk Pemerintah DKI Jakarta; informasi operator dan peta diverifikasi 19 Oktober 2026. Akses, jam, dan layanan harus dikonfirmasi kembali."
              : "This is an independent information guide, not an official site. History refers to the National Gallery of Indonesia; location context to Jakarta’s provincial government; operator and map information was checked on 19 October 2026. Access, hours, and services still require confirmation."}</p>
            <ul className="source-links">
              {t.sourceLinks.map(([label, href]) => (
                <li key={href}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>
              ))}
            </ul>
          </section>}
        </div>
      </main>
    </SiteShell>
  );
}

function topicSchema(lang: "id" | "en", topicId: string, topic: TopicContent, home: string) {
  const place = placeDetails(topicId);
  const isNearby = nearbyTopics.some(({ id }) => id === topicId);
  const url = "https://monumenhi.com" + languagePath(lang, topicSlug(lang, topicId) || "");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: topic.title,
        description: topic.lead,
        inLanguage: lang === "id" ? "id-ID" : "en-US",
        about: isNearby ? { "@id": url + "#attraction" } : undefined,
        isPartOf: { "@id": "https://monumenhi.com#website" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: lang === "id" ? "Beranda" : "Home", item: "https://monumenhi.com" + home },
          { "@type": "ListItem", position: 2, name: topic.title, item: url },
        ],
      },
      isNearby && place ? {
        "@type": "TouristAttraction",
        "@id": url + "#attraction",
        name: topic.title,
        address: place.address + ", Jakarta",
        hasMap: place.map,
        image: place.photo ? "https://monumenhi.com" + place.photo : undefined,
      } : undefined,
      topic.faqs.length
        ? {
            "@type": "FAQPage",
            mainEntity: topic.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }
        : undefined,
    ].filter(Boolean),
  };
}

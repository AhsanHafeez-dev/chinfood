import { RESTAURANT } from "@/content/site";
import { Reveal } from "./Reveal";

const { address, geo, hours, phone, phoneHref, yumCha } = RESTAURANT;

// OpenStreetMap embed (no API key). Fictional restaurant at a real landmark.
const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${(
  geo.lng - 0.006
).toFixed(4)}%2C${(geo.lat - 0.0028).toFixed(4)}%2C${(geo.lng + 0.006).toFixed(
  4,
)}%2C${(geo.lat + 0.0028).toFixed(4)}&layer=mapnik&marker=${geo.lat}%2C${geo.lng}`;

const fullAddress = `${address.street}, ${address.city}, ${address.region} ${address.postalCode}`;

export function Location() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="section relative border-t border-hairline"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <div className="mb-12 flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-[var(--gold)]">
            <span className="block h-px w-8 bg-[var(--gold)]" aria-hidden="true" />
            Location &amp; Hours
            <span className="cn tracking-[0.14em] text-[var(--fg-muted)]">到店</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* info */}
          <div className="lg:col-span-5">
            <Reveal>
              <h2 id="visit-heading" className="text-[clamp(2rem,5vw,3.5rem)]">
                Plan Your Visit.
                <span className="cn mt-2 block text-lg tracking-[0.12em] text-[var(--fg-muted)]">
                  莅临
                </span>
              </h2>
              <p className="mt-4 text-sm italic leading-relaxed text-[var(--fg-muted)]">
                Reservations recommended. Arrive a few minutes early; coats are
                held with care.
              </p>

              <address className="not-italic mt-8 space-y-2 border-t border-hairline pt-6">
                <p className="serif text-xl text-[var(--fg)]">{RESTAURANT.name}</p>
                <p className="cn text-[0.9rem] tracking-[0.12em] text-[var(--gold)]">
                  {RESTAURANT.nameZh} · {address.label.zh}
                </p>
                <p className="text-[var(--fg-muted)]">
                  {address.street}
                  <br />
                  {address.neighborhood}, {address.city}, {address.region} {address.postalCode}
                </p>
                <p className="pt-2">
                  <a href={phoneHref} className="link gold text-[var(--fg)]">
                    {phone}
                  </a>
                </p>
              </address>

              <a
                href={`https://www.openstreetmap.org/?mlat=${geo.lat}&mlon=${geo.lng}#map=18/${geo.lat}/${geo.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost mt-7 inline-flex"
              >
                Open in Maps · 导航
              </a>
            </Reveal>

            {/* hours */}
            <Reveal delay={120}>
              <div className="mt-10 border-t border-hairline pt-6">
                <h3 className="mb-4 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[var(--gold)]">
                  Hours · 营业时间
                </h3>
                <table className="w-full text-sm">
                  <caption className="sr-only">Restaurant hours</caption>
                  <tbody>
                    {hours.map((h) => (
                      <tr key={h.day} className="border-b border-hairline last:border-0">
                        <th scope="row" className="py-2.5 text-left font-normal text-[var(--fg)]">
                          {h.day}
                          <span className="cn ml-2 text-[0.78rem] text-[var(--fg-muted)]">{h.zh}</span>
                        </th>
                        <td className="py-2.5 text-right tabular-nums text-[var(--fg-muted)]">
                          {h.closed ? "Closed" : h.hours}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="cn mt-4 text-[0.82rem] tracking-[0.08em] text-[var(--gold)]">
                  {yumCha.zh}
                  <span className="ml-2 text-[var(--fg-muted)]">/ {yumCha.en}</span>
                </p>
              </div>
            </Reveal>
          </div>

          {/* embedded map */}
          <Reveal delay={140} className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full border border-hairline bg-[var(--surface)] lg:aspect-auto lg:h-full lg:min-h-[520px]">
              <iframe
                title={`Map to ${RESTAURANT.name}, ${fullAddress}`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full [filter:grayscale(1)_contrast(0.95)] dark:[filter:grayscale(1)_contrast(0.9)_invert(0.9)_hue-rotate(180deg)]"
                style={{ border: 0 }}
              />
              {/* map tint to match noir palette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-multiply"
                style={{ background: "linear-gradient(180deg, rgba(10,10,10,0.05), rgba(10,10,10,0.25))" }}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

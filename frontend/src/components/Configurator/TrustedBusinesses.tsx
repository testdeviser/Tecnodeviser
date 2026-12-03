import { Link } from "react-router-dom";
import jadeLogo from "../../assets/images/clients/jade.svg";
import sparkLogo from "../../assets/images/clients/spark.svg";
import gutowLogo from "../../assets/images/clients/gutow.svg";
import jupiterLogo from "../../assets/images/clients/jupiter.svg";
import museMotifLogo from "../../assets/images/clients/muse-motif.svg";
import nmcLogo from "../../assets/images/clients/nmc.svg";

// Section 02 — Trusted by Businesses (desktop).
// Approved client logos, presented as Techno Deviser clients
// (not as configurator customers). Logos with a published case study link to it.

type Client = {
  name: string;
  logo: string;
  caseStudy?: string;
  /** Light logos (made for dark backgrounds) are shown as a dark silhouette. */
  light?: boolean;
};

const clients: Client[] = [
  { name: "Jade", logo: jadeLogo },
  { name: "Spark", logo: sparkLogo, caseStudy: "SPARK", light: true },
  { name: "Gutow Company", logo: gutowLogo },
  { name: "Jupiter Consultants", logo: jupiterLogo, caseStudy: "Jupite-Consultants" },
  { name: "Muse & Motif", logo: museMotifLogo },
  { name: "Nano Medic Care", logo: nmcLogo },
];

// Repeat the list so one group is always wider than the screen and the loop never shows a gap.
const track = [...clients, ...clients];

function ClientLogo({ client, hidden }: { client: Client; hidden: boolean }) {
  const image = (
    <img
      src={client.logo}
      alt={hidden ? "" : client.name}
      draggable={false}
      className={`h-[50px] w-auto max-w-[200px] object-contain transition-all duration-300 ${
        client.light
          ? "opacity-45 [filter:brightness(0)] group-hover:opacity-90"
          : "opacity-55 grayscale group-hover:opacity-100 group-hover:grayscale-0"
      }`}
    />
  );
  return client.caseStudy ? (
    <Link
      to={`/case-studies/${client.caseStudy}`}
      tabIndex={hidden ? -1 : undefined}
      aria-label={hidden ? undefined : `${client.name} case study`}
      className="group flex items-center"
    >
      {image}
    </Link>
  ) : (
    <div className="group flex items-center">{image}</div>
  );
}

function ClientGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="m-0 flex shrink-0 list-none items-center gap-[96px] p-0 pr-[96px]"
    >
      {track.map((client, index) => (
        <li key={`${client.name}-${index}`} className="flex h-[64px] shrink-0 items-center">
          <ClientLogo client={client} hidden={hidden || index >= clients.length} />
        </li>
      ))}
    </ul>
  );
}

export default function TrustedBusinesses() {
  return (
    <section
      aria-labelledby="trusted-title"
      className="relative border-y border-[#0B1220]/[0.06] bg-white font-['Golos_Text']"
    >
      {/* Centered heading */}
      <div className="mx-auto w-full max-w-[1680px] px-[16px] xs:px-[20px] sm:px-[32px] lg:px-[48px] xxl:px-[70px] pt-[48px] text-center">
        <p className="m-0 inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#D9631E]">
          <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
          Our Clients
          <span aria-hidden="true" className="h-[2px] w-[22px] rounded-full bg-[#D9631E]" />
        </p>
        <h2
          id="trusted-title"
          className="m-0 mt-[12px] text-[32px] font-bold leading-[1.2] tracking-[-0.025em] text-[#0B1220]"
        >
          Trusted by Businesses That Think Beyond Ordinary
        </h2>
        <p className="mx-auto mb-0 mt-[10px] font-['Golos_Text'] text-[16px] leading-[1.5] text-[#3A4253]">
          Brands we have partnered with across web, ecommerce and digital projects.
        </p>
      </div>

      {/* Full-width marquee: two identical groups slide left; edges fade out. Pauses on hover. */}
      <div
        className="group/marquee relative mt-[32px] w-full overflow-hidden border-t border-[#0B1220]/[0.06] py-[28px]"
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
        }}
      >
        <div className="flex w-max animate-[logoMarqueeLeft_60s_linear_infinite] group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none">
          <ClientGroup />
          <ClientGroup hidden />
        </div>
      </div>
    </section>
  );
}

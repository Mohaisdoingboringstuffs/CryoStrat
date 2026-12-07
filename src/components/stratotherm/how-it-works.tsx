import { PRODUCT } from "@/lib/brand";

/**
 * Simple, honest cross-section of the concept. This is a schematic, not a
 * to-scale engineering drawing, and the optical values shown elsewhere are
 * literature targets rather than measured results.
 */
export default function HowItWorks() {
  return (
    <figure className="border border-[var(--line)] bg-white">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--line)] px-5 py-4">
        <div>
          <p className="text-[13px] font-semibold text-[var(--ink)]">
            How passive radiative cooling works
          </p>
          <p className="mt-1 text-[11px] text-[var(--muted-ink)]">
            A schematic cross-section of an electronics enclosure. Not to scale.
          </p>
        </div>
        <span className="mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted-ink)]">
          Figure 01
        </span>
      </div>

      <div
        className="diagram-scroll bg-[var(--paper)] p-3 sm:p-5"
        role="region"
        aria-label="Schematic of passive radiative cooling"
        tabIndex={0}
      >
        <svg
          viewBox="0 0 820 430"
          role="img"
          aria-labelledby="how-it-works-title how-it-works-desc"
          className="h-auto w-full"
        >
          <title id="how-it-works-title">
            Passive radiative cooling on an electronics enclosure
          </title>
          <desc id="how-it-works-desc">
            Sunlight hits the treated top surface and is mostly reflected. Heat from the
            electronics passes through the aluminum wall and the porous alumina layer and leaves as
            infrared radiation through the atmospheric window. There is no fan, pump or compressor.
          </desc>

          <defs>
            <marker
              id="arrow-warm"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#c98a00" />
            </marker>
            <marker
              id="arrow-sun"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#b7791f" />
            </marker>
            <marker
              id="arrow-cool"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#2f6f5a" />
            </marker>
          </defs>

          {/* sky */}
          <rect x="0" y="0" width="820" height="210" fill="#eef4f0" />
          <line x1="0" y1="210" x2="820" y2="210" stroke="#d8ded9" />
          <text x="28" y="30" fill="#63716a" fontSize="10" fontWeight="600" letterSpacing="2">
            SKY
          </text>

          {/* sun */}
          <circle cx="88" cy="82" r="27" fill="#F2A900" />
          <g stroke="#c98a00" strokeWidth="2" strokeLinecap="round">
            <line x1="88" y1="38" x2="88" y2="26" />
            <line x1="88" y1="126" x2="88" y2="138" />
            <line x1="44" y1="82" x2="32" y2="82" />
            <line x1="132" y1="82" x2="144" y2="82" />
            <line x1="57" y1="51" x2="49" y2="43" />
            <line x1="119" y1="113" x2="127" y2="121" />
          </g>
          <text x="60" y="154" fill="#63716a" fontSize="10">
            sunlight
          </text>

          {/* reflected sunlight */}
          <g>
            <line
              x1="196"
              y1="190"
              x2="120"
              y2="120"
              stroke="#b7791f"
              strokeWidth="3"
              markerEnd="url(#arrow-sun)"
            />
            <line
              x1="238"
              y1="190"
              x2="210"
              y2="118"
              stroke="#b7791f"
              strokeWidth="3"
              markerEnd="url(#arrow-sun)"
            />
            <text x="150" y="206" fill="#7a5410" fontSize="11" fontWeight="600">
              mostly reflected
            </text>
          </g>

          {/* enclosure */}
          <g>
            <rect
              x="250"
              y="214"
              width="330"
              height="158"
              fill="#f6f8f6"
              stroke="#0f3d2e"
              strokeWidth="2"
            />
            {/* AAO layer */}
            <rect x="250" y="214" width="330" height="13" fill="#F2A900" />
            <text x="590" y="224" fill="#7a5410" fontSize="11" fontWeight="700">
              AAO layer
            </text>
            <line x1="584" y1="220" x2="556" y2="220" stroke="#7a5410" strokeWidth="1.5" />
            <line x1="556" y1="220" x2="534" y2="234" stroke="#7a5410" strokeWidth="1.5" />

            {/* electronics */}
            <rect x="302" y="268" width="226" height="76" fill="#0f3d2e" />
            <text x="415" y="300" fill="#f6f8f6" fontSize="12" fontWeight="600" textAnchor="middle">
              electronics
            </text>
            <text x="415" y="318" fill="#a9c0b2" fontSize="10" textAnchor="middle">
              heat source
            </text>

            {/* internal heat arrows */}
            <g stroke="#c98a00" strokeWidth="2.5" markerEnd="url(#arrow-warm)">
              <line x1="415" y1="268" x2="415" y2="238" />
              <line x1="350" y1="268" x2="350" y2="238" />
              <line x1="480" y1="268" x2="480" y2="238" />
            </g>

            <text x="250" y="398" fill="#17211d" fontSize="11" fontWeight="600">
              aluminum enclosure
            </text>
            <text x="250" y="413" fill="#63716a" fontSize="10">
              the coating is designed to be grown from the metal, not glued on
            </text>
          </g>

          {/* IR emission through the window */}
          <g>
            <rect
              x="250"
              y="126"
              width="330"
              height="38"
              fill="#e4eee8"
              stroke="#2f6f5a"
              strokeDasharray="5 4"
            />
            <text x="415" y="150" fill="#0f3d2e" fontSize="11" fontWeight="700" textAnchor="middle">
              8–13 µm atmospheric window
            </text>

            <g stroke="#c98a00" strokeWidth="3" markerEnd="url(#arrow-warm)">
              <line x1="300" y1="226" x2="300" y2="172" />
              <line x1="360" y1="226" x2="360" y2="172" />
              <line x1="420" y1="226" x2="420" y2="172" />
              <line x1="480" y1="226" x2="480" y2="172" />
              <line x1="540" y1="226" x2="540" y2="172" />
            </g>

            <g stroke="#c98a00" strokeWidth="3" markerEnd="url(#arrow-warm)">
              <line x1="300" y1="126" x2="300" y2="74" />
              <line x1="360" y1="126" x2="360" y2="74" />
              <line x1="420" y1="126" x2="420" y2="74" />
              <line x1="480" y1="126" x2="480" y2="74" />
              <line x1="540" y1="126" x2="540" y2="74" />
            </g>

            <text x="566" y="52" fill="#7a5410" fontSize="11" fontWeight="700">
              heat radiated to the sky
            </text>
          </g>

          {/* no-power callout */}
          <g>
            <rect x="620" y="250" width="170" height="92" fill="#ffffff" stroke="#d8ded9" />
            <text x="638" y="274" fill="#0f3d2e" fontSize="11" fontWeight="700">
              {PRODUCT}
            </text>
            <text x="638" y="292" fill="#63716a" fontSize="10">
              no fan
            </text>
            <text x="638" y="307" fill="#63716a" fontSize="10">
              no pump
            </text>
            <text x="638" y="322" fill="#63716a" fontSize="10">
              no operating power
            </text>
          </g>
        </svg>
        <p className="diagram-hint">Scroll sideways to pan the diagram.</p>
      </div>

      <figcaption className="border-t border-[var(--line)] px-5 py-4 text-[11px] leading-relaxed text-[var(--muted-ink)]">
        The surface is designed to absorb little sunlight and emit strongly in the infrared
        window. Because the atmosphere above is relatively transparent at those wavelengths, heat
        can leave the enclosure as radiation. Some heat also leaves by convection, and the
        simulator shows both paths. The schematic is illustrative; optical values quoted on this
        site are literature targets until the team publishes measured coupon data.
      </figcaption>
    </figure>
  );
}

import { PRODUCT } from "@/lib/brand";

/**
 * Simple, honest cross-section of the concept. This is a schematic, not a
 * to-scale engineering drawing, and the optical values shown elsewhere are
 * literature targets rather than measured results.
 */
export default function HowItWorks() {
  return (
    <figure className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
      <div className="border-b border-zinc-100 px-4 py-3">
        <p className="text-sm font-medium text-zinc-800">
          How passive radiative cooling works
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          A schematic cross-section of an electronics enclosure. Not to scale.
        </p>
      </div>

      <div className="bg-zinc-50/40 p-3 sm:p-5">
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
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#ea580c" />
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
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#f59e0b" />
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
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#0ea5e9" />
            </marker>
            <linearGradient id="sky-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#fafafa" />
            </linearGradient>
          </defs>

          {/* sky */}
          <rect x="0" y="0" width="820" height="210" fill="url(#sky-fade)" />
          <text x="28" y="30" fill="#71717a" fontSize="11" fontWeight="600" letterSpacing="1.5">
            SKY
          </text>

          {/* sun */}
          <circle cx="88" cy="82" r="27" fill="#fbbf24" opacity="0.95" />
          <g stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" opacity="0.65">
            <line x1="88" y1="38" x2="88" y2="26" />
            <line x1="88" y1="126" x2="88" y2="138" />
            <line x1="44" y1="82" x2="32" y2="82" />
            <line x1="132" y1="82" x2="144" y2="82" />
            <line x1="57" y1="51" x2="49" y2="43" />
            <line x1="119" y1="113" x2="127" y2="121" />
          </g>
          <text x="60" y="154" fill="#71717a" fontSize="10">
            sunlight
          </text>

          {/* reflected sunlight */}
          <g>
            <line
              x1="196"
              y1="190"
              x2="120"
              y2="120"
              stroke="#f59e0b"
              strokeWidth="3"
              markerEnd="url(#arrow-sun)"
            />
            <line
              x1="238"
              y1="190"
              x2="210"
              y2="118"
              stroke="#f59e0b"
              strokeWidth="3"
              markerEnd="url(#arrow-sun)"
            />
            <text x="150" y="206" fill="#a16207" fontSize="11" fontWeight="600">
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
              rx="10"
              fill="#e4e4e7"
              stroke="#3f3f46"
              strokeWidth="2.5"
            />
            {/* AAO layer */}
            <rect x="250" y="214" width="330" height="13" fill="#ea580c" opacity="0.9" />
            <text x="590" y="224" fill="#9a3412" fontSize="11" fontWeight="700">
              AAO layer
            </text>
            <line x1="584" y1="220" x2="556" y2="220" stroke="#9a3412" strokeWidth="1.5" />
            <line x1="556" y1="220" x2="534" y2="234" stroke="#9a3412" strokeWidth="1.5" />

            {/* electronics */}
            <rect x="302" y="268" width="226" height="76" rx="6" fill="#3f3f46" />
            <text x="415" y="300" fill="#fafafa" fontSize="12" fontWeight="600" textAnchor="middle">
              electronics
            </text>
            <text x="415" y="318" fill="#a1a1aa" fontSize="10" textAnchor="middle">
              heat source
            </text>

            {/* internal heat arrows */}
            <g stroke="#ea580c" strokeWidth="2.5" markerEnd="url(#arrow-warm)">
              <line x1="415" y1="268" x2="415" y2="238" />
              <line x1="350" y1="268" x2="350" y2="238" />
              <line x1="480" y1="268" x2="480" y2="238" />
            </g>

            <text x="250" y="398" fill="#52525b" fontSize="11" fontWeight="600">
              aluminum enclosure
            </text>
            <text x="250" y="413" fill="#a1a1aa" fontSize="10">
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
              rx="6"
              fill="#e0f2fe"
              stroke="#7dd3fc"
              strokeDasharray="5 4"
            />
            <text x="415" y="150" fill="#0369a1" fontSize="11" fontWeight="700" textAnchor="middle">
              8–13 µm atmospheric window
            </text>

            <g stroke="#ea580c" strokeWidth="3" markerEnd="url(#arrow-warm)">
              <line x1="300" y1="226" x2="300" y2="172" />
              <line x1="360" y1="226" x2="360" y2="172" />
              <line x1="420" y1="226" x2="420" y2="172" />
              <line x1="480" y1="226" x2="480" y2="172" />
              <line x1="540" y1="226" x2="540" y2="172" />
            </g>

            <g stroke="#ea580c" strokeWidth="3" markerEnd="url(#arrow-warm)">
              <line x1="300" y1="126" x2="300" y2="74" />
              <line x1="360" y1="126" x2="360" y2="74" />
              <line x1="420" y1="126" x2="420" y2="74" />
              <line x1="480" y1="126" x2="480" y2="74" />
              <line x1="540" y1="126" x2="540" y2="74" />
            </g>

            <text x="566" y="52" fill="#9a3412" fontSize="11" fontWeight="700">
              heat radiated to the sky
            </text>
          </g>

          {/* no-power callout */}
          <g>
            <rect x="620" y="250" width="170" height="92" rx="8" fill="#ffffff" stroke="#d4d4d8" />
            <text x="638" y="274" fill="#18181b" fontSize="11" fontWeight="700">
              {PRODUCT}
            </text>
            <text x="638" y="292" fill="#52525b" fontSize="10">
              no fan
            </text>
            <text x="638" y="307" fill="#52525b" fontSize="10">
              no pump
            </text>
            <text x="638" y="322" fill="#52525b" fontSize="10">
              no operating power
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="border-t border-zinc-100 px-4 py-3 text-xs leading-relaxed text-zinc-500">
        The surface is designed to absorb little sunlight and emit strongly in the infrared
        window. Because the atmosphere above is relatively transparent at those wavelengths, heat
        can leave the enclosure as radiation. Some heat also leaves by convection, and the
        simulator shows both paths. The schematic is illustrative; optical values quoted on this
        site are literature targets until the team publishes measured coupon data.
      </figcaption>
    </figure>
  );
}

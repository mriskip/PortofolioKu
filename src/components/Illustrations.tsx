import type { ProjectCategory } from "@/data/types";

/**
 * Hero illustration: developer sitting on an orange beanbag with a laptop,
 * hanging lamp, and shelf with books & plant.
 */
export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 460 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of a developer working on a laptop on an orange beanbag"
      className="h-auto w-full max-w-[440px]"
    >
      {/* Hanging Lamp */}
      <line x1="190" y1="0" x2="190" y2="72" stroke="#111111" strokeWidth="2.5" />
      <path
        d="M164 96C164 81.6406 175.641 70 190 70C204.359 70 216 81.6406 216 96H164Z"
        fill="#FBF7F0"
        stroke="#111111"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M180 96C180 101.523 184.477 106 190 106C195.523 106 200 101.523 200 96"
        fill="#FF5A1F"
        stroke="#111111"
        strokeWidth="2"
      />
      {/* Lamp light rays */}
      <line x1="176" y1="112" x2="171" y2="120" stroke="#FF5A1F" strokeWidth="2" strokeLinecap="round" />
      <line x1="190" y1="114" x2="190" y2="123" stroke="#FF5A1F" strokeWidth="2" strokeLinecap="round" />
      <line x1="204" y1="112" x2="209" y2="120" stroke="#FF5A1F" strokeWidth="2" strokeLinecap="round" />

      {/* Wall Shelf */}
      <rect x="305" y="92" width="110" height="8" rx="2" fill="#F5EFE6" stroke="#111111" strokeWidth="2.5" />
      {/* Books on shelf */}
      <rect x="318" y="54" width="12" height="38" rx="1.5" fill="#FBF7F0" stroke="#111111" strokeWidth="2.2" />
      <rect x="330" y="60" width="11" height="32" rx="1.5" fill="#FF5A1F" stroke="#111111" strokeWidth="2.2" />
      <rect x="341" y="50" width="12" height="42" rx="1.5" fill="#F5EFE6" stroke="#111111" strokeWidth="2.2" />
      {/* Potted plant */}
      <path d="M372 68H398L394 92H376L372 68Z" fill="#FF5A1F" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M385 68C385 56 376 48 370 50C374 56 379 62 385 68Z" fill="#F5EFE6" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
      <path d="M385 68C385 52 396 44 402 47C397 54 391 61 385 68Z" fill="#F5EFE6" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
      <path d="M385 68C385 55 385 43 385 38" stroke="#111111" strokeWidth="2" strokeLinecap="round" />

      {/* Floor line */}
      <line x1="40" y1="322" x2="425" y2="322" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />

      {/* Orange Beanbag */}
      <path
        d="M174 295C166 248 198 205 245 186C285 170 330 162 355 184C380 206 385 268 372 302C363 324 328 322 268 322C206 322 180 318 174 295Z"
        fill="#FF5A1F"
        stroke="#111111"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Beanbag fold lines */}
      <path d="M312 246C325 262 332 285 328 308" stroke="#111111" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M342 214C355 230 360 256 356 280" stroke="#111111" strokeWidth="2" strokeLinecap="round" opacity="0.5" />

      {/* Developer Legs & Shoes */}
      <path
        d="M214 252L152 255L135 310"
        stroke="#111111"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M236 258L182 262L166 310"
        stroke="#111111"
        strokeWidth="24"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* White socks / cuffs */}
      <rect x="122" y="302" width="16" height="8" rx="2" fill="#FBF7F0" stroke="#111111" strokeWidth="2" />
      <rect x="155" y="302" width="16" height="8" rx="2" fill="#FBF7F0" stroke="#111111" strokeWidth="2" />
      {/* Shoes */}
      <path d="M110 322C110 313 120 308 134 310L142 322H110Z" fill="#FF5A1F" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M144 322C144 313 154 308 168 310L176 322H144Z" fill="#FF5A1F" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />

      {/* Developer Torso (T-shirt) */}
      <path
        d="M242 192C258 186 286 188 298 206L308 248C284 260 248 258 228 248L242 192Z"
        fill="#FBF7F0"
        stroke="#111111"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Head & Hair */}
      <circle cx="268" cy="160" r="22" fill="#FBF7F0" stroke="#111111" strokeWidth="2.5" />
      {/* Curly/wavy dark hair */}
      <path
        d="M248 154C246 140 258 130 272 132C284 133 292 142 290 156C284 148 274 144 262 146C255 147 251 150 248 154Z"
        fill="#111111"
        stroke="#111111"
        strokeWidth="2"
      />
      {/* Glasses */}
      <circle cx="258" cy="160" r="5" stroke="#111111" strokeWidth="2" />
      <circle cx="272" cy="160" r="5" stroke="#111111" strokeWidth="2" />
      <line x1="263" y1="160" x2="267" y2="160" stroke="#111111" strokeWidth="2" />
      {/* Smile */}
      <path d="M261 170C264 173 268 173 271 170" stroke="#111111" strokeWidth="2" strokeLinecap="round" />

      {/* Laptop */}
      <path
        d="M142 212H220L230 252H154L142 212Z"
        fill="#FBF7F0"
        stroke="#111111"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M154 252H246"
        stroke="#111111"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Orange logo dot on laptop lid */}
      <circle cx="186" cy="232" r="5" fill="#FF5A1F" />

      {/* Developer Arm resting toward laptop */}
      <path
        d="M276 208L252 240L218 244"
        stroke="#111111"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * About illustration: developer by a window holding an orange coffee mug with books.
 */
export function AboutIllustration() {
  return (
    <svg
      viewBox="0 0 360 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of a developer holding a coffee mug next to a window and stack of books"
      className="h-auto w-full max-w-[330px]"
    >
      {/* Arched Window */}
      <path
        d="M52 168V92C52 60 76 38 106 38C136 38 160 60 160 92V168H52Z"
        fill="#FBF7F0"
        stroke="#111111"
        strokeWidth="2.4"
      />
      <line x1="106" y1="38" x2="106" y2="168" stroke="#111111" strokeWidth="2" />
      <line x1="52" y1="108" x2="160" y2="108" stroke="#111111" strokeWidth="2" />
      {/* Subtle clouds/leaves outside */}
      <path d="M68 82C76 74 88 74 94 82" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />
      <path d="M118 72C126 65 138 66 144 74" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />

      {/* Desk Line */}
      <line x1="36" y1="262" x2="324" y2="262" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />

      {/* Person Torso */}
      <path
        d="M112 262C116 218 140 194 176 194C212 194 236 218 240 262H112Z"
        fill="#FBF7F0"
        stroke="#111111"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Head */}
      <circle cx="176" cy="146" r="28" fill="#FBF7F0" stroke="#111111" strokeWidth="2.5" />
      {/* Hair */}
      <path
        d="M148 142C146 122 162 110 180 112C196 114 206 126 202 142C192 132 174 130 158 136C153 138 150 140 148 142Z"
        fill="#111111"
        stroke="#111111"
        strokeWidth="2"
      />
      {/* Eyes & Smile */}
      <circle cx="184" cy="146" r="2.2" fill="#111111" />
      <circle cx="196" cy="146" r="2.2" fill="#111111" />
      <path d="M185 158C189 161 194 161 197 157" stroke="#111111" strokeWidth="2" strokeLinecap="round" />

      {/* Orange Coffee Mug */}
      <rect x="200" y="218" width="24" height="26" rx="3" fill="#FF5A1F" stroke="#111111" strokeWidth="2.2" />
      <path d="M224 224H229C232 224 234 227 234 230C234 233 232 236 229 236H224" stroke="#111111" strokeWidth="2.2" />
      {/* Steam */}
      <path d="M208 210C208 205 212 203 212 198" stroke="#FF5A1F" strokeWidth="2" strokeLinecap="round" />
      <path d="M217 210C217 205 221 203 221 198" stroke="#FF5A1F" strokeWidth="2" strokeLinecap="round" />

      {/* Stack of Books */}
      <rect x="256" y="244" width="54" height="18" rx="3" fill="#FBF7F0" stroke="#111111" strokeWidth="2.2" />
      <rect x="260" y="226" width="48" height="18" rx="3" fill="#F5EFE6" stroke="#111111" strokeWidth="2.2" />
      <rect x="264" y="210" width="42" height="16" rx="3" fill="#FF5A1F" stroke="#111111" strokeWidth="2.2" />
    </svg>
  );
}

/**
 * Clean device mockup illustration for project cards.
 */
export function ProjectMockup({ category }: { category: ProjectCategory }) {
  if (category === "webapp") {
    // Tilted Mobile App Mockup
    return (
      <svg
        viewBox="0 0 260 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-32 w-auto"
        aria-hidden="true"
      >
        <g transform="rotate(6 130 75)">
          <rect x="92" y="12" width="76" height="126" rx="12" fill="#FBF7F0" stroke="#111111" strokeWidth="2.5" />
          <rect x="118" y="18" width="24" height="4" rx="2" fill="#111111" />
          <rect x="102" y="32" width="56" height="22" rx="4" fill="#FF5A1F" stroke="#111111" strokeWidth="1.5" />
          <rect x="102" y="62" width="56" height="12" rx="3" fill="#F5EFE6" stroke="#111111" strokeWidth="1.2" />
          <rect x="102" y="80" width="42" height="10" rx="3" fill="#F5EFE6" stroke="#111111" strokeWidth="1.2" />
          <rect x="102" y="98" width="56" height="24" rx="4" fill="#111111" />
          <circle cx="114" cy="110" r="4" fill="#FF5A1F" />
        </g>
      </svg>
    );
  }

  if (category === "frontend") {
    // Browser / Dashboard UI Mockup
    return (
      <svg
        viewBox="0 0 260 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-32 w-auto"
        aria-hidden="true"
      >
        <rect x="34" y="20" width="192" height="110" rx="8" fill="#FBF7F0" stroke="#111111" strokeWidth="2.5" />
        <line x1="34" y1="38" x2="226" y2="38" stroke="#111111" strokeWidth="2" />
        <circle cx="46" cy="29" r="3" fill="#FF5A1F" />
        <circle cx="56" cy="29" r="3" fill="#111111" />
        <circle cx="66" cy="29" r="3" fill="#111111" opacity="0.3" />
        {/* Left sidebar */}
        <rect x="44" y="48" width="42" height="72" rx="4" fill="#F5EFE6" stroke="#111111" strokeWidth="1.5" />
        <rect x="50" y="56" width="30" height="8" rx="2" fill="#FF5A1F" />
        <rect x="50" y="70" width="26" height="5" rx="2" fill="#111111" opacity="0.35" />
        <rect x="50" y="80" width="22" height="5" rx="2" fill="#111111" opacity="0.35" />
        {/* Chart & Cards */}
        <rect x="94" y="48" width="122" height="34" rx="4" fill="#FFF0E8" stroke="#111111" strokeWidth="1.5" />
        <path d="M104 74L124 62L144 68L168 54L202 60" stroke="#FF5A1F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="94" y="90" width="58" height="30" rx="4" fill="#111111" />
        <rect x="158" y="90" width="58" height="30" rx="4" fill="#F5EFE6" stroke="#111111" strokeWidth="1.5" />
      </svg>
    );
  }

  // Desktop Monitor Mockup (Fullstack)
  return (
    <svg
      viewBox="0 0 260 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-32 w-auto"
      aria-hidden="true"
    >
      <rect x="44" y="18" width="172" height="98" rx="8" fill="#111111" stroke="#111111" strokeWidth="2.5" />
      <rect x="52" y="26" width="156" height="82" rx="4" fill="#FBF7F0" />
      {/* Top nav inside monitor */}
      <rect x="60" y="34" width="140" height="12" rx="2" fill="#F5EFE6" />
      <circle cx="68" cy="40" r="3" fill="#FF5A1F" />
      {/* Split UI */}
      <rect x="60" y="54" width="66" height="44" rx="4" fill="#FFF0E8" stroke="#111111" strokeWidth="1.5" />
      <rect x="68" y="64" width="44" height="6" rx="2" fill="#111111" />
      <rect x="68" y="76" width="32" height="6" rx="2" fill="#FF5A1F" />
      <rect x="134" y="54" width="66" height="44" rx="4" fill="#111111" />
      <circle cx="167" cy="76" r="10" fill="#FF5A1F" />
      {/* Monitor stand */}
      <path d="M120 116H140L144 132H116L120 116Z" fill="#111111" />
      <rect x="102" y="132" width="56" height="5" rx="2.5" fill="#111111" />
    </svg>
  );
}

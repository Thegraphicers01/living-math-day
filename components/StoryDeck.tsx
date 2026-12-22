"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import QrModal, { type QrItem } from "./QrModal";

/** Swap this for your GitHub Gist / repo URL: it feeds QR #2 (“Copy the Master Prompt”). */
const PROMPT_URL = "https://github.com/Thegraphicers01/living-math-day";

/** Quiet credit shown on the last slide only. */
const WATERMARK = "F.Y. B.Sc.(CS) · Abdul Rehman Qureshi";

/* ───────────────────────── Content ───────────────────────── */

const CHAPTERS = [
  { id: "cover", short: "Cover" },
  { id: "zero", short: "Zero" },
  { id: "pi", short: "Pi" },
  { id: "taxi", short: "1729" },
  { id: "hall", short: "Hall" },
  { id: "nature", short: "Nature" },
];

type Notes = { facts: string[]; care: string[]; sources: string[] };

const NOTES: Notes[] = [
  {
    facts: [
      "Srinivasa Ramanujan was born on 22 December 1887 in Erode, Tamil Nadu, and died on 26 April 1920 in Kumbakonam.",
      "India declared 22 December National Mathematics Day in 2012, the 125th anniversary of his birth.",
      "He wrote to G. H. Hardy in January 1913, sailed to Trinity College, Cambridge in 1914, and was elected a Fellow of the Royal Society in 1918.",
    ],
    care: [
      "The portrait is a colourised rendering of a historical black-and-white photograph, not an original colour photograph.",
    ],
    sources: [
      "Robert Kanigel, The Man Who Knew Infinity (1991)",
      "MacTutor History of Mathematics, University of St Andrews: Srinivasa Ramanujan",
      "Announcement of National Mathematics Day by PM Manmohan Singh, 2012 (Government of India)",
    ],
  },
  {
    facts: [
      "Brahmagupta’s Brāhmasphuṭasiddhānta (628 CE) is the earliest surviving text to state arithmetic rules for zero as a number: a + 0 = a, a − 0 = a, a × 0 = 0.",
      "Aryabhata’s Āryabhaṭīya (499 CE) states the decimal place-value principle: each place is ten times the one before it.",
      "The Bakhshali manuscript uses a dot as a placeholder zero. Oxford radiocarbon dating (2017) put some of its folios as early as roughly 224–383 CE.",
    ],
    care: [
      "A placeholder zero (as in Babylonian or Maya systems) and zero as a number with rules are different milestones. Indian texts are credited especially with the second.",
      "Brahmagupta’s rule for dividing by zero is not accepted in modern mathematics. Present it as history, not as a valid rule.",
      "Aryabhata is credited with the place-value principle, not with a written zero symbol. No authentic portraits of either mathematician survive.",
    ],
    sources: [
      "Kim Plofker, Mathematics in India (Princeton University Press, 2009)",
      "W. E. Clark (trans.), The Āryabhaṭīya of Āryabhaṭa (1930)",
      "Bodleian Libraries / University of Oxford, Bakhshali manuscript radiocarbon dating (2017)",
      "MacTutor: A history of Zero",
    ],
  },
  {
    facts: [
      "Madhava of Sangamagrama (c. 1340–1425) founded the Kerala school. His series π = 4(1 − 1/3 + 1/5 − …) predates Gregory and Leibniz by roughly three centuries.",
      "Madhava’s faster series is π = √12 (1 − 1/(3·3) + 1/(5·3²) − …), and he is credited with π correct to 11 decimal places.",
      "Ramanujan’s 1914 paper “Modular equations and approximations to π” lists 17 series. The one shown adds about eight correct digits per term.",
    ],
    care: [
      "Madhava’s own writings are largely lost. His results are known through later Kerala authors such as Nilakantha Somayaji and Jyeshthadeva.",
      "The readout uses 64-bit floating-point numbers, so digits beyond about 15 places cannot be shown.",
      "The rolling circle illustrates that circumference = π × diameter. It does not prove any series.",
    ],
    sources: [
      "MacTutor: Madhava of Sangamagrama",
      "George Gheverghese Joseph, The Crest of the Peacock (3rd ed., Princeton University Press, 2011)",
      "S. Ramanujan, Quarterly Journal of Pure and Applied Mathematics 45 (1914), 350–372",
      "J. M. Borwein & P. B. Borwein, Pi and the AGM (Wiley, 1987)",
    ],
  },
  {
    facts: [
      "1729 = 1³ + 12³ = 9³ + 10³. It is the smallest positive integer that is a sum of two positive cubes in two different ways.",
      "Hardy recalled taking taxi number 1729 to visit Ramanujan, who was ill in hospital in Putney, and calling it a rather dull number.",
      "The next such numbers are 4104 = 2³ + 16³ = 9³ + 15³ and 13832 = 2³ + 24³ = 18³ + 20³.",
    ],
    care: [
      "The conversation comes from Hardy’s recollection. Exact wording varies between retellings.",
      "Earlier mathematicians (for example Frénicle de Bessy in the 17th century) had met numbers like this. The story is about Ramanujan’s instant recognition, not a first discovery.",
    ],
    sources: [
      "G. H. Hardy, Ramanujan: Twelve Lectures on Subjects Suggested by His Life and Work (1940)",
      "Robert Kanigel, The Man Who Knew Infinity (1991)",
      "OEIS A001235: numbers that are the sum of 2 positive cubes in more than 1 way",
    ],
  },
  {
    facts: [
      "Pingala (dates uncertain, c. 3rd–1st century BCE) wrote the Chandaḥśāstra on Sanskrit metre.",
      "Bhāskara II (b. 1114 CE) wrote the Līlāvatī, Bījagaṇita and Siddhānta Śiromaṇi.",
      "C. R. Rao (1920–2023) won the 2023 International Prize in Statistics. Shakuntala Devi (1929–2013) multiplied two 13-digit numbers in 28 seconds in 1980 at Imperial College London.",
    ],
    care: [
      "Describe Pingala’s system as “binary-like”. The extent of his binary thinking is a matter of scholarly interpretation, and the triangle form is described by his commentator Halayudha.",
      "No authentic portrait of Pingala or Bhāskara II exists. Any image of them is an artistic impression.",
      "Shakuntala Devi’s records are mental-calculation feats documented by Guinness World Records, not research results.",
    ],
    sources: [
      "Kim Plofker, Mathematics in India (Princeton University Press, 2009)",
      "MacTutor biographies: Pingala, Bhāskara II, C. R. Rao",
      "International Prize in Statistics Foundation: 2023 prize announcement",
      "Guinness World Records: Shakuntala Devi",
    ],
  },
  {
    facts: [
      "Vogel’s 1979 model puts seed n at radius c√n and angle n × 137.5°. The exact golden angle is 360° ÷ φ² = 137.5077…°; the slider’s 137.5° is the usual rounding.",
      "φ is the “most irrational” number (its continued fraction is all 1s), so no seed lines up with an earlier one and the disc fills evenly. Counting the curved spirals gives consecutive Fibonacci numbers such as 21 and 34, or 34 and 55.",
      "A logarithmic spiral r = a·e^(bθ) crosses every ray from the centre at the same angle, tan⁻¹ b. The golden spiral has b = ln φ ÷ (π/2) ≈ 0.306, so the radius grows by φ every quarter turn.",
      "Among all ways to divide the plane into equal-area cells, the regular hexagonal grid uses the least wall (Hales, 2001). For a 1 unit² cell the wall is 3.72 for a hexagon, 4.00 for a square and 4.56 for a triangle.",
      "Pingala’s Matra-Meru counts the metres of n beats: 1, 2, 3, 5, 8, 13 … The recurrence is stated explicitly by later Indian authors (Virahāṅka, Gopāla, Hemacandra), centuries before Fibonacci’s Liber Abaci (1202).",
    ],
    care: [
      "Pingala’s text gives the combinatorial method; identifying the counts with the Fibonacci numbers is the work of later commentators. Say “the same numbers”, not “Pingala discovered Fibonacci’s sequence”.",
      "Most spiral plants show Fibonacci counts, but not all: Lucas-number and other arrangements occur, and real seed heads are irregular. Plants do not compute an angle; the pattern emerges from growth dynamics (Douady & Couder, 1992).",
      "Not every shell is an exact golden spiral. A real Nautilus pompilius coils more loosely (about 3× per turn, b ≈ 0.18, against 6.85× per turn for the golden spiral). Galaxy arms are only roughly logarithmic, with widely varying pitch angles.",
      "The tree is an idealised symmetric binary tree. Real trees, rivers and lungs are only statistically self-similar and stop after finitely many generations (about 23 in the classic Weibel model of human airways).",
      "Honeycomb: bees do not calculate. They build round cells and the wax relaxes into hexagons through warmth and surface tension (Karihaloo et al., 2013). Hales’ theorem proves the geometry, not the bees’ intent.",
      "The growth animations are for effect and do not represent real growth rates.",
    ],
    sources: [
      "H. Vogel, “A better way to construct the sunflower head”, Mathematical Biosciences 44 (1979), 179–189",
      "S. Douady & Y. Couder, “Phyllotaxis as a physical self-organized growth process”, Physical Review Letters 68 (1992), 2098–2101",
      "Parmanand Singh, “The so-called Fibonacci numbers in ancient and medieval India”, Historia Mathematica 12 (1985), 229–244",
      "Mario Livio, The Golden Ratio (2002): on myths about golden spirals",
      "T. C. Hales, “The Honeycomb Conjecture”, Discrete & Computational Geometry 25 (2001), 1–22",
      "B. L. Karihaloo, K. Zhang & J. Wang, “Honeybee combs: how the circular cells transform into rounded hexagons”, J. R. Soc. Interface 10 (2013)",
      "P. Prusinkiewicz & A. Lindenmayer, The Algorithmic Beauty of Plants (1990); B. Mandelbrot, The Fractal Geometry of Nature (1982)",
    ],
  },
];

const HALL = [
  {
    slug: "pingala",
    name: "Pingala",
    years: "c. 3rd–1st century BCE",
    field: "Prosody & combinatorics",
    initials: "P",
    line: "His Chandaḥśāstra analyses patterns of short and long syllables, binary-like sequences, and the combinatorics later drawn as the Meru Prastāra, a form of Pascal’s triangle.",
  },
  {
    slug: "bhaskara-ii",
    name: "Bhāskara II",
    years: "1114 – c. 1185",
    field: "Algebra & astronomy",
    initials: "B",
    line: "Author of the Līlāvatī and Bījagaṇita: arithmetic, algebra, the cyclic chakravāla method for Pell-type equations, and early ideas of instantaneous change.",
  },
  {
    slug: "c-r-rao",
    name: "C. R. Rao",
    years: "1920 – 2023",
    field: "Statistics",
    initials: "CR",
    line: "His Cramér–Rao bound and Rao–Blackwell theorem underpin modern estimation theory. International Prize in Statistics, 2023.",
  },
  {
    slug: "shakuntala-devi",
    name: "Shakuntala Devi",
    years: "1929 – 2013",
    field: "Mental calculation",
    initials: "SD",
    line: "The “Human Computer”: in 1980 she multiplied two 13-digit numbers in 28 seconds, a feat recorded by Guinness World Records.",
  },
];

/* ───────────────────── Torn paper + portraits ───────────────────── */

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic rough-edge polygon (same on server and client). */
function tornClip(seed: number, amp = 1.3, steps = 24): string {
  const r = rng(seed);
  const j = () => (r() * amp).toFixed(2);
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) pts.push(`${((i / steps) * 100).toFixed(2)}% ${j()}%`);
  for (let i = 1; i <= steps; i++) pts.push(`${(100 - Number(j())).toFixed(2)}% ${((i / steps) * 100).toFixed(2)}%`);
  for (let i = steps - 1; i >= 0; i--) pts.push(`${((i / steps) * 100).toFixed(2)}% ${(100 - Number(j())).toFixed(2)}%`);
  for (let i = steps - 1; i >= 1; i--) pts.push(`${j()}% ${((i / steps) * 100).toFixed(2)}%`);
  return `polygon(${pts.join(",")})`;
}

function Torn({
  seed,
  rotate = 0,
  pad = "p-3",
  className = "",
  children,
}: {
  seed: number;
  rotate?: number;
  pad?: string;
  className?: string;
  children: ReactNode;
}) {
  const clip = useMemo(() => tornClip(seed), [seed]);
  return (
    // drop-shadow lives on the wrapper because clip-path would cut off a box-shadow
    <div
      className={className}
      style={{
        transform: `rotate(${rotate}deg)`,
        filter: "drop-shadow(0 8px 10px rgba(44,30,22,0.35))",
      }}
    >
      <div
        className={pad}
        style={{
          clipPath: clip,
          background: "linear-gradient(160deg,#FFFDF5 0%,#F4EBD5 100%)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Portrait({
  src,
  alt,
  initials,
  className = "",
}: {
  src: string;
  alt: string;
  initials: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // The image may fail before React hydrates, so onError alone can be missed.
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div
      className={`archival bg-[#d9c9a8] ${className}`}
      style={{ containerType: "inline-size" }}
    >
      {failed ? (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e6d5b0] to-[#b88a4a]">
          <span
            className="font-display font-bold text-ink/80"
            style={{ fontSize: "38cqw", lineHeight: 1 }}
          >
            {initials}
          </span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      )}
    </div>
  );
}

function Tribute({
  seed,
  rotate,
  name,
  dates,
  work,
  children,
}: {
  seed: number;
  rotate: number;
  name: string;
  dates: string;
  work: string;
  children: ReactNode;
}) {
  return (
    <Torn seed={seed} rotate={rotate} pad="p-4 md:p-5">
      <p className="font-display text-xl font-bold md:text-2xl">{name}</p>
      <p className="font-num text-xs text-sepia md:text-sm">{dates}</p>
      <p className="mt-2 text-sm leading-relaxed md:text-base lg:text-lg">{children}</p>
      <p className="mt-2 font-num text-xs italic text-ink/75 md:text-sm">{work}</p>
    </Torn>
  );
}

function Heading({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return (
    <div className="mb-5 md:mb-7">
      <p className="font-num text-xs uppercase tracking-[0.2em] text-sepia md:text-sm">{kicker}</p>
      <h2 className="font-display text-3xl font-black leading-tight md:text-5xl">{title}</h2>
      <p className="mt-2 max-w-3xl text-base leading-relaxed md:text-xl">{sub}</p>
    </div>
  );
}

/* ───────────────────── Chapter 1: Cover ───────────────────── */

function CoverChapter({
  url,
  onOpen,
  onQr,
}: {
  url: string;
  onOpen: () => void;
  onQr: () => void;
}) {
  return (
    <div className="relative mx-auto flex min-h-full max-w-6xl flex-col items-center justify-center gap-8 pb-2 md:flex-row md:gap-14">
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="w-[min(60vw,15rem)] shrink-0 md:w-[min(30vw,25rem)]"
      >
        <Torn seed={7} pad="p-3 md:p-4">
          <Portrait
            src="/portraits/ramanujan.jpg"
            alt="Colourised portrait of Srinivasa Ramanujan"
            initials="SR"
            className="aspect-[4/5] w-full"
          />
          <p className="mt-2 text-center font-num text-xs text-ink md:text-sm">
            S. Ramanujan · 1887 – 1920
          </p>
        </Torn>
      </motion.div>

      <div className="max-w-xl text-center md:text-left">
        <p className="font-num text-xs uppercase tracking-[0.2em] text-sepia md:text-sm">
          National Mathematics Day · 22 December
        </p>
        <h2 className="mt-2 font-display text-4xl font-black leading-[1.05] md:text-6xl xl:text-7xl">
          Srinivasa
          <br />
          Ramanujan
        </h2>
        <p className="mt-4 text-base leading-relaxed md:text-xl">
          Born on 22 December 1887, a self-taught clerk from Tamil Nadu filled notebooks with
          formulas that mathematicians are still proving today. Open his notebook for a short
          tour: Zero, Pi, the number 1729, and the Indian minds who shaped them.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 md:items-start">
          <button type="button" className="btn btn-primary text-lg" onClick={onOpen}>
            Open the Notebook <span aria-hidden>→</span>
          </button>
          <p className="font-num text-xs text-ink/75 md:text-sm">
            Use ← → keys, a clicker, or swipe
          </p>
        </div>
      </div>

      {url && (
        <button
          type="button"
          onClick={onQr}
          aria-label="Open a large QR code to follow on your phone"
          className="self-end rounded-md border-2 border-ink bg-white p-2 shadow-lg md:absolute md:bottom-2 md:right-2"
        >
          <QRCodeSVG value={url} size={96} level="M" bgColor="#FFFFFF" fgColor="#2C1E16" />
          <span className="mt-1 block text-center font-num text-[10px] font-semibold uppercase tracking-widest text-ink">
            Scan to follow
          </span>
        </button>
      )}
    </div>
  );
}

/* ───────────────────── Chapter 2: Zero ───────────────────── */

const PLACES = ["ones", "tens", "hundreds", "thousands"];

function ZeroChapter() {
  const [p, setP] = useState(0);
  const digits = String(10 ** p).split("");

  return (
    <div className="mx-auto max-w-6xl">
      <Heading
        kicker="Chapter 2 · Śūnya"
        title="Zero: the circle that holds nothing"
        sub="Two Indian mathematicians turned an empty place into a number you can calculate with."
      />
      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div className="flex flex-col gap-6">
          <Tribute
            seed={31}
            rotate={-1}
            name="Aryabhata"
            dates="476 – c. 550 CE"
            work="Āryabhaṭīya, 499 CE"
          >
            Set out the decimal place-value idea: each place is worth ten times the one beside it.
            A system like that only works if an empty place can be held, which is the logic that
            makes zero indispensable.
          </Tribute>
          <Tribute
            seed={32}
            rotate={1}
            name="Brahmagupta"
            dates="c. 598 – c. 668 CE"
            work="Brāhmasphuṭasiddhānta, 628 CE"
          >
            Wrote the first surviving text to treat zero as a number in its own right, with rules
            for using it: a + 0 = a, a − a = 0 and a × 0 = 0.
          </Tribute>
        </div>

        <div className="flex flex-col items-center gap-4">
          <svg
            viewBox="0 0 200 200"
            role="img"
            aria-label="A circle drawing itself: the symbol for zero, śūnya"
            className="h-40 w-40 md:h-52 md:w-52"
          >
            <circle
              cx="100"
              cy="100"
              r="70"
              fill="none"
              stroke="#2C1E16"
              strokeOpacity="0.2"
              strokeWidth="2"
              strokeDasharray="3 6"
            />
            <motion.path
              d="M100 16 A84 84 0 1 1 99.99 16"
              fill="none"
              stroke="#C89B3C"
              strokeWidth="9"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            />
            <motion.text
              x="100"
              y="108"
              textAnchor="middle"
              className="font-deva"
              fontSize="40"
              fill="#2C1E16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              शून्य
            </motion.text>
            <text
              x="100"
              y="134"
              textAnchor="middle"
              className="font-num"
              fontSize="12"
              fill="#8B5A2B"
              letterSpacing="2"
            >
              ŚŪNYA
            </text>
          </svg>

          <div className="w-full rounded-lg border-2 border-ink bg-paper p-4 md:p-6">
            <p className="mb-3 font-num text-xs uppercase tracking-widest text-sepia md:text-sm">
              Place-value ripple
            </p>
            <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Choose a power of ten">
              {[0, 1, 2, 3].map((k) => (
                <button
                  key={k}
                  type="button"
                  className="chip font-num"
                  aria-pressed={p === k}
                  onClick={() => setP(k)}
                >
                  {10 ** k}
                </button>
              ))}
              <button type="button" className="chip" onClick={() => setP((p + 1) % 4)}>
                ×10
              </button>
            </div>

            <div
              className="flex items-start justify-center font-num font-bold"
              style={{ fontSize: "clamp(3.2rem, 13vw, 7rem)" }}
              role="img"
              aria-label={`The number ${10 ** p}`}
            >
              {digits.map((d, i) => {
                const fromRight = digits.length - 1 - i;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35 }}
                    className="flex w-[1.1em] flex-col items-center"
                  >
                    <span className="relative block leading-none">
                      {d}
                      {d === "0" && (
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-0 flex items-center justify-center"
                        >
                          <motion.span
                            key={`${p}-${i}`}
                            className="block h-[0.9em] w-[0.9em] rounded-full border-2 border-gold"
                            initial={{ scale: 0.5, opacity: 0.9 }}
                            animate={{ scale: 2.6, opacity: 0 }}
                            transition={{ duration: 1.1, delay: i * 0.12, ease: "easeOut" }}
                          />
                        </span>
                      )}
                    </span>
                    <span
                      className="mt-2 font-sans font-medium text-sepia"
                      style={{ fontSize: "11px", lineHeight: 1.2 }}
                    >
                      {PLACES[fromRight]}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <p className="mt-4 text-sm leading-relaxed md:text-base">
              Every zero holds an empty place. Without it, 1, 10, 100 and 1000 would look the same.
              Watch the ripples spread from each new zero.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────── Chapter 3: Pi ───────────────────── */

const PI_STR = "3.14159265358979";

const fact = (k: number) => {
  let r = 1;
  for (let i = 2; i <= k; i++) r *= i;
  return r;
};

type Series = {
  id: string;
  name: string;
  formula: string;
  blurb: string;
  steps: number[];
  value: (n: number) => number;
};

const SERIES: Series[] = [
  {
    id: "leibniz",
    name: "Madhava–Leibniz",
    formula: "π = 4 × (1 − 1/3 + 1/5 − 1/7 + …)",
    blurb: "Madhava’s famous series: beautiful, but slow. Ten thousand terms give only about three decimals.",
    steps: [1, 2, 4, 10, 100, 1000, 10000],
    value: (n) => {
      let s = 0;
      for (let k = 0; k < n; k++) s += (k % 2 ? -1 : 1) / (2 * k + 1);
      return 4 * s;
    },
  },
  {
    id: "sqrt12",
    name: "Madhava √12",
    formula: "π = √12 × (1 − 1/(3·3) + 1/(5·3²) − 1/(7·3³) + …)",
    blurb: "The same master’s faster series: each term shrinks by a factor of three, so digits arrive quickly.",
    steps: [1, 2, 3, 5, 8, 12, 20, 30],
    value: (n) => {
      let s = 0;
      for (let k = 0; k < n; k++) s += (k % 2 ? -1 : 1) / ((2 * k + 1) * 3 ** k);
      return Math.sqrt(12) * s;
    },
  },
  {
    id: "ramanujan",
    name: "Ramanujan 1914",
    formula: "1/π = (2√2 / 9801) × Σ (4k)! (1103 + 26390k) / ((k!)⁴ 396^(4k))",
    blurb: "About eight new correct digits per term. One term is already right to six decimals.",
    steps: [1, 2],
    value: (n) => {
      let s = 0;
      for (let k = 0; k < n; k++) {
        s += (fact(4 * k) * (1103 + 26390 * k)) / (fact(k) ** 4 * 396 ** (4 * k));
      }
      return 1 / (((2 * Math.SQRT2) / 9801) * s);
    },
  },
];

function matchLen(s: string) {
  let n = 0;
  while (n < s.length && s[n] === PI_STR[n]) n++;
  return n;
}

function Digits({ text }: { text: string }) {
  let ok = true;
  return (
    <>
      {text.split("").map((c, i) => {
        if (ok && c !== PI_STR[i]) ok = false;
        return (
          <span key={i} className={ok ? "font-bold text-gold" : "text-parchment/60"}>
            {c}
          </span>
        );
      })}
    </>
  );
}

function PiSweep({ approx }: { approx: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const approxRef = useRef(approx);
  const progressRef = useRef(0);
  const rafRef = useRef(0);
  const [run, setRun] = useState(0);

  const draw = useCallback(() => {
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const w = c.width / dpr;
    const h = c.height / dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const pad = 22;
    const baseY = h - 66;
    const D = Math.max(36, Math.min((w - 2 * pad) / 4.5, baseY - 10));
    const r = D / 2;
    const x0 = pad + r;
    const travel = Math.PI * D * progressRef.current;

    const mono =
      getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim() ||
      "monospace";
    const fs = Math.max(11, Math.min(15, w / 36));
    ctx.font = `600 ${fs}px ${mono}, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";

    // baseline and diameter ticks
    ctx.strokeStyle = "rgba(44,30,22,0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, baseY);
    ctx.lineTo(w - pad, baseY);
    ctx.stroke();
    ctx.fillStyle = "#2C1E16";
    for (let k = 0; k <= 4; k++) {
      const x = x0 + k * D;
      ctx.beginPath();
      ctx.moveTo(x, baseY - 6);
      ctx.lineTo(x, baseY + 6);
      ctx.stroke();
      ctx.fillText(k === 0 ? "0" : `${k}d`, x, baseY + 36);
    }

    // unrolled circumference
    ctx.strokeStyle = "#C89B3C";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x0, baseY);
    ctx.lineTo(x0 + travel, baseY);
    ctx.stroke();
    ctx.lineCap = "butt";

    // exact π marker
    const px = x0 + Math.PI * D;
    ctx.beginPath();
    ctx.arc(px, baseY, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#2C1E16";
    ctx.fill();
    ctx.fillStyle = "#8B5A2B";
    ctx.fillText("π d", px, baseY + 56);

    // rolling circle with a marked point on the rim
    const cx = x0 + travel;
    const cy = baseY - r;
    const th = travel / r;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(200,155,60,0.18)";
    ctx.fill();
    ctx.strokeStyle = "#2C1E16";
    ctx.lineWidth = 3;
    ctx.stroke();
    const mx = cx - r * Math.sin(th);
    const my = cy + r * Math.cos(th);
    ctx.strokeStyle = "#8B5A2B";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(mx, my);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(mx, my, Math.max(5, r * 0.08), 0, Math.PI * 2);
    ctx.fillStyle = "#8B5A2B";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#2C1E16";
    ctx.fill();

    // this series' estimate of π
    const ax = x0 + approxRef.current * D;
    ctx.beginPath();
    ctx.moveTo(ax, baseY + 7);
    ctx.lineTo(ax - 8, baseY + 19);
    ctx.lineTo(ax + 8, baseY + 19);
    ctx.closePath();
    ctx.fillStyle = "#C89B3C";
    ctx.fill();
    ctx.strokeStyle = "#2C1E16";
    ctx.lineWidth = 2;
    ctx.stroke();
  }, []);

  // size the canvas to its wrapper
  useEffect(() => {
    const wrap = wrapRef.current;
    const c = canvasRef.current;
    if (!wrap || !c) return;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = wrap.getBoundingClientRect();
      c.width = Math.max(1, Math.floor(width * dpr));
      c.height = Math.max(1, Math.floor(height * dpr));
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    document.fonts?.ready.then(() => draw());
    return () => ro.disconnect();
  }, [draw]);

  // redraw when the series estimate changes
  useEffect(() => {
    approxRef.current = approx;
    draw();
  }, [approx, draw]);

  // roll the circle (restarts whenever `run` changes)
  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progressRef.current = 1;
      draw();
      return;
    }
    const start = performance.now();
    const dur = 3800;
    progressRef.current = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      progressRef.current = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      draw();
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [run, draw]);

  return (
    <div>
      <div
        ref={wrapRef}
        className="h-[250px] w-full rounded-lg border-2 border-ink bg-paper md:h-[300px]"
      >
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          role="img"
          aria-label="A circle rolls along a line. After one full turn it has covered pi times its diameter."
        />
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs md:text-sm">
          Gold line: the circle’s edge unrolled (π diameters). ▲ marks this series’ estimate.
        </p>
        <button type="button" className="chip" onClick={() => setRun((r) => r + 1)}>
          ↻ Roll again
        </button>
      </div>
    </div>
  );
}

function PiChapter() {
  const [si, setSi] = useState(0);
  const [step, setStep] = useState(0);
  const series = SERIES[si];
  const n = series.steps[step];
  const approx = useMemo(() => series.value(n), [series, n]);
  const text = approx.toFixed(14);
  const decimals = Math.max(0, matchLen(text) - 2);

  return (
    <div className="mx-auto max-w-6xl">
      <Heading
        kicker="Chapter 3 · π"
        title="Pi: chasing the circle"
        sub="Roll a circle one turn and it lays out π diameters. Indian mathematicians found ways to close in on that number with endless sums."
      />
      <div className="grid gap-8 md:grid-cols-5 md:items-start">
        <div className="flex flex-col gap-6 md:col-span-2">
          <Tribute
            seed={41}
            rotate={-1}
            name="Madhava of Sangamagrama"
            dates="c. 1340 – c. 1425 · Kerala"
            work="Founder of the Kerala school"
          >
            Found infinite series for π, sine and cosine centuries before they appeared in Europe,
            and is credited with π to 11 decimal places. Both of his series are on the toggle.
          </Tribute>
          <Tribute
            seed={42}
            rotate={1}
            name="Srinivasa Ramanujan"
            dates="1887 – 1920 · Erode, Tamil Nadu"
            work="Quarterly Journal of Pure and Applied Mathematics, 1914"
          >
            Published rapidly converging series for 1/π. Each added term gives roughly eight more
            correct digits, ancestors of the formulas used in modern record-setting π calculations.
          </Tribute>
        </div>

        <div className="flex flex-col gap-4 md:col-span-3">
          <PiSweep approx={approx} />

          <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a series">
            {SERIES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className="chip"
                aria-pressed={si === i}
                onClick={() => {
                  setSi(i);
                  setStep(0);
                }}
              >
                {s.name}
              </button>
            ))}
          </div>

          <p className="font-num text-sm leading-relaxed md:text-base [overflow-wrap:anywhere]">
            {series.formula}
          </p>
          <p className="text-sm md:text-base">{series.blurb}</p>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Number of terms">
            <span className="font-num text-xs uppercase tracking-widest text-sepia md:text-sm">
              Terms
            </span>
            {series.steps.map((v, i) => (
              <button
                key={v}
                type="button"
                className="chip font-num"
                aria-pressed={step === i}
                onClick={() => setStep(i)}
              >
                {v}
              </button>
            ))}
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setStep((s) => (s + 1) % series.steps.length)}
            >
              Next step →
            </button>
          </div>

          <div className="rounded-lg bg-ink p-4 text-parchment md:p-5">
            <p className="font-num text-xs uppercase tracking-widest text-gold md:text-sm">
              {series.name} · {n} term{n === 1 ? "" : "s"}
            </p>
            <p
              className="mt-2 font-num leading-tight [overflow-wrap:anywhere]"
              style={{ fontSize: "clamp(1.5rem, 6vw, 2.75rem)" }}
              aria-label={`Approximation ${text}`}
            >
              <Digits text={text} />
            </p>
            <p className="mt-2 font-num text-sm">
              {decimals} correct decimal place{decimals === 1 ? "" : "s"}
              {decimals >= 14 ? " (limit of this display)" : ""}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────── Chapter 4: Taxicab 1729 ───────────────────── */

const PRESETS = [1729, 4104, 13832];

function cubeSplits(n: number): [number, number][] {
  const out: [number, number][] = [];
  for (let a = 1; 2 * a * a * a <= n; a++) {
    const rest = n - a * a * a;
    const b = Math.round(Math.cbrt(rest));
    if (b >= a && b * b * b === rest) out.push([a, b]);
  }
  return out;
}

function TaxiChapter() {
  const [text, setText] = useState("1729");
  const n = useMemo(() => {
    const v = Number(text);
    return text.trim() !== "" && Number.isInteger(v) && v >= 2 && v <= 1e9 ? v : null;
  }, [text]);
  const splits = useMemo(() => (n ? cubeSplits(n) : []), [n]);

  let verdict = "Enter a whole number from 2 to 1000000000.";
  if (n) {
    if (splits.length === 0) verdict = `${n} is not a sum of two positive cubes.`;
    else if (splits.length === 1) verdict = "Only one way to split it, so it is an ordinary number.";
    else verdict = `${splits.length} different splits: a taxicab number!`;
  }

  return (
    <div className="mx-auto max-w-6xl">
      <Heading
        kicker="Chapter 4 · The Hardy–Ramanujan number"
        title="1729: the taxicab number"
        sub="Two cubes, two ways. A hospital visit turned a taxi number into a legend."
      />
      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div className="flex flex-col gap-5">
          <Torn seed={51} rotate={-1} pad="p-4 md:p-5">
            <p className="font-display text-xl font-bold md:text-2xl">Hardy & Ramanujan</p>
            <p className="mt-2 text-sm leading-relaxed md:text-base lg:text-lg">
              When G. H. Hardy visited Ramanujan in hospital in Putney, he mentioned that his
              taxi’s number, 1729, seemed a rather dull one. Ramanujan disagreed at once: it is the
              smallest number that is the sum of two cubes in two different ways.
            </p>
          </Torn>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Preset numbers">
            <span className="font-num text-xs uppercase tracking-widest text-sepia md:text-sm">
              Try
            </span>
            {PRESETS.map((v) => (
              <button
                key={v}
                type="button"
                className="chip font-num"
                aria-pressed={n === v}
                onClick={() => setText(String(v))}
              >
                {v}
              </button>
            ))}
            <label className="flex items-center gap-2 text-sm md:text-base">
              <span className="sr-only">Number to split into two cubes</span>
              <input
                type="number"
                inputMode="numeric"
                min={2}
                max={1000000000}
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="h-10 w-32 rounded-md border-2 border-ink bg-paper px-2 font-num md:h-11 md:w-40"
              />
            </label>
          </div>
        </div>

        <div className="rounded-lg border-2 border-ink bg-paper p-4 md:p-6">
          <p className="font-num text-xs uppercase tracking-widest text-sepia md:text-sm">
            Split {n ?? "…"} into two cubes
          </p>
          <ul className="mt-3 flex flex-col gap-5">
            {n &&
              splits.map(([a, b]) => {
                const pa = ((a * a * a) / n) * 100;
                const pb = 100 - pa;
                return (
                  <motion.li
                    key={`${n}-${a}-${b}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="flex h-11 w-full overflow-hidden rounded border-2 border-ink md:h-14">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pa}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        style={{ minWidth: 4 }}
                        className="flex items-center justify-center overflow-hidden bg-sepia font-num text-xs font-bold text-parchment md:text-base"
                      >
                        {pa > 18 ? `${a}³` : ""}
                      </motion.div>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pb}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex items-center justify-center overflow-hidden bg-gold font-num text-xs font-bold text-ink md:text-base"
                      >
                        {pb > 18 ? `${b}³` : ""}
                      </motion.div>
                    </div>
                    <p className="mt-1 font-num text-sm md:text-lg [overflow-wrap:anywhere]">
                      {a}³ + {b}³ = {a ** 3} + {b ** 3} = <strong>{n}</strong>
                    </p>
                  </motion.li>
                );
              })}
          </ul>
          <p className="mt-4 text-sm font-semibold md:text-lg" aria-live="polite">
            {verdict}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────── Chapter 5: Hall ───────────────────── */

const HALL_ROTATE = [-1.5, 1, 1.2, -1];

function HallChapter({ onQr }: { onQr: () => void }) {
  return (
    <div className="mx-auto max-w-6xl">
      <Heading
        kicker="Chapter 5 · Hall of Indian Mathematicians"
        title="Four more minds"
        sub="From ancient verse to modern statistics, and a mind that out-calculated computers."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {HALL.map((m, i) => (
          <motion.div
            key={m.slug}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * i }}
          >
            <Torn seed={61 + i} rotate={HALL_ROTATE[i]} pad="p-3 md:p-4">
              <div className="flex gap-3 md:gap-4">
                <Portrait
                  src={`/portraits/${m.slug}.jpg`}
                  alt={`Colourised portrait of ${m.name}`}
                  initials={m.initials}
                  className="aspect-[4/5] w-24 shrink-0 md:w-32"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold leading-tight md:text-2xl">
                    {m.name}
                  </h3>
                  <p className="font-num text-xs text-sepia md:text-sm">{m.years}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider md:text-sm">
                    {m.field}
                  </p>
                  <p className="mt-2 text-sm leading-snug md:text-base">{m.line}</p>
                </div>
              </div>
            </Torn>
          </motion.div>
        ))}
      </div>
      <div className="mt-8 flex flex-col items-center gap-3 text-center">
        <p className="font-display text-xl font-bold md:text-3xl">
          Happy National Mathematics Day!
        </p>
        <button type="button" className="btn btn-primary text-lg" onClick={onQr}>
          Show full-screen QR codes
        </button>
      </div>
    </div>
  );
}

/* ───────────────────── Chapter 6: Nature ───────────────────── */

const INK = "#2C1E16";
const SEPIA = "#8B5A2B";
const GOLD = "#C89B3C";
const PARCH = "#F5F0E6";
const TAU = Math.PI * 2;

const GOLDEN_ANGLE = 137.5;
const GOLDEN_B = 0.306; // ln φ ÷ (π/2) ≈ 0.3063: the radius grows ×φ every quarter turn
const NAUTILUS_B = 0.175; // whorl expansion ≈ 3 per turn: ln 3 ÷ 2π

type NatureTab = "sunflower" | "shell" | "tree" | "honey";
type CanvasTab = Exclude<NatureTab, "honey">;
type NatureParams = {
  tab: CanvasTab;
  angle: number;
  seeds: number;
  hl: boolean;
  b: number;
  depth: number;
  spread: number;
};

const NATURE_TABS: { id: NatureTab; label: string }[] = [
  { id: "sunflower", label: "Sunflower" },
  { id: "shell", label: "Seashell" },
  { id: "tree", label: "Fern & tree" },
  { id: "honey", label: "Honeycomb" },
];

const CANVAS_ALT: Record<CanvasTab, string> = {
  sunflower: "Sunflower seeds placed one by one at the chosen angle",
  shell: "A logarithmic spiral with chamber walls, like a nautilus shell",
  tree: "A recursive branching tree",
};

/** Pingala’s Matra-Meru counts: 1, 2, 3, 5, 8, 13, 21, 34 */
const MATRA = (() => {
  const a = [1, 2];
  while (a.length < 8) a.push(a[a.length - 1] + a[a.length - 2]);
  return a;
})();

function mix(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}

function drawSunflower(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  P: NatureParams,
  p: number,
) {
  const cx = w / 2;
  const cy = h / 2;
  const R = Math.min(w, h) / 2 - 10;
  const N = P.seeds;
  const k = R / Math.sqrt(N);
  const dot = Math.max(1.6, k * 0.62);
  const da = (P.angle * Math.PI) / 180;
  const shown = Math.max(1, Math.round(N * p));
  const at = (n: number): [number, number] => {
    const r = k * Math.sqrt(n);
    return [cx + r * Math.cos(n * da), cy + r * Math.sin(n * da)];
  };

  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(44,30,22,0.45)";
  for (let n = 0; n < shown; n++) {
    const [x, y] = at(n);
    ctx.beginPath();
    ctx.arc(x, y, dot, 0, TAU);
    ctx.fillStyle = mix(GOLD, SEPIA, n / N);
    ctx.fill();
    ctx.stroke();
  }
  if (!P.hl) return;

  // one arm of the 21-spiral family (ringed) and one of the 34 family (solid)
  const mark = (n: number, solid: boolean) => {
    const [x, y] = at(n);
    ctx.beginPath();
    ctx.arc(x, y, dot * 1.35, 0, TAU);
    ctx.fillStyle = solid ? INK : PARCH;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = INK;
    ctx.stroke();
  };
  for (let n = 0; n < shown; n += 21) mark(n, false);
  for (let n = 0; n < shown; n += 34) mark(n, true);
}

function drawShell(ctx: CanvasRenderingContext2D, w: number, h: number, b: number, p: number) {
  // fit the outer whorl (R(1 + e^-bπ) wide, R(e^-bπ/2 + e^-3bπ/2) tall) to the frame
  const R =
    0.92 *
    Math.min(
      (w - 24) / (1 + Math.exp(-b * Math.PI)),
      (h - 24) / (Math.exp((-b * Math.PI) / 2) + Math.exp((-3 * b * Math.PI) / 2)),
    );
  const T = 6 * Math.PI;
  const a = R / Math.exp(b * T);
  const end = T * p;
  const rr = (t: number) => a * Math.exp(b * t);
  // keep the outer whorl centred whatever b is
  const cx = w / 2 - (R * (1 - Math.exp(-b * Math.PI))) / 2;
  const cy =
    h / 2 + (R * (Math.exp((-b * Math.PI) / 2) - Math.exp((-3 * b * Math.PI) / 2))) / 2;

  // chamber walls: one ray per 30°, from one whorl to the next
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = "rgba(44,30,22,0.35)";
  for (let t = T; t - TAU >= 0; t -= Math.PI / 6) {
    if (t > end) continue;
    const c = Math.cos(t);
    const s = Math.sin(t);
    ctx.beginPath();
    ctx.moveTo(cx + rr(t - TAU) * c, cy + rr(t - TAU) * s);
    ctx.lineTo(cx + rr(t) * c, cy + rr(t) * s);
    ctx.stroke();
  }

  const trace = () => {
    ctx.beginPath();
    for (let t = 0; t <= end; t += 0.03) {
      const r = rr(t);
      const x = cx + r * Math.cos(t);
      const y = cy + r * Math.sin(t);
      if (t === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 8;
  ctx.strokeStyle = INK;
  trace();
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = GOLD;
  trace();
}

function drawTree(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  P: NatureParams,
  p: number,
) {
  const levels = Math.max(1, Math.ceil((P.depth + 1) * p));
  const L = Math.min(h * 0.24, w * 0.2);
  const spread = (P.spread * Math.PI) / 180;
  const base = Math.max(2.2, L * 0.1);

  ctx.lineCap = "round";
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(44,30,22,0.35)";
  ctx.beginPath();
  ctx.moveTo(10, h - 8);
  ctx.lineTo(w - 10, h - 8);
  ctx.stroke();

  const rec = (x: number, y: number, a: number, len: number, i: number, hl: boolean) => {
    if (i >= levels) return;
    const x2 = x + len * Math.cos(a);
    const y2 = y + len * Math.sin(a);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = Math.max(1.3, base * Math.pow(0.78, i)) * (hl ? 1.15 : 1);
    ctx.strokeStyle = hl ? GOLD : mix(INK, SEPIA, Math.min(1, i / 6));
    ctx.stroke();
    if (i === levels - 1) {
      ctx.beginPath();
      ctx.arc(x2, y2, Math.max(2, base * 0.7), 0, TAU);
      ctx.fillStyle = GOLD;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = SEPIA;
      ctx.stroke();
      return;
    }
    rec(x2, y2, a - spread, len * 0.72, i + 1, i === 0 ? true : hl);
    rec(x2, y2, a + spread, len * 0.72, i + 1, hl);
  };
  rec(w / 2, h - 8, -Math.PI / 2, L, 0, false);
}

function NatureCanvas({ params, run }: { params: NatureParams; run: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef(params);
  const progressRef = useRef(1);
  const rafRef = useRef(0);

  const draw = useCallback(() => {
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const w = c.width / dpr;
    const h = c.height / dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const P = paramsRef.current;
    const p = progressRef.current;
    if (P.tab === "sunflower") drawSunflower(ctx, w, h, P, p);
    else if (P.tab === "shell") drawShell(ctx, w, h, P.b, p);
    else drawTree(ctx, w, h, P, p);
  }, []);

  // size the canvas to its frame
  useEffect(() => {
    const wrap = wrapRef.current;
    const c = canvasRef.current;
    if (!wrap || !c) return;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = wrap.getBoundingClientRect();
      c.width = Math.max(1, Math.floor(width * dpr));
      c.height = Math.max(1, Math.floor(height * dpr));
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    return () => ro.disconnect();
  }, [draw]);

  // redraw instantly when a slider moves
  useEffect(() => {
    paramsRef.current = params;
    draw();
  }, [params, draw]);

  // grow the pattern in when the tab changes or "Replay growth" is pressed
  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progressRef.current = 1;
      draw();
      return;
    }
    const start = performance.now();
    const dur = 1100;
    progressRef.current = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      progressRef.current = 1 - Math.pow(1 - t, 3);
      draw();
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [params.tab, run, draw]);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        role="img"
        aria-label={CANVAS_ALT[params.tab]}
      />
    </div>
  );
}

/* Honeycomb: pointy-top hexagon grid in a 560 × 260 viewBox */
const HEX_S = 24;
const HEX_W = Math.sqrt(3) * HEX_S;

function polyPoints(n: number, r: number, cx: number, cy: number, offsetDeg: number) {
  return Array.from({ length: n }, (_, k) => {
    const a = ((offsetDeg + (360 / n) * k) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

const HEX_CELLS = (() => {
  const cols = 12;
  const rows = 6;
  const x0 = (560 - (cols * HEX_W + HEX_W / 2)) / 2 + HEX_W / 2;
  const y0 = (260 - ((rows - 1) * 1.5 * HEX_S + 2 * HEX_S)) / 2 + HEX_S;
  const out: { key: string; pts: string; honey: boolean; d: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = x0 + c * HEX_W + (r % 2 ? HEX_W / 2 : 0);
      const cy = y0 + r * 1.5 * HEX_S;
      out.push({
        key: `${r}-${c}`,
        pts: polyPoints(6, HEX_S, cx, cy, -30),
        honey: (r * 5 + c * 3) % 7 < 2,
        d: r + c,
      });
    }
  }
  return out;
})();

/** Wall length that encloses one 1-unit² cell of a regular n-gon: √(4 n tan(π/n)) */
const SHAPES = [
  { name: "Triangle", n: 3 },
  { name: "Square", n: 4 },
  { name: "Hexagon", n: 6 },
].map((s) => ({
  ...s,
  wall: Math.sqrt(4 * s.n * Math.tan(Math.PI / s.n)),
  // circumradius that draws every icon with the same 400 px² area
  r: Math.sqrt(800 / (s.n * Math.sin(TAU / s.n))),
  best: s.n === 6,
}));
const MAX_WALL = Math.max(...SHAPES.map((s) => s.wall));
const HEX_WALL = SHAPES[2].wall;
const SAVE_VS_SQUARE = Math.round((1 - HEX_WALL / SHAPES[1].wall) * 100);
const SAVE_VS_TRIANGLE = Math.round((1 - HEX_WALL / SHAPES[0].wall) * 100);

function HoneycombPanel() {
  return (
    <>
      <svg
        viewBox="0 0 560 260"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="A honeycomb of regular hexagons that fill the plane with no gaps"
      >
        {HEX_CELLS.map((c) => (
          <motion.polygon
            key={c.key}
            points={c.pts}
            fill={c.honey ? GOLD : "rgba(200,155,60,0.12)"}
            stroke={SEPIA}
            strokeWidth={2.5}
            strokeLinejoin="round"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: c.d * 0.04 }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
        ))}
      </svg>
    </>
  );
}

function HoneycombStats() {
  return (
    <div>
      <p className="font-num text-xs uppercase tracking-widest text-sepia md:text-sm">
        Wall needed to enclose one cell of area 1 unit²
      </p>
      <ul className="mt-2 divide-y-2 divide-ink/15 rounded-lg border-2 border-ink bg-paper">
        {SHAPES.map((s) => (
          <li key={s.name} className="flex items-center gap-3 px-3 py-1.5 md:px-4 md:py-2">
            <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0 md:h-11 md:w-11" aria-hidden>
              <polygon
                points={polyPoints(s.n, s.r, 20, 20, s.n === 4 ? -45 : -90)}
                fill={s.best ? GOLD : "rgba(139,90,43,0.25)"}
                stroke={INK}
                strokeWidth={2}
                strokeLinejoin="round"
              />
            </svg>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-base font-bold md:text-xl">{s.name}</span>
                <span className="font-num text-sm font-bold md:text-lg">{s.wall.toFixed(2)}</span>
              </div>
              <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-ink/10 md:h-3">
                <motion.div
                  className={`h-full rounded-full ${s.best ? "bg-gold" : "bg-sepia"}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${(s.wall / MAX_WALL) * 100}%` }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              </div>
              <p className="mt-1 font-num text-[11px] text-ink/80 md:text-sm">
                {s.n} sides · area ÷ wall = {(1 / s.wall).toFixed(3)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  shown,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  shown: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-2 font-num text-xs md:text-sm">
        <span className="uppercase tracking-widest text-sepia">{label}</span>
        <span className="font-bold">{shown}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        // dragging a slider must not count as a chapter swipe, and a clicker's
        // arrow keys should navigate again once the pointer lets go
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.currentTarget.blur()}
        className="mt-1 h-8 w-full cursor-pointer accent-sepia"
      />
    </label>
  );
}

function NatureChapter({ codes, onQr }: { codes: QrItem[]; onQr: () => void }) {
  const [tab, setTab] = useState<NatureTab>("sunflower");
  const [angle, setAngle] = useState(GOLDEN_ANGLE);
  const [seeds, setSeeds] = useState(300);
  const [hl, setHl] = useState(true);
  const [b, setB] = useState(GOLDEN_B);
  const [depth, setDepth] = useState(5);
  const [spread, setSpread] = useState(28);
  const [run, setRun] = useState(0);

  const params = useMemo<NatureParams>(
    () => ({ tab: tab === "honey" ? "sunflower" : tab, angle, seeds, hl, b, depth, spread }),
    [tab, angle, seeds, hl, b, depth, spread],
  );

  const delta = angle - GOLDEN_ANGLE;
  const sunMsg =
    Math.abs(delta) < 0.03
      ? "Golden angle: the seeds interleave into curved spirals counted by consecutive Fibonacci numbers (21 and 34, then 34 and 55) with no gaps."
      : Math.abs(delta) < 0.2
        ? "Nearly golden: the spirals blur and the first gaps open."
        : `Off by ${Math.abs(delta).toFixed(2)}°: the seeds lock into a few rigid arms and gaps open between them.`;

  let readout = "";
  let note = "";
  if (tab === "sunflower") {
    readout = `r = c√n · θ = n × ${angle.toFixed(2)}° · Δ ${delta >= 0 ? "+" : "−"}${Math.abs(delta).toFixed(2)}° from golden`;
    note = sunMsg;
  } else if (tab === "shell") {
    const quarter = Math.exp((b * Math.PI) / 2);
    const pitch = (Math.atan(b) * 180) / Math.PI;
    readout = `r = a·e^(bθ) · b = ${b.toFixed(3)} · radius × ${quarter.toFixed(2)} every quarter turn · pitch angle ${pitch.toFixed(1)}° everywhere`;
    note =
      "Nautilus shells and spiral galaxies keep their shape as they grow: every turn is a scaled copy of the last.";
  } else if (tab === "tree") {
    readout = `${2 ** (depth + 1) - 1} branches · angle ±${spread}° · each branch is 72% of its parent`;
    note =
      "Trees, rivers and lungs repeat one branching rule at smaller and smaller scales. The gold half is a smaller copy of the whole tree.";
  } else {
    readout = `Same cell area, least wall: ${SAVE_VS_SQUARE}% less than squares, ${SAVE_VS_TRIANGLE}% less than triangles.`;
    note = "Hales proved in 2001 that no equal-area tiling of the plane uses less wall than hexagons.";
  }

  return (
    <div className="mx-auto max-w-6xl">
      <Heading
        kicker="Chapter 6 · Patterns of the Living World"
        title="Nature in Mathematics"
        sub="From sunflower seeds to ocean shells, nature follows quiet geometric rules."
      />
      <div className="grid gap-8 md:grid-cols-5 md:items-start">
        <div className="flex flex-col gap-6 md:col-span-2">
          <Tribute
            seed={71}
            rotate={-1}
            name="Pingala"
            dates="c. 3rd–1st century BCE"
            work="Chandaḥśāstra · Matra-Meru"
          >
            Counted the rhythms that fill n beats with short (1) and long (2) syllables. The counts
            run 1, 2, 3, 5, 8, 13 … the numbers later called Fibonacci’s. Botanists meet them again
            in the seed spirals of sunflowers, pine cones and pineapples.
          </Tribute>
          <Torn seed={72} rotate={1} pad="p-4 md:p-5">
            <p className="font-num text-xs uppercase tracking-widest text-sepia md:text-sm">
              Beats → rhythms
            </p>
            <ul className="mt-2 grid grid-cols-4 gap-2 text-center">
              {MATRA.map((ways, i) => (
                <li
                  key={ways}
                  className={`rounded-md px-1 py-1 ${ways === 21 || ways === 34 ? "bg-gold/40" : ""}`}
                >
                  <span className="block font-num text-[11px] text-sepia md:text-xs">
                    {i + 1} beat{i === 0 ? "" : "s"}
                  </span>
                  <span className="block font-num text-xl font-bold md:text-2xl">{ways}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-snug md:text-base">
              End with a long syllable and n − 2 beats remain; end with a short one and n − 1 remain,
              so each count is the sum of the two before. 21 and 34 are the spiral counts marked on
              the sunflower.
            </p>
          </Torn>
        </div>

        <div className="flex flex-col gap-4 md:col-span-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a pattern">
            {NATURE_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className="chip"
                aria-pressed={tab === t.id}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
            {tab !== "honey" && (
              <button type="button" className="chip" onClick={() => setRun((r) => r + 1)}>
                ↻ Replay growth
              </button>
            )}
          </div>

          <div
            className={`relative w-full overflow-hidden rounded-lg border-2 border-ink bg-paper ${
              tab === "honey"
                ? "h-[180px] sm:h-[200px] md:h-[240px] lg:h-[280px]"
                : "h-[260px] sm:h-[300px] md:h-[340px] lg:h-[400px]"
            }`}
          >
            {tab === "honey" ? <HoneycombPanel /> : <NatureCanvas params={params} run={run} />}
          </div>

          <p
            className="font-num text-sm leading-relaxed md:text-base [overflow-wrap:anywhere]"
            aria-live="polite"
          >
            {readout}
          </p>
          <p className="text-sm font-semibold leading-snug md:text-base" aria-live="polite">
            {note}
          </p>

          {tab === "sunflower" && (
            <div className="flex flex-col gap-3">
              <Slider
                label="Angle"
                value={angle}
                min={136.5}
                max={138.5}
                step={0.01}
                shown={`${angle.toFixed(2)}°`}
                onChange={setAngle}
              />
              <Slider
                label="Seeds"
                value={seeds}
                min={50}
                max={400}
                step={1}
                shown={String(seeds)}
                onChange={setSeeds}
              />
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setAngle(GOLDEN_ANGLE)}
                >
                  Snap to 137.5°
                </button>
                <button type="button" className="chip" onClick={() => setAngle(138)}>
                  Shift +0.5°
                </button>
                <button
                  type="button"
                  className="chip"
                  aria-pressed={hl}
                  onClick={() => setHl((v) => !v)}
                >
                  Highlight spirals
                </button>
              </div>
              {hl && (
                <p className="text-xs md:text-sm">
                  Ringed seeds trace one of the 21 spirals; solid seeds trace one of the 34.
                </p>
              )}
            </div>
          )}

          {tab === "shell" && (
            <div className="flex flex-col gap-3">
              <Slider
                label="Growth factor b"
                value={b}
                min={0.1}
                max={0.4}
                step={0.001}
                shown={b.toFixed(3)}
                onChange={setB}
              />
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn btn-primary" onClick={() => setB(GOLDEN_B)}>
                  Snap to golden (0.306)
                </button>
                <button type="button" className="chip" onClick={() => setB(NAUTILUS_B)}>
                  Nautilus-like (≈ 0.175)
                </button>
              </div>
            </div>
          )}

          {tab === "tree" && (
            <div className="flex flex-col gap-3">
              <Slider
                label="Depth"
                value={depth}
                min={1}
                max={7}
                step={1}
                shown={String(depth)}
                onChange={setDepth}
              />
              <Slider
                label="Branch angle"
                value={spread}
                min={15}
                max={45}
                step={1}
                shown={`${spread}°`}
                onChange={setSpread}
              />
            </div>
          )}

          {tab === "honey" && <HoneycombStats />}

        </div>
      </div>

      {codes.length > 0 && (
        <section
          className="mt-10 rounded-xl border-2 border-ink bg-paper p-4 md:p-8"
          aria-labelledby="closing-title"
        >
          <h3
            id="closing-title"
            className="text-center font-display text-2xl font-black md:text-4xl"
          >
            Take the notebook with you
          </h3>
          <p className="mx-auto mt-1 max-w-2xl text-center text-sm md:text-lg">
            Two squares, two ways to keep exploring. Tap a code to enlarge it for the room.
          </p>
          <div className="mt-6 grid justify-items-center gap-8 sm:grid-cols-2">
            {codes.map((c) => (
              <div key={c.url} className="flex flex-col items-center gap-2 text-center">
                <button
                  type="button"
                  onClick={onQr}
                  aria-label={`Enlarge QR code: ${c.label}`}
                  className="w-[min(70vw,15rem)] rounded-lg border-2 border-ink bg-white p-3 shadow-lg md:w-[min(34vw,26rem)] md:p-4"
                >
                  <QRCodeSVG
                    value={c.url}
                    size={512}
                    level="M"
                    bgColor="#FFFFFF"
                    fgColor="#2C1E16"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </button>
                <p className="font-display text-lg font-bold md:text-2xl">{c.label}</p>
                <p className="text-sm md:text-base">{c.hint}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col items-center gap-3 text-center">
            <button type="button" className="btn btn-primary text-lg" onClick={onQr}>
              Show full-screen QR codes
            </button>
            <p className="font-display text-xl font-bold md:text-3xl">
              Happy National Mathematics Day · <span className="font-deva">धन्यवाद</span>
            </p>
          </div>
        </section>
      )}
    </div>
  );
}

/* ───────────────────── Deck shell ───────────────────── */

const slide: Variants = {
  enter: (d: number) => ({ x: d * 48, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d * -48, opacity: 0 }),
};

export default function StoryDeck() {
  const [[index, dir], setPage] = useState<[number, number]>([0, 0]);
  const [qrOpen, setQrOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [url, setUrl] = useState("");
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setUrl(window.location.origin + window.location.pathname);
  }, []);

  const go = useCallback((delta: number) => {
    setPage((prev) => {
      const next = Math.min(CHAPTERS.length - 1, Math.max(0, prev[0] + delta));
      return next === prev[0] ? prev : [next, delta > 0 ? 1 : -1];
    });
  }, []);

  const jump = useCallback((n: number) => {
    setPage((prev) => (n === prev[0] ? prev : [n, n > prev[0] ? 1 : -1]));
  }, []);

  // Keyboard: arrows and PageUp/PageDown (most conference clickers send these)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (qrOpen) return; // the modal handles its own keys
      if (e.key === "Escape") {
        setNotesOpen(false);
        return;
      }
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        go(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, qrOpen]);

  const closeQr = useCallback(() => setQrOpen(false), []);
  const qrCodes = useMemo<QrItem[]>(
    () =>
      url
        ? [
            { label: "Open The Living Notebook", hint: "Scan to explore it on your phone", url },
            { label: "Copy the Master Prompt", hint: "Scan to get the prompt behind this deck", url: PROMPT_URL },
          ]
        : [],
    [url],
  );
  const notes = NOTES[index];

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex h-dvh w-full flex-col bg-parchment text-ink">
        <header className="flex items-center justify-between gap-3 border-b-2 border-ink px-4 py-2 md:px-8 md:py-3">
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-black md:text-2xl">
              The Living Notebook
            </p>
            <p className="truncate font-num text-[11px] uppercase tracking-widest text-sepia md:text-sm">
              Chapter {index + 1} of {CHAPTERS.length} · National Mathematics Day
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              className="btn"
              aria-expanded={notesOpen}
              onClick={() => setNotesOpen((o) => !o)}
            >
              Notes
            </button>
            <button
              type="button"
              className="btn"
              aria-label="Show QR code"
              onClick={() => setQrOpen(true)}
            >
              QR
            </button>
          </div>
        </header>

        <div className="h-1 w-full bg-ink/15">
          <motion.div
            className="h-full bg-gold"
            initial={false}
            animate={{ width: `${((index + 1) / CHAPTERS.length) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>

        <div
          className="relative min-h-0 flex-1 overflow-hidden"
          onTouchStart={(e) => {
            const t = e.touches[0];
            touch.current = { x: t.clientX, y: t.clientY };
          }}
          onTouchEnd={(e) => {
            const s = touch.current;
            touch.current = null;
            if (!s) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - s.x;
            const dy = t.clientY - s.y;
            if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) go(dx < 0 ? 1 : -1);
          }}
        >
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.section
              key={index}
              custom={dir}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="slide-paper absolute inset-0 overflow-y-auto overflow-x-hidden px-4 py-5 md:px-10 md:py-8"
            >
              {index === 0 && (
                <CoverChapter url={url} onOpen={() => go(1)} onQr={() => setQrOpen(true)} />
              )}
              {index === 1 && <ZeroChapter />}
              {index === 2 && <PiChapter />}
              {index === 3 && <TaxiChapter />}
              {index === 4 && <HallChapter onQr={() => setQrOpen(true)} />}
              {index === 5 && <NatureChapter codes={qrCodes} onQr={() => setQrOpen(true)} />}
              {index === 5 && (
                <p className="mt-8 select-none text-right font-num text-[10px] tracking-wider text-sepia/60 md:text-xs min-[1700px]:hidden">
                  {WATERMARK}
                </p>
              )}
            </motion.section>
          </AnimatePresence>

          {index === 5 && (
            <p className="pointer-events-none absolute bottom-2 right-6 z-10 hidden select-none text-right font-num text-xs tracking-wider text-sepia/60 min-[1700px]:block">
              {WATERMARK}
            </p>
          )}

          <AnimatePresence>
            {notesOpen && (
              <motion.aside
                aria-label="Teacher notes and sources"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="absolute inset-x-0 bottom-0 z-30 max-h-[78%] overflow-y-auto border-t-4 border-ink bg-paper px-4 py-4 shadow-[0_-12px_30px_rgba(44,30,22,0.25)] md:px-10 md:py-6"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-bold md:text-2xl">
                    Teacher notes &amp; sources
                  </h2>
                  <button type="button" className="btn" onClick={() => setNotesOpen(false)}>
                    Close
                  </button>
                </div>
                <div className="grid gap-5 text-sm leading-relaxed md:grid-cols-3 md:text-base">
                  <section>
                    <h3 className="mb-1 font-num text-xs uppercase tracking-widest text-sepia md:text-sm">
                      Key facts
                    </h3>
                    <ul className="list-disc space-y-2 pl-5">
                      {notes.facts.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </section>
                  <section>
                    <h3 className="mb-1 font-num text-xs uppercase tracking-widest text-sepia md:text-sm">
                      Handle with care
                    </h3>
                    <ul className="list-disc space-y-2 pl-5">
                      {notes.care.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </section>
                  <section>
                    <h3 className="mb-1 font-num text-xs uppercase tracking-widest text-sepia md:text-sm">
                      Sources
                    </h3>
                    <ul className="list-disc space-y-2 pl-5">
                      {notes.sources.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </section>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>

        <footer className="flex items-center justify-between gap-1 border-t-2 border-ink px-2 py-2 sm:gap-2 sm:px-3 md:px-8 md:py-3">
          <button
            type="button"
            className="btn w-10 min-w-0 px-0 sm:w-auto sm:min-w-11 sm:px-3"
            onClick={() => go(-1)}
            disabled={index === 0}
            aria-label="Previous chapter"
          >
            <span aria-hidden>←</span>
            <span className="hidden sm:inline">Back</span>
          </button>
          <nav aria-label="Chapters" className="flex items-center gap-1 sm:gap-1.5 md:gap-2">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                className="chip w-8 min-w-0 px-0 md:w-auto md:min-w-10 md:px-3"
                aria-current={i === index ? "page" : undefined}
                aria-label={`Chapter ${i + 1}: ${c.short}`}
                onClick={() => jump(i)}
              >
                <span className="md:hidden">{i + 1}</span>
                <span className="hidden md:inline">{c.short}</span>
              </button>
            ))}
          </nav>
          <button
            type="button"
            className="btn btn-primary w-10 min-w-0 px-0 sm:w-auto sm:min-w-11 sm:px-3"
            onClick={() => go(1)}
            disabled={index === CHAPTERS.length - 1}
            aria-label="Next chapter"
          >
            <span className="hidden sm:inline">Next</span>
            <span aria-hidden>→</span>
          </button>
        </footer>
      </div>

      <QrModal open={qrOpen} codes={qrCodes} onClose={closeQr} />
    </MotionConfig>
  );
}

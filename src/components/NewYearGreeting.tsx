import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PartyPopper } from "lucide-react";
import { Reveal } from "./Reveal";
import { ShareButtons } from "./ShareButtons";

// Seasonal homepage greeting. It shows automatically until SHOW_UNTIL
// (end of January 2027, Tanzania time) and then disappears on its own.
// The post itself stays on the News page.
const SHOW_UNTIL = new Date("2027-02-01T00:00:00+03:00");
const POST_PATH = "/news/happy-new-year-2027";

export function NewYearGreeting() {
  if (Date.now() >= SHOW_UNTIL.getTime()) return null;

  return (
    <section id="new-year" className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.18),transparent_60%)]" />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="mx-auto max-w-md overflow-hidden rounded-3xl shadow-2xl ring-1 ring-amber-300/40">
            <Image
              src="/images/news/new-year-2027-poster.webp"
              alt="Happy New Year 2027 – Tanzania Perfusionists wanawatakia Happy New Year. Tanzanian perfusionists together in the cardiac theatre."
              width={1200}
              height={1600}
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="h-auto w-full"
              priority
            />
          </div>
        </Reveal>
        <Reveal>
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-amber-300">
              <PartyPopper className="h-4 w-4" /> Heri ya Mwaka Mpya
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              Happy New Year <span className="text-amber-300">2027</span>!
            </h2>
            <p className="mt-5 text-lg text-white/80">
              Tanzania Perfusionists wish all our colleagues, students, patients, families and friends a happy,
              healthy and blessed New Year.
            </p>
            <p className="mt-3 text-lg text-white/80">
              Tanzania Perfusionists wanawatakia Heri ya Mwaka Mpya 2027, wenye amani, afya njema na mafanikio. 🇹🇿❤️
            </p>
            <div className="mt-8 [&_.chip]:!bg-white/10 [&_.chip]:!text-white [&_span]:!text-white/70">
              <ShareButtons title="Happy New Year 2027 from Tanzania Perfusionists! 🎉🇹🇿" path={POST_PATH} />
            </div>
            <Link href={POST_PATH} className="mt-6 inline-flex items-center gap-2 font-semibold text-amber-300 hover:text-amber-200">
              Open the greeting <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

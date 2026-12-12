import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BrainCircuit, Code2, Sprout, Workflow } from "lucide-react";
import { PostCard } from "@/components/news/PostCard";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadges } from "@/components/ui/StatusBadge";
import { CmsImage } from "@/components/media/CmsImage";
import { products as builtInProducts } from "@/content/products";
import { publicationTopics, siteConfig } from "@/config/site";
import { getFeaturedPosts, getPublicCategories, listPublishedPosts } from "@/lib/cms/public";
import { getPublishedApps } from "@/lib/apps/public";
import { getAllProducts } from "@/lib/cms/entries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Ntinginya Tech | Technology, Software & Digital Solutions" },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Ntinginya Tech | Technology, Software & Digital Solutions",
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    title: "Ntinginya Tech | Technology, Software & Digital Solutions",
    description: siteConfig.description,
  },
};

export default async function HomePage() {
  const [featured, latest, categories, apps, allProducts] = await Promise.all([
    getFeaturedPosts(3),
    listPublishedPosts({ page: 1, pageSize: 3 }),
    getPublicCategories(),
    getPublishedApps(3),
    getAllProducts(builtInProducts),
  ]);
  const lifeOs = allProducts.find((product) => product.slug === "personal-life-os");
  const businessOs = allProducts.find((product) => product.slug === "business-manager");
  const agroConnect = allProducts.find((product) => product.slug === "agriculture-platform");
  const topicArticles = await Promise.all(
    publicationTopics.map(async (topic) => {
      const category = categories.find((item) => item.slug === topic.slug);
      if (!category) return { topic, posts: [] };
      const result = await listPublishedPosts({ categoryId: category.id, page: 1, pageSize: 3 });
      return { topic, posts: result.posts };
    }),
  );

  return (
    <>
      <section className="home-hero relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden bg-deep text-white">
        <div className="home-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_0.9fr] lg:gap-14 lg:py-24">
          <div className="home-hero-copy max-w-3xl">
            <p className="flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-maize-300 sm:text-sm">
              <span aria-hidden="true" className="h-px w-8 bg-maize-300" />
              Built in Tanzania. Made for what&apos;s next.
            </p>
            <h1 className="mt-6 max-w-4xl font-sans text-[2.8rem] font-semibold leading-[0.98] tracking-[-0.055em] text-balance sm:text-6xl lg:text-[5.15rem]">
              Technology that moves <span className="text-maize-300">life forward.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
              We design thoughtful software, intelligent platforms and digital experiences for people, businesses and
              the systems that sustain us.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#products" variant="maize" size="lg" className="group gap-2">
                Explore our products
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline-light" size="lg">Let&apos;s build together</ButtonLink>
            </div>
            <p className="mt-8 font-sans text-sm text-white/55">People-first technology. African perspective. Global ambition.</p>
          </div>

          <div className="home-hero-art relative mx-auto aspect-[1.05] w-full max-w-[38rem]" aria-hidden="true">
            <svg className="home-hero-artwork absolute inset-0 h-full w-full" viewBox="0 0 640 600" fill="none">
              <defs>
                <linearGradient id="glass-front" x1="221" y1="170" x2="412" y2="438" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#DCEEE2" stopOpacity=".34" />
                  <stop offset="1" stopColor="#3A9A62" stopOpacity=".08" />
                </linearGradient>
                <linearGradient id="glass-side" x1="429" y1="178" x2="495" y2="427" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FAD25C" stopOpacity=".32" />
                  <stop offset="1" stopColor="#FAD25C" stopOpacity=".02" />
                </linearGradient>
                <linearGradient id="glass-top" x1="298" y1="123" x2="424" y2="216" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fff" stopOpacity=".58" />
                  <stop offset="1" stopColor="#9AD3B0" stopOpacity=".12" />
                </linearGradient>
                <radialGradient id="art-light" cx="0" cy="0" r="1" gradientTransform="matrix(0 240 -240 0 344 269)" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F5B700" stopOpacity=".28" />
                  <stop offset="1" stopColor="#F5B700" stopOpacity="0" />
                </radialGradient>
                <filter id="art-shadow" x="162" y="105" width="370" height="424" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
                  <feGaussianBlur stdDeviation="22" />
                </filter>
              </defs>
              <ellipse cx="344" cy="272" fill="url(#art-light)" rx="225" ry="230" />
              <g opacity=".38" stroke="#9AD3B0">
                <path d="M37 388c78-64 132-77 205-70 78 7 110 49 184 40 56-7 104-42 177-83" />
                <path d="M24 414c84-64 143-75 219-67 77 8 113 47 183 39 61-7 115-41 190-85" />
                <path d="M13 442c92-70 152-79 235-70 76 8 113 46 184 37 63-8 118-43 195-88" />
                <path d="M6 471c96-72 162-81 247-71 77 9 115 45 185 36 65-8 123-43 198-87" />
                <path d="M15 501c95-71 165-79 250-68 75 10 114 44 185 33 65-10 118-45 188-85" />
                <path d="M43 529c84-64 153-71 232-62 72 9 116 41 181 30 55-9 102-34 160-67" />
              </g>
              <g opacity=".28" stroke="#FAD25C">
                <path d="M95 192c51-55 113-90 183-102 75-14 145 5 205 52" />
                <path d="M82 220c56-60 123-97 199-110 83-15 158 6 221 57" />
                <path d="M74 251c61-63 132-101 215-115 89-15 166 8 229 64" />
              </g>
              <ellipse cx="350" cy="443" fill="#0A2A30" fillOpacity=".7" filter="url(#art-shadow)" rx="143" ry="35" />
              <path d="M231 183 341 119l153 75-112 66-151-77Z" fill="url(#glass-top)" stroke="#DCEEE2" strokeOpacity=".7" />
              <path d="m231 183 151 77v201l-151-85V183Z" fill="url(#glass-front)" stroke="#DCEEE2" strokeOpacity=".55" />
              <path d="m382 260 112-66v205l-112 62V260Z" fill="url(#glass-side)" stroke="#FAD25C" strokeOpacity=".48" />
              <path d="m259 204 95-55 104 52-96 56-103-53Z" stroke="#fff" strokeOpacity=".48" />
              <path d="m258 231 102 53v143l-102-58V231Z" fill="#0A2A30" fillOpacity=".25" stroke="#DCEEE2" strokeOpacity=".28" />
              <path d="M278 342c14-35 31-54 50-54 17 0 27 16 41 14 12-2 23-19 38-42" stroke="#FAD25C" strokeWidth="2" />
              <circle cx="278" cy="342" r="4" fill="#FAD25C" />
              <circle cx="328" cy="288" r="4" fill="#FAD25C" />
              <circle cx="369" cy="302" r="4" fill="#FAD25C" />
              <circle cx="407" cy="260" r="4" fill="#FAD25C" />
              <path d="M408 186v-32l29-17v33" stroke="#FAD25C" strokeOpacity=".75" />
              <circle cx="438" cy="164" r="3" fill="#FAD25C" />
              <path d="m192 281-30-17m30 17 29-17m-29 17v34" stroke="#9AD3B0" strokeOpacity=".75" />
              <circle cx="161" cy="263" r="4" fill="#9AD3B0" />
              <circle cx="221" cy="264" r="4" fill="#9AD3B0" />
              <circle cx="192" cy="317" r="4" fill="#9AD3B0" />
              <rect x="83" y="122" width="94" height="48" rx="12" fill="#0A2A30" fillOpacity=".76" stroke="#fff" strokeOpacity=".16" />
              <circle cx="102" cy="146" r="5" fill="#9AD3B0" />
              <path d="M116 142h43M116 151h28" stroke="#fff" strokeOpacity=".48" strokeLinecap="round" />
              <rect x="437" y="421" width="113" height="57" rx="14" fill="#0A2A30" fillOpacity=".82" stroke="#fff" strokeOpacity=".18" />
              <path d="M455 458v-13m14 13v-23m14 23v-18m14 18v-29m14 29v-16" stroke="#FAD25C" strokeLinecap="round" strokeWidth="3" />
              <rect x="94" y="402" width="105" height="54" rx="14" fill="#0A2A30" fillOpacity=".76" stroke="#fff" strokeOpacity=".16" />
              <path d="M116 430c8-9 16-9 24 0 8 9 16 9 24 0" stroke="#9AD3B0" strokeLinecap="round" strokeWidth="2" />
              <circle cx="116" cy="430" r="3" fill="#9AD3B0" />
              <circle cx="164" cy="430" r="3" fill="#9AD3B0" />
              <circle cx="320" cy="95" r="3" fill="#FAD25C" />
              <circle cx="505" cy="300" r="3" fill="#9AD3B0" />
              <circle cx="137" cy="343" r="2" fill="#FAD25C" />
            </svg>
            <div className="home-hero-art-caption">
              <span className="home-hero-live-dot" />
              <span>Ideas, connected to impact</span>
            </div>
            <div className="home-hero-art-index font-sans">01—03 <span>Systems for a changing world</span></div>
          </div>
        </Container>
        <a href="#innovation" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/45 transition-colors hover:text-white/80 lg:flex">
          Discover what we do <span aria-hidden="true" className="h-8 w-px bg-white/25" />
        </a>
      </section>

      <Section tone="paper" id="innovation" spacing="loose" className="overflow-hidden">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div className="reveal max-w-xl">
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.16em] text-field-800">Innovation, with intention</p>
            <h2 className="mt-4 font-sans text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-balance sm:text-5xl">
              The future isn&apos;t a feature. It&apos;s what we make possible.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-deep/75">
              We explore how AI and emerging technology can solve practical problems—pairing bold ideas with local
              context, responsible design and a focus on outcomes that matter.
            </p>
            <Link href="/innovation" className="mt-7 inline-flex min-h-11 items-center gap-2 font-sans font-semibold text-field-800 underline underline-offset-4">
              Explore our innovation work <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="reveal rounded-2xl border border-deep/10 bg-white p-6 shadow-card sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-deep text-maize-300">
                <BrainCircuit aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-7 font-sans text-xl font-semibold">Human-centred AI</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-deep/70">
                Intelligent tools should make work clearer and more capable—not less human.
              </p>
            </article>
            <article className="reveal rounded-2xl border border-deep/10 bg-white p-6 shadow-card sm:mt-12 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-field-100 text-field-800">
                <Sprout aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-7 font-sans text-xl font-semibold">Technology for agriculture</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-deep/70">
                Connecting knowledge, technology and opportunity across agriculture and livestock.
              </p>
            </article>
            <article className="reveal rounded-2xl border border-deep/10 bg-white p-6 shadow-card sm:-mt-4 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-maize-300/30 text-deep">
                <Workflow aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-7 font-sans text-xl font-semibold">Useful by design</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-deep/70">
                Every experience starts with real people, real constraints and a problem worth solving.
              </p>
            </article>
            <div className="reveal flex min-h-48 flex-col justify-between rounded-2xl bg-deep p-6 text-white sm:mt-8 sm:p-8">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.17em] text-maize-300">Our point of view</p>
              <p className="font-sans text-2xl font-medium leading-snug tracking-tight">
                Progress is better when it reaches everyone.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="mist" id="products" spacing="loose">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            title="A portfolio for everyday progress."
            description="Purpose-built platforms for personal life, ambitious businesses and a more connected agricultural future."
          />
          <Link href="/products" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-sans font-semibold underline underline-offset-4">
            All products <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-5 lg:grid-cols-3">
          <li className="reveal flex">
            <article className="home-product-card home-product-life flex w-full flex-col overflow-hidden rounded-2xl border border-deep/10 bg-white">
              <div className="home-product-art home-product-art-life relative flex h-48 items-center justify-center overflow-hidden p-6">
                <div className="home-life-window">
                  <span className="home-life-window-dot" />
                  <span className="home-life-window-line" />
                  <span className="home-life-window-line short" />
                  <span className="home-life-window-check">✓</span>
                </div>
                <span className="home-product-art-label">Make room for what matters</span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.13em] text-field-800">Personal productivity</p>
                  <StatusBadges statuses={lifeOs?.badges ?? ["future"]} />
                </div>
                <h3 className="mt-4 font-sans text-2xl font-semibold tracking-tight">Ntinginya Life OS</h3>
                <p className="mt-3 flex-1 text-[0.98rem] leading-relaxed text-deep/75">
                  A home for daily plans, personal finances, habits and the goals you&apos;re working towards.
                </p>
                <Link href="/products/personal-life-os" className="mt-6 inline-flex min-h-11 items-center gap-2 font-sans font-semibold">
                  Discover Life OS <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </li>
          <li className="reveal flex">
            <article className="home-product-card home-product-business flex w-full flex-col overflow-hidden rounded-2xl border border-deep/10 bg-white">
              <div className="home-product-art home-product-art-business relative flex h-48 items-center justify-center overflow-hidden p-6">
                <div className="home-business-dashboard">
                  <div className="home-business-dash-top"><span /><span /><span /></div>
                  <div className="home-business-dash-bars"><i /><i /><i /><i /><i /><i /><i /></div>
                  <div className="home-business-dash-label">Business, in view</div>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.13em] text-field-800">Business operations</p>
                  <span className="flex flex-wrap gap-1.5">                  <StatusBadges statuses={businessOs?.badges ?? ["future"]} /></span>
                </div>
                <h3 className="mt-4 font-sans text-2xl font-semibold tracking-tight">Ntinginya Business OS</h3>
                <p className="mt-3 flex-1 text-[0.98rem] leading-relaxed text-deep/75">
                  A clearer way for growing businesses to manage products, stock, sales, customers and expenses.
                </p>
                <Link href="/products/business-manager" className="mt-6 inline-flex min-h-11 items-center gap-2 font-sans font-semibold">
                  Follow its progress <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </li>
          <li className="reveal flex">
            <article className="home-product-card home-product-agro flex w-full flex-col overflow-hidden rounded-2xl border border-deep/10 bg-white">
              <div className="home-product-art home-product-art-agro relative flex h-48 items-center justify-center overflow-hidden p-6">
                <div className="home-agro-mark"><span /><span /><span /></div>
                <span className="home-product-art-label">Rooted in possibility</span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.13em] text-field-800">Agriculture &amp; livestock</p>
                  <StatusBadges statuses={agroConnect?.badges ?? ["future"]} />
                </div>
                <h3 className="mt-4 font-sans text-2xl font-semibold tracking-tight">Ntinginya Agro Connect</h3>
                <p className="mt-3 flex-1 text-[0.98rem] leading-relaxed text-deep/75">
                  A future platform concept to bring farm records, trusted knowledge and support closer together.
                </p>
                <Link href="/products/agriculture-platform" className="mt-6 inline-flex min-h-11 items-center gap-2 font-sans font-semibold">
                  Explore the concept <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </li>
        </ul>
        <p className="mt-5 text-sm text-deep/60">Availability is shown on each product. Proposed concepts are not launched and may change.</p>
      </Section>

      <Section tone="paper" id="capabilities" spacing="loose">
        <SectionHeading
          title="From first sketch to systems that scale."
          description="We bring product thinking and technical craft together to turn complex needs into useful, dependable digital experiences."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="reveal group rounded-2xl border border-deep/10 bg-mist p-7 sm:p-10">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-deep text-maize-300">
              <Code2 aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
            </span>
            <p className="mt-8 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-field-800">01 / Software engineering</p>
            <h3 className="mt-3 max-w-lg font-sans text-3xl font-semibold leading-tight tracking-[-0.03em]">Strong foundations. Thoughtful details.</h3>
            <p className="mt-4 max-w-xl leading-relaxed text-deep/75">
              Product engineering, web and mobile applications, business systems and platform architecture—shaped around the people who use them.
            </p>
            <Link href="/solutions" className="mt-7 inline-flex min-h-11 items-center gap-2 font-sans font-semibold group-hover:text-field-800">
              Explore our capabilities <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </article>
          <article className="reveal group rounded-2xl border border-deep/10 bg-deep p-7 text-white sm:p-10">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-maize-300">
              <Workflow aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
            </span>
            <p className="mt-8 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-maize-300">02 / Digital solutions</p>
            <h3 className="mt-3 max-w-lg font-sans text-3xl font-semibold leading-tight tracking-[-0.03em]">Make change work in the real world.</h3>
            <p className="mt-4 max-w-xl leading-relaxed text-white/70">
              Digital transformation, practical AI, business process tools and agriculture technology designed to meet the moment—and keep evolving.
            </p>
            <Link href="/solutions" className="mt-7 inline-flex min-h-11 items-center gap-2 font-sans font-semibold text-white underline underline-offset-4">
              Find a solution <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </article>
        </div>
      </Section>

      <section className="home-vision relative isolate overflow-hidden bg-deep py-20 text-white sm:py-28 lg:py-36" id="vision">
        <div className="home-vision-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative">
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-maize-300">A vision for possibility</p>
            <h2 className="mt-6 font-sans text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl">
              Build from here. <span className="text-white/50">Belong everywhere.</span>
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">
              We believe the next chapter of technology will be shaped by people who understand their communities and
              imagine beyond them. We&apos;re here to help make that future real.
            </p>
            <Link href="/about" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/30 px-5 py-3 font-sans font-semibold transition-colors hover:border-white hover:bg-white hover:text-deep">
              Get to know us <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-3 border-y border-white/15 py-6 text-center sm:mt-20 sm:py-8">
            <p className="px-2 font-sans text-xs font-medium uppercase tracking-[0.12em] text-white/65 sm:text-sm">Grounded in Tanzania</p>
            <p className="border-x border-white/15 px-2 font-sans text-xs font-medium uppercase tracking-[0.12em] text-white/65 sm:text-sm">Built with purpose</p>
            <p className="px-2 font-sans text-xs font-medium uppercase tracking-[0.12em] text-white/65 sm:text-sm">Open to possibility</p>
          </div>
        </Container>
      </section>

      <Section tone="paper" id="topics">
        <SectionHeading
          title="Ideas you can put to work"
          description="Explore practical information across the tools, decisions and opportunities shaping everyday life and business."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {publicationTopics.map((topic) => (
            <li key={topic.slug}>
              <Link
                href={topic.href}
                className="group flex h-full min-h-36 flex-col rounded-xl border border-deep/15 bg-white p-5 transition-colors hover:border-field-700"
              >
                <span className="font-sans text-lg font-semibold">{topic.label}</span>
                <span className="mt-2 text-sm leading-relaxed text-deep/75">{topic.description}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 font-sans text-sm font-semibold text-field-800">
                  Browse articles <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {apps.length ? (
        <Section tone="mist" id="featured-apps" spacing="tight">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              title="Featured Apps"
              description="Discover practical applications built and published by Ntinginya Tech."
            />
            <Link href="/apps" className="inline-flex min-h-11 items-center gap-2 font-sans font-semibold underline underline-offset-4">
              Explore all apps <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {apps.map((app) => (
              <li key={app.id} className="flex">
                <article className="flex w-full flex-col rounded-2xl border border-deep/15 bg-white p-6">
                  <div className="flex items-center gap-4">
                    {app.icon_url ? (
                      <CmsImage src={app.icon_url} alt="" width={56} height={56} sizes="56px" className="h-14 w-14 rounded-xl object-cover" />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-mist font-sans text-xl font-bold">
                        {app.name.slice(0, 1)}
                      </div>
                    )}
                    <div>
                      <h3 className="font-sans text-lg font-semibold">{app.name}</h3>
                      <p className="text-sm text-deep/60">Version {app.latestRelease.version}</p>
                    </div>
                  </div>

                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-deep/75">
                    {app.description || "Explore this application from Ntinginya Tech."}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    <a
                      href={`/api/apps/${app.latestRelease.id}/download`}
                      className="inline-flex min-h-11 items-center justify-center rounded-lg bg-deep px-4 text-sm font-semibold text-white transition hover:bg-field-800"
                    >
                      Download APK
                    </a>
                    <Link href={`/apps/${app.slug}`} className="text-sm font-semibold underline underline-offset-4">
                      Details
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {featured.length ? (
        <Section tone="mist" id="editors-picks" spacing="tight">
          <SectionHeading
            title="Editor's picks"
            description="Articles selected by the Ntinginya Tech team. This is an editorial selection, not a ranking by traffic."
          />
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {featured.map((post) => (
              <li key={post.id} className="flex"><div className="w-full"><PostCard post={post} as="h3" /></div></li>
            ))}
          </ul>
        </Section>
      ) : null}

      {latest.posts.length ? (
        <Section tone={featured.length ? "paper" : "mist"} id="latest-articles" spacing="tight">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading title="Latest articles" description="New reporting and practical explainers from our publication." />
            <Link href="/news" className="inline-flex min-h-11 items-center gap-2 font-sans font-semibold underline underline-offset-4">
              All articles <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {latest.posts.map((post) => (
              <li key={post.id} className="flex"><div className="w-full"><PostCard post={post} as="h3" /></div></li>
            ))}
          </ul>
        </Section>
      ) : null}

      {topicArticles.map(({ topic, posts }) =>
        posts.length ? (
          <Section key={topic.slug} tone="paper" id={topic.slug} spacing="tight">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading title={topic.label} description={topic.description} />
              <Link href={topic.href} className="inline-flex min-h-11 items-center gap-2 font-sans font-semibold underline underline-offset-4">
                More in {topic.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {posts.map((post) => (
                <li key={post.id} className="flex"><div className="w-full"><PostCard post={post} as="h3" /></div></li>
              ))}
            </ul>
          </Section>
        ) : null,
      )}

      <Section tone="deep" id="editorial-approach" spacing="tight">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-3xl">
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.1em] text-maize-400">Our approach</p>
            <h2 className="mt-3 font-sans text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Useful information, handled with care.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              We aim to explain the facts, make sources clear and review AI-assisted drafts before publication. Articles
              about money and online work are informational—not guarantees or individual financial advice.
            </p>
          </div>
          <ButtonLink href="/editorial-standards" variant="maize" size="lg">Read our standards</ButtonLink>
        </div>
      </Section>

      <CTASection
        title="Have a question, idea or responsible partnership enquiry?"
        text="Get in touch with the Ntinginya Tech team about feedback, article suggestions or advertising and sponsorship enquiries."
        ctaLabel="Contact Ntinginya Tech"
      />
    </>
  );
}

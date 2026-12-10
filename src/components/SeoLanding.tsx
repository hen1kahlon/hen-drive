import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Phone, MessageCircle, Check, Star, ChevronDown, MapPin,
  Trophy, ArrowLeft, Shield, GraduationCap, Bike, Car, Send, X,
} from "lucide-react";
import { useSiteSettings, waUrl } from "@/lib/site-settings";
import { supabase } from "@/integrations/supabase/client";
import { LegalLinks } from "@/components/LegalPage";
import { TikTokRow } from "@/components/TikTokEmbed";

export type SeoFaq = { q: string; a: string };
export type SeoReview = { name: string; text: string; type: string };
export type RelatedLink = { to: string; title: string };

export type SeoLandingProps = {
  eyebrow: string;
  h1Lead: string;
  h1Highlight: string;
  intro: string;
  highlights: { icon: "bike" | "car" | "shield" | "grad" | "trophy"; title: string; body: string }[];
  faqs: SeoFaq[];
  reviews: SeoReview[];
  reviewLicenseTypes?: string[];
  videos?: { id: string; title: string }[];
  photo?: { src: string; alt: string; caption: string };
  related: RelatedLink[];
  waMessage: string;
  ctaSubline: string;
  slug?: string;
  /** City / area shown on the page. Defaults to Ashkelon. */
  area?: string;
  licenseTiers?: { code: string; title: string; image: string; body: string; transmission?: string; waMessage?: string }[];
};

const ICONS = {
  bike: Bike, car: Car, shield: Shield, grad: GraduationCap, trophy: Trophy,
} as const;

export default function SeoLanding(initial: SeoLandingProps) {
  const [props, setProps] = useState(initial);
  useEffect(() => {
    if (!initial.slug) return;
    let cancelled = false;
    (async () => {
      const { data } = await supabase.from("landing_pages").select("hero, highlights, reviews, faqs, related").eq("slug", initial.slug!).eq("is_active", true).maybeSingle();
      if (cancelled || !data) return;
      const row = data as any;
      const hero = (row.hero ?? {}) as Partial<SeoLandingProps>;
      setProps((p) => ({
        ...p,
        eyebrow: hero.eyebrow || p.eyebrow,
        h1Lead: hero.h1Lead || p.h1Lead,
        h1Highlight: hero.h1Highlight || p.h1Highlight,
        intro: hero.intro || p.intro,
        ctaSubline: hero.ctaSubline || p.ctaSubline,
        waMessage: hero.waMessage || p.waMessage,
        highlights: Array.isArray(row.highlights) && row.highlights.length ? (row.highlights as SeoLandingProps["highlights"]) : p.highlights,
        reviews: Array.isArray(row.reviews) && row.reviews.length ? (row.reviews as SeoReview[]) : p.reviews,
        faqs: Array.isArray(row.faqs) && row.faqs.length ? (row.faqs as SeoFaq[]) : p.faqs,
        related: Array.isArray(row.related) && row.related.length ? (row.related as RelatedLink[]) : p.related,
      }));
    })();
    return () => { cancelled = true; };
  }, [initial.slug]);
  useEffect(() => {
    const types = initial.reviewLicenseTypes;
    if (!types || types.length === 0) return;
    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from("reviews")
        .select("full_name, content, license_type")
        .eq("status", "approved")
        .in("license_type", types)
        .order("created_at", { ascending: false })
        .limit(6);
      if (cancelled || !data || data.length === 0) return;
      const real: SeoReview[] = data.map((r) => {
        const text = String(r.content ?? "").replace(/\s+/g, " ").trim();
        return {
          name: String(r.full_name ?? ""),
          type: r.license_type === "B" ? "רכב B" : `אופנוע ${r.license_type}`,
          text: text.length > 220 ? `${text.slice(0, 217)}…` : text,
        };
      });
      setProps((p) => ({ ...p, reviews: [...real, ...p.reviews] }));
    })();
    return () => { cancelled = true; };
  }, [initial.reviewLicenseTypes?.join(",")]);
  const s = useSiteSettings();
  const wa = waUrl(s, props.waMessage);
  const tel = `tel:${s.contact.phone}`;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      {/* Top nav */}
      <header className="sticky top-0 z-40 bg-background/95 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-sm">
            <ArrowLeft size={16} /> חזרה לאתר
          </Link>
          <a href={wa} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-4 py-2 text-xs font-bold">
            <MessageCircle size={14} /> וואטסאפ
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-4 pt-10 pb-12 sm:pt-16 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[oklch(0.16_0.04_255)] via-background to-background" />
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-primary mb-3">
            {props.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black leading-tight">
            {props.h1Lead}{" "}
            <span className="bg-gradient-to-l from-[oklch(0.75_0.18_255)] to-[oklch(0.65_0.22_220)] bg-clip-text text-transparent">
              {props.h1Highlight}
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            {props.intro}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-6 py-3 text-sm font-bold shadow-[0_10px_30px_-10px_rgba(37,211,102,0.7)]">
              <MessageCircle size={18} /> שלחו וואטסאפ עכשיו
            </a>
            <a href={tel}
               className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold">
              <Phone size={18} /> {s.contact.phone_display}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><MapPin size={12} /> {props.area ?? "אשקלון"} והסביבה</span>
            <span className="inline-flex items-center gap-1"><Star size={12} className="fill-[#FBBC04] text-[#FBBC04]" /> מומלץ בגוגל ובאיזי</span>
            <span className="inline-flex items-center gap-1"><Trophy size={12} /> 95% טסט ראשון</span>
          </div>
        </div>
      </section>

      {initial.photo && (
        <section className="px-4 pb-10 sm:pb-14">
          <figure className="max-w-5xl mx-auto overflow-hidden rounded-3xl border border-white/10 shadow-card">
            <img src={initial.photo.src} alt={initial.photo.alt} width={1080} height={730} loading="eager" decoding="async"
                 className="w-full h-auto object-cover" />
            <figcaption className="bg-white/[0.03] px-4 py-3 text-center text-sm font-bold">{initial.photo.caption}</figcaption>
          </figure>
        </section>
      )}

      {props.licenseTiers && props.licenseTiers.length > 0 && (
        <section className="px-4 py-10 sm:py-14 border-y border-white/5 bg-white/[0.015]">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black text-center mb-2">דרגות רישיון אופנוע</h2>
            <p className="text-center text-sm text-muted-foreground mb-8">
              A, A1 ו־A2 – לכל דרגה הסבר, תמונה ופתיחת שיחה ישירה בוואטסאפ
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {props.licenseTiers.map((t) => (
                <article key={t.code} className="rounded-2xl border border-white/10 bg-background overflow-hidden flex flex-col">
                  <img src={t.image} alt={t.title} loading="eager" decoding="async" width={640} height={360}
                       className="w-full aspect-[16/9] object-contain bg-white/[0.04] p-3" />
                  <div className="p-5 flex flex-col gap-3 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center min-w-10 h-7 px-2 rounded-md bg-primary/15 text-primary text-xs font-black tracking-wider">{t.code}</span>
                      <h3 className="font-bold text-base">{t.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{t.body}</p>
                    {t.transmission && (
                      <p className="text-xs font-bold text-foreground/80">{t.transmission}</p>
                    )}
                    <a href={waUrl(s, t.waMessage || props.waMessage)} target="_blank" rel="noopener noreferrer"
                       className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white px-4 py-2.5 text-xs font-bold">
                      <MessageCircle size={14} /> וואטסאפ על {t.code}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Highlights */}
      <section className="px-4 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {props.highlights.map((h, i) => {
            const Icon = ICONS[h.icon];
            return (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="w-10 h-10 rounded-xl bg-primary/15 grid place-items-center mb-3">
                  <Icon size={20} className="text-primary" />
                </div>
                <h3 className="font-bold mb-1">{h.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{h.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {initial.videos && initial.videos.length > 0 && (
        <section className="px-4 py-10 sm:py-14">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black text-center mb-6">ככה זה נראה בשיעורים</h2>
            <TikTokRow videos={initial.videos} />
          </div>
        </section>
      )}

      {/* Reviews */}
      {props.reviews.length > 0 && (
      <section className="px-4 py-10 sm:py-14 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto">
          <div className="mx-auto mb-6 max-w-lg rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-1" aria-label="המלצות תלמידים">
              {[...Array(5)].map((_, k) => (
                <Star key={k} size={18} className="fill-[oklch(0.82_0.17_85)] text-[oklch(0.82_0.17_85)]" />
              ))}
            </div>
          <p className="text-xs text-muted-foreground">מומלץ בגוגל ובאיזי · מורה נהיגה ב{props.area ?? "אשקלון"}</p>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-center mb-2">המלצות תלמידים</h2>
          <p className="text-center text-sm text-muted-foreground mb-8">
            סיפורי הצלחה אמיתיים מ{props.area ?? "אשקלון"} והסביבה
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {props.reviews.map((r, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-background p-5 shadow-card">
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, k) => (
                    <Star key={k} size={14} className="fill-[oklch(0.82_0.17_85)] text-[oklch(0.82_0.17_85)]" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-3">{r.text}</p>
                <p className="text-xs font-bold text-muted-foreground">{r.name} · {r.type}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a href={wa} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center justify-center gap-2 rounded-full bg-[oklch(0.74_0.18_145)] text-white px-6 py-3 text-sm font-bold shadow-card">
              <MessageCircle size={18} /> גם אני רוצה לעבור טסט ראשון
            </a>
          </div>
        </div>
      </section>
      )}

      {/* FAQ */}
      <section className="px-4 py-10 sm:py-14">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-center mb-8">שאלות נפוצות</h2>
          <div className="space-y-2">
            {props.faqs.map((f, i) => (
              <div key={i} className="rounded-xl border border-white/10 overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full text-right px-4 py-3 flex items-center justify-between gap-3 bg-white/[0.03] hover:bg-white/[0.05] transition">
                  <span className="font-bold text-sm">{f.q}</span>
                  <ChevronDown size={16} className={`shrink-0 transition ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && (
                  <div className="px-4 py-3 text-sm text-muted-foreground leading-relaxed">
                    {f.a.split('\n').map((line, i) => (
                      <span key={i}>{line}<br /></span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-gradient-to-br from-[oklch(0.18_0.04_255)] to-[oklch(0.10_0.02_140)] p-6 sm:p-10 text-center">
          <Check size={32} className="mx-auto text-[#25D366] mb-3" />
          <h2 className="text-2xl sm:text-3xl font-black mb-2">{props.ctaSubline}</h2>
          <p className="text-sm text-muted-foreground mb-6">
            התקשרו או שלחו וואטסאפ לקבלת פרטים ושיריון מקום לשיעור ניסיון ב{props.area ?? "אשקלון"}.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-6 py-3 text-sm font-bold">
              <MessageCircle size={18} /> שלחו וואטסאפ
            </a>
            <a href={tel}
               className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold">
              <Phone size={18} /> {s.contact.phone_display}
            </a>
          </div>
        </div>
      </section>

      {props.related.length > 0 && (
        <nav aria-label="עמודים קשורים" className="max-w-5xl mx-auto px-4 py-8">
          <h2 className="text-lg font-black mb-3 text-right">עוד מידע שיעזור לך</h2>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {props.related.map((r) => (
              <li key={r.to}>
                <Link to={r.to} className="block rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-bold hover:bg-white/[0.06]">
                  {r.title} ←
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <LegalLinks className="pb-24 sm:pb-6 border-t border-white/5" />

      <DeferredExitIntent wa={wa} tel={tel} phoneDisplay={s.contact.phone_display} />

      {/* Sticky mobile CTA bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 sm:hidden border-t border-white/10 bg-background/95" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
        <div className="grid grid-cols-2 gap-2 p-2">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[oklch(0.74_0.18_145)] text-white px-4 py-3 text-sm font-bold">
            <MessageCircle size={18} /> וואטסאפ
          </a>
          <a href={tel} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-bold">
            <Phone size={18} /> שיחה עכשיו
          </a>
        </div>
      </div>
    </div>
  );
}

function SeoLandingExitIntent({ wa, tel, phoneDisplay }: { wa: string; tel: string; phoneDisplay: string }) {
  const [open, setOpen] = useState(false);
  // exposed below
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const triggered = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const force = params.get("showExitIntent") === "1";
    try {
      const ts = Number(localStorage.getItem("seo-exit-intent:dismissed") ?? "0");
      if (!force && Date.now() - ts < 7 * 24 * 60 * 60 * 1000) return;
    } catch { /* ignore */ }

    const trigger = () => {
      if (triggered.current) return;
      triggered.current = true;
      setOpen(true);
    };
    if (force) {
      const t = window.setTimeout(trigger, 350);
      return () => window.clearTimeout(t);
    }
    const onMouseLeave = (e: MouseEvent) => { if (e.clientY <= 0) trigger(); };
    const mobileTimer = window.setTimeout(() => {
      if (window.matchMedia("(max-width: 768px), (pointer: coarse)").matches && window.scrollY > 320) trigger();
    }, 14000);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    return () => {
      window.clearTimeout(mobileTimer);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  const close = () => {
    setOpen(false);
    try { localStorage.setItem("seo-exit-intent:dismissed", String(Date.now())); } catch { /* ignore */ }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  if (!open) return null;
  return (
    <div dir="rtl" role="dialog" aria-modal="true" className="fixed inset-0 z-[80] flex items-center justify-center px-4">
      <button type="button" aria-label="סגירה" onClick={close} className="absolute inset-0 bg-black/75" />
      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-background p-6 shadow-card">
        <button type="button" onClick={close} aria-label="סגירה" className="absolute top-3 left-3 h-9 w-9 rounded-full bg-white/10 grid place-items-center">
          <X size={16} />
        </button>
        {done ? (
          <div className="text-center py-5">
            <Check className="mx-auto mb-3 text-primary" size={38} />
            <h2 className="text-2xl font-black mb-2">מעולה, קיבלנו</h2>
            <p className="text-sm text-muted-foreground mb-4">אפשר גם לשלוח וואטסאפ ישירות לחן.</p>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.74_0.18_145)] text-white px-5 py-3 text-sm font-bold">
              <MessageCircle size={18} /> וואטסאפ עכשיו
            </a>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <p className="text-xs font-bold text-primary">רגע לפני שיוצאים</p>
            <h2 className="text-2xl font-black">רוצים הצעה מהירה לשיעור?</h2>
            <p className="text-sm text-muted-foreground">השאירו פרטים או דברו עכשיו בוואטסאפ/טלפון.</p>
            <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="שם מלא" className="w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm outline-none focus:border-primary" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="טלפון" inputMode="tel" className="w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm outline-none focus:border-primary" />
            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">
              <Send size={16} /> חזרו אליי
            </button>
            <div className="grid grid-cols-2 gap-2">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[oklch(0.74_0.18_145)] text-white px-3 py-3 text-xs font-bold"><MessageCircle size={16} /> וואטסאפ</a>
              <a href={tel} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-3 text-xs font-bold"><Phone size={16} /> {phoneDisplay}</a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function buildFaqJsonLd(faqs: SeoFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function DeferredExitIntent(props: { wa: string; tel: string; phoneDisplay: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const arm = () => { if (!cancelled) setReady(true); };
    const opts: AddEventListenerOptions = { once: true, passive: true };
    window.addEventListener("scroll", arm, opts);
    window.addEventListener("pointermove", arm, opts);
    window.addEventListener("touchstart", arm, opts);
    window.addEventListener("keydown", arm, opts);
    const t = window.setTimeout(arm, 6000);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
      window.removeEventListener("scroll", arm);
      window.removeEventListener("pointermove", arm);
      window.removeEventListener("touchstart", arm);
      window.removeEventListener("keydown", arm);
    };
  }, []);
  if (!ready) return null;
  return <SeoLandingExitIntent {...props} />;
}

export function buildLocalBusinessJsonLd(opts: { serviceName: string; serviceDesc: string; url: string; areaServed?: string[] }) {
  const areas = opts.areaServed?.length ? opts.areaServed : ["אשקלון"];
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "DrivingSchool"],
    "@id": "https://hendrive.co.il/#business",
    name: "חן כחלון – מורה נהיגה לאופנוע ורכב באשקלון",
    url: opts.url,
    telephone: "+972503250150",
    priceRange: "₪₪",
    image: "https://hendrive.co.il/og-image.jpg",
    address: { "@type": "PostalAddress", streetAddress: "מגרש החניה של אשקלונה (פארק המים לשעבר)", addressLocality: "אשקלון", addressRegion: "דרום", addressCountry: "IL" },
    geo: { "@type": "GeoCoordinates", latitude: 31.6734, longitude: 34.5541 },
    hasMap: "https://maps.google.com/?cid=12294889007904145123",
    areaServed: areas.map((name) => ({ "@type": "City", name })),
    makesOffer: {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: opts.serviceName, description: opts.serviceDesc, areaServed: areas.join(", ") },
    },
  };
}

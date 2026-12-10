import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useSiteSettings } from "@/lib/site-settings";
import { LegalLinks } from "@/components/LegalPage";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.41a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.34Z"/>
    </svg>
  );
}

function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const dim = size === "sm" ? "w-9 h-9 text-sm" : "w-11 h-11 text-base";
  return (
    <div className="flex items-center gap-2.5">
      <div className={`${dim} rounded-xl bg-gradient-blue grid place-items-center text-white font-black shadow-glow`}>חכ</div>
      <div className="leading-tight">
        <div className="font-black text-base">חן כחלון</div>
        <div className="text-[10px] -mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>מורה נהיגה</div>
      </div>
    </div>
  );
}

export function Footer() {
  const s = useSiteSettings();
  const instagram = s.social.instagram;
  const facebook = s.social.facebook;
  const tiktok = s.social.tiktok;
  return (
    <footer className="border-t py-8 sm:py-12 px-4 pb-28 md:pb-12 relative" style={{ background: "#0a0f1e", borderColor: "rgba(255,255,255,0.08)" }}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6 sm:gap-8 text-sm">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs" style={{ color: "rgba(255,255,255,0.6)" }}>מורה נהיגה לרכב ואופנועים — אשקלון והסביבה. מלווה אותך עד הקריאה ״עברת״.</p>
        </div>
        <nav aria-label="מסלולים ומידע">
          <h4 className="font-black mb-4 text-base">מסלולים ומידע</h4>
          <ul className="space-y-2" style={{ color: "rgba(255,255,255,0.6)" }}>
            <li><Link to="/motorcycle-license-a2-ashkelon" className="hover:text-foreground">רישיון אופנוע A2</Link></li>
            <li><Link to="/motorcycle-license-a1-ashkelon" className="hover:text-foreground">רישיון אופנוע A1</Link></li>
            <li><Link to="/motorcycle-license-a-ashkelon" className="hover:text-foreground">רישיון אופנוע A</Link></li>
            <li><Link to="/car-lessons-holon-bat-yam" className="hover:text-foreground">שיעורי רכב אוטומט</Link></li>
            <li><Link to="/motorcycle-license-process" className="hover:text-foreground">איך מוציאים רישיון</Link></li>
            <li><a href="https://govforms.gov.il/mw/forms/RishumTheory@mot.gov.il" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">הצהרת בריאות – תחילת התהליך ↗</a></li>
            <li><Link to="/useful-links" className="hover:text-foreground">קישורים שימושיים</Link></li>
            <li><Link to="/blog" className="hover:text-foreground">בלוג – טיפים</Link></li>
            <li><Link to="/motorcycle-test-ashkelon" className="hover:text-foreground">טסט לאופנוע – מה מצפה לך</Link></li>
          </ul>
        </nav>
        <div>
          <h4 className="font-black mb-4 text-base">צור קשר</h4>
          <ul className="space-y-3" style={{ color: "rgba(255,255,255,0.6)" }}>
            <li><a href={`tel:${s.contact.phone}`} className="hover:text-foreground inline-flex items-center gap-2"><Phone size={14} className="text-accent" /> {s.contact.phone_display}</a></li>
            <li><a href={`mailto:${s.contact.email}`} className="hover:text-foreground inline-flex items-center gap-2"><Mail size={14} className="text-accent" /> {s.contact.email}</a></li>
            <li><a href={s.contact.training_map_url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground inline-flex items-start gap-2"><MapPin size={14} className="text-accent mt-0.5 shrink-0" /> מגרש החניה של אשקלונה (פארק המים לשעבר), אשקלון</a></li>
            <li className="inline-flex items-start gap-2"><Clock size={14} className="text-accent mt-0.5 shrink-0" /> א׳–ה׳ 08:00–20:00 · ו׳ 08:00–14:00</li>
          </ul>
        </div>
        <div>
          <h4 className="font-black mb-4 text-base">עקבו אחריי</h4>
          <div className="flex gap-3">
            <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-11 h-11 rounded-full glass-strong border border-white/10 grid place-items-center hover:bg-gradient-blue hover:border-transparent hover:text-white transition">
              <Instagram size={18} />
            </a>
            <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-11 h-11 rounded-full glass-strong border border-white/10 grid place-items-center hover:bg-gradient-blue hover:border-transparent hover:text-white transition">
              <Facebook size={18} />
            </a>
            <a href={tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="w-11 h-11 rounded-full glass-strong border border-white/10 grid place-items-center hover:bg-foreground hover:text-background hover:border-transparent transition">
              <TikTokIcon className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-8 pt-5 border-t text-center text-xs" style={{ borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)" }}>
        © {new Date().getFullYear()} חן כחלון - מורה נהיגה. כל הזכויות שמורות.
        <LegalLinks className="!py-3" />
      </div>
    </footer>
  );
}

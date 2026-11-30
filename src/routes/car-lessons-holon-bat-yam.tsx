import { createFileRoute } from "@tanstack/react-router";
import SeoLanding, { buildFaqJsonLd, buildLocalBusinessJsonLd, type SeoFaq } from "@/components/SeoLanding";

const URL = "https://hendrive.co.il/car-lessons-holon-bat-yam";
const AREA = "חולון ובת ים";
const TITLE = "שיעורי נהיגה ברכב אוטומט בחולון ובבת ים | חן כחלון";
const DESC = "שיעורי נהיגה לרכב פרטי (דרגה B) בחולון, בבת ים והסביבה, על רכב אוטומט חדש. יחס אישי, סבלנות והכנה ממוקדת לטסט – עם חן כחלון.";

const faqs: SeoFaq[] = [
  { q: "איפה מתקיימים שיעורי הרכב?", a: "שיעורי הרכב מתקיימים בחולון, בבת ים והסביבה. את מקום ושעת המפגש מתאמים יחד מראש, כך שיהיה לכם הכי נוח." },
  { q: "כמה שיעורי רכב צריך עד הטסט?", a: "החוק מחייב מינימום 28 שיעורים לדרגה B. רוב התלמידים מגיעים מוכנים לטסט אחרי 28–40 שיעורים – זה תלוי בקצב ובביטחון של כל תלמיד." },
  { q: "מאיזה גיל אפשר להתחיל ללמוד נהיגה?", a: "אפשר להתחיל שיעורי נהיגה מגיל 16 וחצי, ולגשת לטסט מגיל 17." },
  { q: "מה צריך לסדר לפני השיעור הראשון?", a: "צריך טופס ירוק (בדיקת ראייה והצהרת בריאות) ומעבר מבחן תיאוריה. בעמוד הקישורים השימושיים באתר תמצאו את הטפסים הרשמיים." },
  { q: "על איזה רכב לומדים?", a: "על רכב אוטומט חדש, נוח וממוזג, עם כל אמצעי הבטיחות הנדרשים – כדי שתוכלו להתרכז רק בנהיגה." },
  { q: "האם אפשר ללמוד בערב או ביום שישי?", a: "כן – יש זמינות גם בשעות אחר הצהריים והערב, וגם ביום שישי בבוקר." },
  { q: "מתי יוצאים לכבישים?", a: "כבר בשיעורים הראשונים יוצאים לרחובות שקטים, ומשם מתקדמים בהדרגה לצירים עמוסים, כיכרות ונהיגה עירונית בחולון ובבת ים – בדיוק המסלולים שתפגשו בטסט." },
  { q: "מלמדים גם אופנוע?", a: "כן. שיעורי אופנוע לכל הדרגות (A, A1, A2) מתקיימים באשקלון והסביבה, במגרש אימונים מסודר." },
];

export const Route = createFileRoute("/car-lessons-holon-bat-yam")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "שיעורי נהיגה חולון, שיעורי נהיגה בת ים, מורה נהיגה חולון, מורה נהיגה בת ים, רכב אוטומט חולון, רישיון רכב בת ים, נהיגה דרגה B, חן כחלון" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "he_IL" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(buildFaqJsonLd(faqs)) },
      { type: "application/ld+json", children: JSON.stringify(buildLocalBusinessJsonLd({
        serviceName: "שיעורי נהיגה לרכב בחולון ובבת ים (דרגה B)",
        serviceDesc: DESC, url: URL, areaServed: ["חולון", "בת ים"],
      })) },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SeoLanding
      slug="car-lessons-holon-bat-yam"
      area={AREA}
      eyebrow="רכב פרטי · חולון ובת ים"
      h1Lead="שיעורי נהיגה ברכב בחולון ובבת ים –"
      h1Highlight="אוטומט חדש"
      intro="לימוד נהיגה לרכב פרטי (דרגה B) על רכב אוטומט חדש ונוח, בחולון, בבת ים והסביבה. יחס אישי, הרבה סבלנות וליווי צמוד מהשיעור הראשון ועד שהרישיון ביד."
      ctaSubline="מתחילים ללמוד נהיגה ברכב בחולון או בבת ים?"
      waMessage="היי חן, אני מעוניין/ת בשיעורי רכב בחולון / בת ים, אשמח לפרטים"
      highlights={[
        { icon: "car", title: "רכב אוטומט חדש", body: "רכב מודרני, ממוזג ומאובזר באמצעי בטיחות מתקדמים." },
        { icon: "shield", title: "בטיחות לכל החיים", body: "לא רק לעבור טסט – ללמוד לנהוג נכון ולשמור על עצמך בכביש." },
        { icon: "grad", title: "התקדמות בקצב שלך", body: "אין שיעורים מיותרים. מתקדמים לפי הקצב והביטחון שלך." },
        { icon: "trophy", title: "הכנה ממוקדת לטסט", body: "מתרגלים את המסלולים והמצבים שפוגשים בטסט בחולון ובבת ים." },
        { icon: "car", title: "זמינות גמישה", body: "שיעורים בבוקר, אחר הצהריים, בערב וביום שישי." },
        { icon: "grad", title: "ליווי צמוד", body: "יחס אישי וליווי מהשיעור הראשון ועד שהרישיון ביד." },
      ]}
      reviews={[
        { name: "נועה ש׳", type: "רכב B", text: "הרגשתי בטוחה מהשיעור הראשון. עברתי טסט בפעם הראשונה." },
        { name: "דניאל מ׳", type: "רכב B", text: "התחלתי בלי שום ידע. שלב-שלב, בלי לחץ – ועברתי בקלות." },
      ]}
      reviewLicenseTypes={["B"]}
      faqs={faqs}
      related={[
        { to: "/motorcycle-lessons-ashkelon", title: "שיעורי אופנוע באשקלון" },
        { to: "/useful-links", title: "טפסים וקישורים שימושיים" },
        { to: "/", title: "חזרה לעמוד הבית" },
      ]}
    />
  );
}

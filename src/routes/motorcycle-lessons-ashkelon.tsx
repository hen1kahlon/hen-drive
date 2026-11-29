import { createFileRoute } from "@tanstack/react-router";
import SeoLanding, { buildFaqJsonLd, buildLocalBusinessJsonLd, type SeoFaq } from "@/components/SeoLanding";
import bikeA from "@/assets/vehicle-bike-a.webp";
import bikeA1 from "@/assets/vehicle-bike-a1-manual.webp";
import bikeA2 from "@/assets/vehicle-bike-a2-manual.webp";
import groupPhoto from "@/assets/students-group-ashkelon.webp";

const URL = "https://hendrive.co.il/motorcycle-lessons-ashkelon";
const TITLE = "שיעורי אופנוע באשקלון | מורה נהיגה לאופנוע – חן כחלון";
const DESC = "שיעורי נהיגה לאופנוע באשקלון – דרגות A, A1, A2 ידני ואוטומט. מורה צעיר, ציוד חדש, הכנה לטסט וליווי עד ההצלחה באשקלון והסביבה.";

const faqs: SeoFaq[] = [
  { q: "מהן דרגות האופנוע ומה ההבדל?", a: "A2 – מגיל 16, עד 11 קילוואט (כ-14.6 כ\"ס) (ידני או אוטומט). A1 – מגיל 18, עד 47 כ\"ס (ידני או אוטומט). A – מגיל 21, ללא הגבלה (ידני בלבד)." },
  { q: "כמה שיעורי אופנוע צריך עד הטסט?", a: "תלוי בדרגה: A2 – מינימום 15 שיעורים. A1 – מינימום 15 שיעורים. מחזיקי A2 עם ותק שנה – 8 שיעורים בלבד. A – מינימום 8 שיעורים (מותנה ברישיון A1 עם ותק שנה)." },
  { q: "איפה מתקיימים השיעורים?", a: "במגרש אימונים מוסדר באשקלון לתרגול ראשוני, ולאחר מכן בכבישי אשקלון והסביבה להכנה אמיתית לטסט." },
  { q: "האם הציוד כלול?", a: "כן – אופנוע חדש ומתוחזק וקסדה – עליי. כפפות, נעליים סגורות ובגדים ארוכים – עליכם." },
  { q: "אפשר ללמוד אופנוע גם בלי רישיון רכב?", a: "כן, אין צורך ברישיון רכב מוקדם. אפשר להתחיל ישר ברישיון אופנוע מהדרגה המתאימה לגיל שלך." },
];

export const Route = createFileRoute("/motorcycle-lessons-ashkelon")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "שיעורי אופנוע אשקלון, מורה אופנוע אשקלון, מורה נהיגה לאופנוע אשקלון, רישיון אופנוע אשקלון, אופנוע A אשקלון, אופנוע A1 אשקלון, אופנוע A2 אשקלון, חן כחלון" },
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
        serviceName: "שיעורי נהיגה לאופנוע באשקלון",
        serviceDesc: DESC, url: URL,
      })) },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SeoLanding
      photo={{ src: groupPhoto, alt: "תלמידי אופנוע עם חן כחלון בטיילת אשקלון", caption: "התלמידים שלנו ביום שיעור – מול הים באשקלון" }}
      videos={[{ id: "scooter-lesson", title: "שיעור על קטנוע במגרש" }, { id: "7683852015776091412", title: "משיעור ראשון לנסיעה לבד" }, { id: "7705854726016863508", title: "איך נכנסים למעגל תנועה" }, { id: "7706609289632271637", title: "כשהנתיב מצטמצם" }]}
      slug="motorcycle-lessons-ashkelon"
      eyebrow="אופנוע · אשקלון"
      h1Lead="שיעורי אופנוע באשקלון –"
      h1Highlight="כל הדרגות"
      intro="A, A1, A2 – ידני ואוטומט. ציוד חדש, מגרש אימונים מסודר באשקלון, ושיטה שמביאה לטסט ראשון. מורה נהיגה לאופנוע — חן כחלון."
      ctaSubline="רוצים להוציא רישיון אופנוע?"
      waMessage="היי חן, אני מעוניין/ת בשיעורי אופנוע באשקלון, אשמח לפרטים"
      highlights={[
        { icon: "bike", title: "A – מגיל 21", body: "ללא הגבלת נפח. מותנה ב-A1 עם ותק שנה. מינימום 8 שיעורים." },
        { icon: "bike", title: "A1 – מגיל 18", body: "עד 47 כ\"ס, ידני או אוטומט. מינימום 15 שיעורים, או 8 למחזיקי A2 עם ותק שנה." },
        { icon: "bike", title: "A2 – מגיל 16", body: "עד 11 קילוואט (כ-14.6 כ\"ס), ידני או אוטומט. מינימום 15 שיעורים. מגיל 16–17 נדרש אישור הורים." },
        { icon: "shield", title: "ציוד חדש ובטוח", body: "אופנוע מתוחזק וקסדה בכל שיעור. בטיחות לפני הכל בשיעורים ובמגרש." },
        { icon: "trophy", title: "95% טסט ראשון", body: "תלמידי אופנוע מאשקלון והסביבה עוברים ברובם בפעם הראשונה." },
        { icon: "grad", title: "ליווי עד הטסט", body: "הכנה מנטלית, תיאום מועד טסט וטיפים אחרונים לרגע האמת." },
      ]}
      reviews={[
        { name: "יובל א׳ – אשקלון", type: "אופנוע A2", text: "ציוד חדש, הסבר מסודר ורישיון ביד מהפעם הראשונה." },
        { name: "עומר כ׳ – אשקלון", type: "אופנוע A1", text: "שיעורים ממוקדים והכנה אמיתית לטסט. ממליץ בענק." },
        { name: "אדיר ל׳ – אשקלון", type: "אופנוע A", text: "תוך חודש סיימתי כל השיעורים ועברתי טסט ראשון על A." },
      ]}
      reviewLicenseTypes={["A", "A1", "A2"]}
      licenseTiers={[
        {
          code: "A",
          title: "רישיון אופנוע A – ללא הגבלה",
          image: bikeA,
          body: "אופנוע ללא הגבלה — הדרגה הגבוהה ביותר. מותנה ברישיון A1 עם ותק של שנה לפחות. ידני בלבד · שיעורים פרטניים עד הטסט. מינימום 8 שיעורים.",
          waMessage: "היי חן, אני מעוניין/ת ברישיון אופנוע A באשקלון, אשמח לפרטים",
        },
        {
          code: "A1",
          title: "רישיון אופנוע A1 – עד 47 כ״ס",
          image: bikeA1,
          body: "אופנוע עד 47 כ\"ס. מחזיקי A2 עם ותק שנה — 8 שיעורים בלבד. ידני או אוטומט — לבחירתכם. מינימום 15 שיעורים.",
          waMessage: "היי חן, אני מעוניין/ת ברישיון אופנוע A1 באשקלון, אשמח לפרטים",
        },
        {
          code: "A2",
          title: "רישיון אופנוע A2 – עד 14.6 כ״ס",
          image: bikeA2,
          body: "רישיון אופנוע ראשון — עד 11 קילוואט (כ-14.6 כ\"ס). מגיל 16-17 נדרש אישור הורים בכתב. בעלי רישיון רכב 3 שנים ומעלה – מבחן שליטה בלבד, ללא מינימום שיעורים. ידני או אוטומט — לבחירתכם. מינימום 15 שיעורים.",
          waMessage: "היי חן, אני מעוניין/ת ברישיון אופנוע A2 באשקלון, אשמח לפרטים",
        },
      ]}
      faqs={faqs}
      related={[
        { to: "/motorcycle-license-a2-ashkelon", title: "רישיון A2 – מגיל 16" },
        { to: "/motorcycle-license-a1-ashkelon", title: "רישיון A1 – מגיל 18" },
        { to: "/motorcycle-license-a-ashkelon", title: "רישיון A – ללא הגבלה" },
        { to: "/motorcycle-license-process", title: "איך מוציאים רישיון" },
        { to: "/motorcycle-test-ashkelon", title: "טסט לאופנוע – מה מצפה לך" },
        { to: "/car-lessons-holon-bat-yam", title: "שיעורי רכב בחולון ובבת ים" },
      ]}
    />
  );
}

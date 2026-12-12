import { Clapperboard } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

type L = "en" | "ar" | "ku";

const TEXT: Record<L, { badge: string; title: string; intro: string }> = {
  en: { badge: "Animated tips", title: "Dental care in 18 seconds", intro: "Short animated videos with simple tips for healthy teeth. Tap a video to play it." },
  ar: { badge: "نصائح متحركة", title: "العناية بالأسنان في ١٨ ثانية", intro: "فيديوهات متحركة قصيرة بنصائح بسيطة لأسنان صحية. اضغط على أي فيديو لتشغيله." },
  ku: { badge: "ئامۆژگاریێن ئەنیمەیشنی", title: "چاڤدێریا ددانا د ١٨ چرکەیان دا", intro: "ڤیدیۆیێن ئەنیمەیشنی یێن کورت ب ئامۆژگاریێن سادە بۆ ددانێن ساخلەم. کلیک ل سەر ڤیدیۆیەکێ بکە دا لێبدەی." },
};

// Files are in public/videos/tips/<id>-<lang>.mp4 and <id>-<lang>.jpg (poster frame).
const TIPS: { id: string; title: Record<L, string> }[] = [
  { id: "brushing", title: { en: "Brush the right way", ar: "طريقة التفريش الصحيحة", ku: "ڕێکا دروست یا فلچەکرنێ" } },
  { id: "floss", title: { en: "Your brush misses this", ar: "الفرشاة لا تصل إلى هنا", ku: "فلچە ناگەهیتە ڤێرێ" } },
  { id: "whitening", title: { en: "Whitening: myth or fact?", ar: "تبييض الأسنان: خرافة أم حقيقة؟", ku: "سپیکرنا ددانا: ئەفسانە یان ڕاستی؟" } },
  { id: "bad-breath", title: { en: "Bad breath? Start here", ar: "رائحة الفم الكريهة؟ ابدأ من هنا", ku: "بێهنا نەخۆش یا دەڤی؟ ژ ڤێرێ دەستپێبکە" } },
  { id: "after-extraction", title: { en: "After an extraction", ar: "بعد قلع السن", ku: "پشتی هەلکێشانا ددانی" } },
  { id: "wisdom-teeth", title: { en: "Wisdom teeth", ar: "ضرس العقل", ku: "ددانێن عەقلی" } },
  { id: "smoking", title: { en: "Smoking and your mouth", ar: "التدخين وفمك", ku: "جگارە و دەڤێ تە" } },
  { id: "baby-teeth", title: { en: "Baby teeth matter", ar: "الأسنان اللبنية مهمة", ku: "ددانێن شیری گرنگن" } },
];

const AnimatedTips = () => {
  const { language } = useLanguage();
  const lang = language as L;
  const c = TEXT[lang];
  return (
    <section id="animated-tips" className="py-16 md:py-20 bg-secondary/40">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5">
            <Clapperboard className="w-4 h-4" />
            {c.badge}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">{c.title}</h2>
          <p className="text-muted-foreground text-base md:text-lg">{c.intro}</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {TIPS.map((t) => (
            <figure key={t.id} className="rounded-2xl overflow-hidden bg-card border border-border shadow-soft">
              <video
                key={`${t.id}-${lang}`}
                src={`/videos/tips/${t.id}-${lang}.mp4`}
                poster={`/videos/tips/${t.id}-${lang}.jpg`}
                controls
                muted
                loop
                playsInline
                preload="none"
                width={1080}
                height={1350}
                className="w-full h-auto aspect-[4/5] bg-secondary"
                aria-label={t.title[lang]}
              />
              <figcaption className="p-2.5 sm:p-3 text-sm font-semibold text-foreground leading-snug">{t.title[lang]}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AnimatedTips;

import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Camera, Clapperboard, Layers3 } from 'lucide-react';
import type { ReactNode } from 'react';

type V2Copy = {
  production: string;
  seeWork: string;
  manifestoTitle: string;
  manifestoText: string;
  portfolioTitle: string;
  portfolioText: string;
  hybridTitle: string;
  hybridText: string;
  caseLabel: string;
  caseText: string;
  caseAction: string;
  stages: readonly [readonly [string, string], readonly [string, string], readonly [string, string]];
};

const STUDIO_COPY: Record<string, V2Copy> = {
  es: {
    production: 'Producción',
    seeWork: 'Ver trabajos',
    manifestoTitle: 'Publicidad que la gente quiere ver.',
    manifestoText: 'Nuestro estilo se caracterizaba por el humor absurdo, los personajes memorables, la irreverencia y la capacidad de convertir una publicidad en entretenimiento que la gente quería ver.',
    portfolioTitle: 'Trabajos',
    portfolioText: 'Ideas, comerciales, ficción y universos para marcas y agencias.',
    hybridTitle: 'Filmamos lo real. Creamos lo imposible.',
    hybridText: 'Integramos rodaje tradicional, dirección creativa y postproducción con IA. Contamos con equipos de filmación y estudio de postproducción para darle escala cinematográfica a cualquier idea.',
    caseLabel: 'Caso destacado · Producción híbrida',
    caseText: 'Cien Viejos, Parte 2. Rodaje con pantalla verde, escenarios generados y composición digital. En el video mostramos cómo construimos ese universo a partir de una filmación real.',
    caseAction: 'Ver Cien Viejos 2',
    stages: [['Rodaje', 'Actores, cámara, dirección y pantalla verde.'], ['Postproducción', 'Composición, montaje, VFX, color y sonido.'], ['Inteligencia artificial', 'Personajes, escenarios y mundos visuales a medida.']],
  },
  en: {
    production: 'Production', seeWork: 'See our work',
    manifestoTitle: 'Advertising people want to watch.',
    manifestoText: 'Our style combines absurd humor, memorable characters, irreverence and the ability to turn advertising into entertainment people genuinely want to watch.',
    portfolioTitle: 'Our work', portfolioText: 'Ideas, commercials, fiction and worlds for brands and agencies.',
    hybridTitle: 'We film the real. We create the impossible.',
    hybridText: 'We combine live-action filmmaking, creative direction and AI post-production. Our filming equipment and post-production studio give ideas cinematic scale.',
    caseLabel: 'Featured case · Hybrid production',
    caseText: 'Cien Viejos, Part 2. Green-screen filming, generated environments and digital compositing. The video shows how we build an entire world from a live-action shoot.',
    caseAction: 'Watch Cien Viejos 2',
    stages: [['Live action', 'Actors, camera, direction and green screen.'], ['Post-production', 'Compositing, editing, VFX, color and sound.'], ['Artificial intelligence', 'Custom characters, environments and visual worlds.']],
  },
  pt: {
    production: 'Produção', seeWork: 'Ver trabalhos',
    manifestoTitle: 'Publicidade que as pessoas querem ver.',
    manifestoText: 'Nosso estilo combina humor absurdo, personagens memoráveis, irreverência e a capacidade de transformar publicidade em entretenimento que as pessoas querem assistir.',
    portfolioTitle: 'Trabalhos', portfolioText: 'Ideias, comerciais, ficção e universos para marcas e agências.',
    hybridTitle: 'Filmamos o real. Criamos o impossível.',
    hybridText: 'Integramos filmagem tradicional, direção criativa e pós-produção com IA. Temos equipamentos de filmagem e estúdio de pós-produção para dar escala cinematográfica às ideias.',
    caseLabel: 'Projeto em destaque · Produção híbrida', caseText: 'Cien Viejos, Parte 2. Filmagem em chroma key, cenários gerados e composição digital. O vídeo mostra como construímos esse universo a partir de uma filmagem real.',
    caseAction: 'Ver Cien Viejos 2', stages: [['Filmagem', 'Atores, câmera, direção e chroma key.'], ['Pós-produção', 'Composição, montagem, VFX, cor e som.'], ['Inteligência artificial', 'Personagens, cenários e mundos visuais sob medida.']],
  },
  fr: {
    production: 'Production', seeWork: 'Voir nos projets',
    manifestoTitle: 'La publicité que l’on a envie de regarder.',
    manifestoText: 'Notre style associe humour absurde, personnages mémorables, irrévérence et la capacité de transformer la publicité en véritable divertissement.',
    portfolioTitle: 'Nos projets', portfolioText: 'Des idées, des films publicitaires, des fictions et des univers pour les marques et les agences.',
    hybridTitle: 'Nous filmons le réel. Nous créons l’impossible.',
    hybridText: 'Nous réunissons tournage réel, direction créative et postproduction par IA. Notre matériel de tournage et notre studio de postproduction donnent aux idées une dimension cinématographique.',
    caseLabel: 'Projet phare · Production hybride', caseText: 'Cien Viejos, Partie 2. Tournage sur fond vert, décors générés et composition numérique. Découvrez comment nous construisons tout un univers à partir d’un tournage réel.',
    caseAction: 'Voir Cien Viejos 2', stages: [['Tournage', 'Acteurs, caméra, direction et fond vert.'], ['Postproduction', 'Composition, montage, VFX, couleur et son.'], ['Intelligence artificielle', 'Personnages, décors et univers visuels sur mesure.']],
  },
  zh: {
    production: '制作', seeWork: '查看作品',
    manifestoTitle: '让人真正想看的广告。',
    manifestoText: '我们的风格融合荒诞幽默、令人难忘的角色与不拘一格的创意，将广告变成观众真正想看的娱乐内容。',
    portfolioTitle: '作品', portfolioText: '为品牌和代理商打造创意、广告、故事和视觉世界。',
    hybridTitle: '拍摄真实。创造不可能。',
    hybridText: '我们结合真人拍摄、创意指导与 AI 后期制作。拍摄设备和后期制作工作室让创意拥有电影级规模。',
    caseLabel: '精选案例 · 混合制作', caseText: 'Cien Viejos 第二部：绿幕拍摄、生成式场景和数字合成。视频展示我们如何从真实拍摄构建完整世界。',
    caseAction: '观看 Cien Viejos 2', stages: [['真人拍摄', '演员、摄影、导演和绿幕。'], ['后期制作', '合成、剪辑、视觉特效、调色和声音。'], ['人工智能', '定制角色、场景和视觉世界。']],
  },
  hi: {
    production: 'प्रोडक्शन', seeWork: 'हमारा काम देखें',
    manifestoTitle: 'ऐसे विज्ञापन जिन्हें लोग देखना चाहें।',
    manifestoText: 'हमारी शैली बेतुके हास्य, यादगार किरदारों, बेबाकी और विज्ञापन को ऐसा मनोरंजन बनाने की क्षमता का मेल है जिसे लोग सच में देखना चाहते हैं।',
    portfolioTitle: 'हमारा काम', portfolioText: 'ब्रांडों और एजेंसियों के लिए विचार, विज्ञापन, कहानियाँ और नए संसार।',
    hybridTitle: 'हम वास्तविकता फिल्माते हैं। असंभव रचते हैं।',
    hybridText: 'हम वास्तविक शूटिंग, रचनात्मक निर्देशन और AI पोस्ट-प्रोडक्शन को जोड़ते हैं। हमारे फिल्मांकन उपकरण और पोस्ट-प्रोडक्शन स्टूडियो विचारों को सिनेमाई आकार देते हैं।',
    caseLabel: 'विशेष प्रोजेक्ट · हाइब्रिड प्रोडक्शन', caseText: 'Cien Viejos, भाग 2। ग्रीन स्क्रीन पर शूटिंग, निर्मित परिवेश और डिजिटल कंपोज़िटिंग। वीडियो दिखाता है कि वास्तविक शूट से हम पूरा संसार कैसे रचते हैं।',
    caseAction: 'Cien Viejos 2 देखें', stages: [['शूटिंग', 'कलाकार, कैमरा, निर्देशन और ग्रीन स्क्रीन।'], ['पोस्ट-प्रोडक्शन', 'कंपोज़िटिंग, संपादन, VFX, रंग और ध्वनि।'], ['कृत्रिम बुद्धिमत्ता', 'विशेष किरदार, परिवेश और दृश्य संसार।']],
  },
  ar: {
    production: 'الإنتاج', seeWork: 'شاهد أعمالنا',
    manifestoTitle: 'إعلانات يرغب الناس في مشاهدتها.',
    manifestoText: 'يجمع أسلوبنا بين الفكاهة العبثية والشخصيات التي لا تُنسى والجرأة والقدرة على تحويل الإعلان إلى ترفيه يرغب الجمهور حقًا في مشاهدته.',
    portfolioTitle: 'أعمالنا', portfolioText: 'أفكار وإعلانات وأعمال خيالية وعوالم إبداعية للعلامات التجارية والوكالات.',
    hybridTitle: 'نصوّر الواقع. ونبتكر المستحيل.',
    hybridText: 'نجمع التصوير الحقيقي والإخراج الإبداعي وما بعد الإنتاج بالذكاء الاصطناعي. تمنح معدات التصوير واستوديو ما بعد الإنتاج أفكارنا بعدًا سينمائيًا.',
    caseLabel: 'مشروع مميز · إنتاج هجين', caseText: 'Cien Viejos، الجزء الثاني. تصوير بالشاشة الخضراء وبيئات مولّدة وتركيب رقمي. يوضح الفيديو كيف نبني عالمًا كاملًا انطلاقًا من تصوير حقيقي.',
    caseAction: 'شاهد Cien Viejos 2', stages: [['التصوير', 'ممثلون وكاميرا وإخراج وشاشة خضراء.'], ['ما بعد الإنتاج', 'تركيب ومونتاج ومؤثرات بصرية وألوان وصوت.'], ['الذكاء الاصطناعي', 'شخصيات وبيئات وعوالم بصرية مصممة خصيصًا.']],
  },
  bn: {
    production: 'প্রোডাকশন', seeWork: 'আমাদের কাজ দেখুন',
    manifestoTitle: 'বিজ্ঞাপন যা মানুষ দেখতে চায়।',
    manifestoText: 'আমাদের শৈলীতে রয়েছে উদ্ভট হাস্যরস, স্মরণীয় চরিত্র, সাহসী সৃজনশীলতা এবং বিজ্ঞাপনকে এমন বিনোদনে পরিণত করার ক্ষমতা যা মানুষ সত্যিই দেখতে চায়।',
    portfolioTitle: 'আমাদের কাজ', portfolioText: 'ব্র্যান্ড ও এজেন্সির জন্য ধারণা, বিজ্ঞাপন, কল্পকাহিনি ও নতুন জগৎ।',
    hybridTitle: 'বাস্তবকে ধারণ করি। অসম্ভবকে সৃষ্টি করি।',
    hybridText: 'বাস্তব শুটিং, সৃজনশীল পরিচালনা এবং AI পোস্ট-প্রোডাকশনকে একত্র করি। আমাদের শুটিং সরঞ্জাম ও পোস্ট-প্রোডাকশন স্টুডিও ধারণাকে চলচ্চিত্রের মাত্রা দেয়।',
    caseLabel: 'বিশেষ প্রকল্প · হাইব্রিড প্রোডাকশন', caseText: 'Cien Viejos, দ্বিতীয় অংশ। গ্রিন স্ক্রিনে শুটিং, তৈরি করা পরিবেশ ও ডিজিটাল কম্পোজিটিং। ভিডিওটি দেখায় কীভাবে বাস্তব শুট থেকে একটি সম্পূর্ণ জগৎ তৈরি করি।',
    caseAction: 'Cien Viejos 2 দেখুন', stages: [['শুটিং', 'অভিনেতা, ক্যামেরা, পরিচালনা ও গ্রিন স্ক্রিন।'], ['পোস্ট-প্রোডাকশন', 'কম্পোজিটিং, সম্পাদনা, VFX, রং ও শব্দ।'], ['কৃত্রিম বুদ্ধিমত্তা', 'বিশেষ চরিত্র, পরিবেশ ও দৃশ্যজগৎ।']],
  },
  ru: {
    production: 'Производство', seeWork: 'Смотреть работы',
    manifestoTitle: 'Реклама, которую хочется смотреть.',
    manifestoText: 'Наш стиль объединяет абсурдный юмор, запоминающихся персонажей, дерзость и умение превращать рекламу в развлечение, которое действительно хочется смотреть.',
    portfolioTitle: 'Наши работы', portfolioText: 'Идеи, реклама, художественные фильмы и миры для брендов и агентств.',
    hybridTitle: 'Снимаем реальное. Создаём невозможное.',
    hybridText: 'Мы объединяем реальные съёмки, творческую режиссуру и постпродакшн с ИИ. Съёмочное оборудование и студия постпродакшна придают идеям кинематографический масштаб.',
    caseLabel: 'Избранный проект · Гибридное производство', caseText: 'Cien Viejos, часть 2. Съёмки на зелёном фоне, сгенерированные декорации и цифровая композиция. Видео показывает, как мы создаём целый мир из реальной съёмки.',
    caseAction: 'Смотреть Cien Viejos 2', stages: [['Съёмка', 'Актёры, камера, режиссура и зелёный фон.'], ['Постпродакшн', 'Композиция, монтаж, VFX, цвет и звук.'], ['Искусственный интеллект', 'Персонажи, декорации и визуальные миры на заказ.']],
  },
  id: {
    production: 'Produksi', seeWork: 'Lihat karya',
    manifestoTitle: 'Iklan yang ingin ditonton orang.',
    manifestoText: 'Gaya kami memadukan humor absurd, karakter yang tak terlupakan, keberanian, dan kemampuan mengubah iklan menjadi hiburan yang benar-benar ingin ditonton orang.',
    portfolioTitle: 'Karya kami', portfolioText: 'Ide, iklan, fiksi, dan dunia visual untuk merek serta agensi.',
    hybridTitle: 'Kami merekam yang nyata. Menciptakan yang mustahil.',
    hybridText: 'Kami menggabungkan pengambilan gambar nyata, arahan kreatif, dan pascaproduksi AI. Peralatan syuting dan studio pascaproduksi kami memberikan skala sinematik pada ide.',
    caseLabel: 'Proyek unggulan · Produksi hibrida', caseText: 'Cien Viejos, Bagian 2. Syuting layar hijau, lingkungan generatif, dan komposit digital. Video ini menunjukkan bagaimana kami membangun dunia dari pengambilan gambar nyata.',
    caseAction: 'Tonton Cien Viejos 2', stages: [['Syuting', 'Aktor, kamera, arahan, dan layar hijau.'], ['Pascaproduksi', 'Komposit, penyuntingan, VFX, warna dan suara.'], ['Kecerdasan buatan', 'Karakter, lingkungan dan dunia visual khusus.']],
  },
};

export function getStudioCopy(language: string) {
  return STUDIO_COPY[language] || STUDIO_COPY.en;
}

export function StudioReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function StudioHero({ hero, copy, onWork, onProduction }: {
  hero: { eyebrow: string; title1: string; title2: string; title3: string; aiLabel: string; subtitle: string };
  copy: V2Copy;
  onWork: () => void;
  onProduction: () => void;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <section className="v2-hero" id="inicio" aria-labelledby="studio-headline">
      <div className="v2-hero-visual">
        <img src="/cacho-v2-hero.webp" alt="Cacho" fetchPriority="high" width="1672" height="941" />
      </div>
      <motion.div className="v2-hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="v2-hero-eyebrow"><span />{hero.eyebrow}</p>
        <h1 id="studio-headline" className="v2-hero-title">
          <span>{hero.title1}</span>
          <span className="v2-outline">{hero.title2}</span>
          <span>{hero.title3}{hero.aiLabel && <> <b>{hero.aiLabel}</b></>}</span>
        </h1>
        <p className="v2-hero-lead">{hero.subtitle}</p>
        <div className="v2-hero-actions">
          <button type="button" className="v2-button v2-button-dark" onClick={onWork}>{copy.seeWork}<ArrowDown size={18} /></button>
          <button type="button" className="v2-button v2-button-outline" onClick={onProduction}>{copy.production}<ArrowUpRight size={18} /></button>
        </div>
      </motion.div>
      <span className="v2-hero-caption" aria-hidden="true">CACHO.Ai <span>©</span> FILM PRODUCTION</span>
    </section>
  );
}

export function StudioManifesto({ copy, badge }: { copy: V2Copy; badge: string }) {
  return (
    <section className="v2-manifesto">
      <StudioReveal className="v2-manifesto-grid">
        <div><p className="v2-kicker">{badge}</p><h2>{copy.manifestoTitle}</h2></div>
        <p className="v2-manifesto-text">{copy.manifestoText}</p>
      </StudioReveal>
    </section>
  );
}

const STAGE_ICONS = [Camera, Clapperboard, Layers3];

export function HybridProduction({ copy, onCase }: { copy: V2Copy; onCase: () => void }) {
  return (
    <section id="produccion" aria-labelledby="hybrid-title" className="v2-hybrid">
      <StudioReveal className="v2-hybrid-content">
        <div>
          <p className="v2-kicker">{copy.caseLabel}</p>
          <h2 id="hybrid-title">{copy.hybridTitle}</h2>
          <p className="v2-hybrid-lead">{copy.hybridText}</p>
        </div>
        <div className="v2-case-panel">
          <div className="v2-case-mark" aria-hidden="true"><Camera size={27} /><span>+</span><Layers3 size={27} /></div>
          <h3>Cien Viejos 2</h3>
          <p>{copy.caseText}</p>
          <button type="button" className="v2-button v2-button-lime" onClick={onCase}>{copy.caseAction}<ArrowUpRight size={18} /></button>
        </div>
      </StudioReveal>
      <StudioReveal className="v2-stage-grid">
        {copy.stages.map(([title, detail], index) => {
          const Icon = STAGE_ICONS[index];
          return <article key={title} className="v2-stage"><Icon size={25} strokeWidth={1.7} /><div><h3>{title}</h3><p>{detail}</p></div></article>;
        })}
      </StudioReveal>
    </section>
  );
}

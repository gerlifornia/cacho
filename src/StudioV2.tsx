import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight, ChevronsLeftRight, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';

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
    manifestoText: 'Nuestro estilo se caracteriza por el humor disruptivo, personajes memorables y la capacidad de convertir una publicidad en entretenimiento que la gente quería ver.',
    portfolioTitle: 'Trabajos',
    portfolioText: 'Ideas, comerciales, ficción y universos para marcas y agencias.',
    hybridTitle: 'Filmamos lo real. Creamos lo imposible.',
    hybridText: "Rodaje real, dirección creativa y postproducción con IA. Contamos con equipos de filmación y estudio de postproducción.",
    caseLabel: 'Caso destacado · Producción híbrida',
    caseText: "Las dos partes combinan rodaje real con pantalla verde, escenarios creados con IA y composición digital.",
    caseAction: "Ver parte 2",
    stages: [['Rodaje', 'Actores, cámara, dirección y pantalla verde.'], ['Postproducción', 'Composición, montaje, VFX, color y sonido.'], ['Inteligencia artificial', 'Personajes, escenarios y mundos visuales a medida.']],
  },
  en: {
    production: 'Production', seeWork: 'See our work',
    manifestoTitle: 'Advertising people want to watch.',
    manifestoText: 'Our style combines disruptive humor, memorable characters and the ability to turn advertising into entertainment people genuinely want to watch.',
    portfolioTitle: 'Our work', portfolioText: 'Ideas, commercials, fiction and worlds for brands and agencies.',
    hybridTitle: 'We film the real. We create the impossible.',
    hybridText: "Live-action filming, creative direction and AI post-production. We have filming equipment and a post-production studio.",
    caseLabel: 'Featured case · Hybrid production',
    caseText: "Both parts combine live-action green-screen filming, AI-generated environments and digital compositing.",
    caseAction: "Watch part 2",
    stages: [['Live action', 'Actors, camera, direction and green screen.'], ['Post-production', 'Compositing, editing, VFX, color and sound.'], ['Artificial intelligence', 'Custom characters, environments and visual worlds.']],
  },
  pt: {
    production: 'Produção', seeWork: 'Ver trabalhos',
    manifestoTitle: 'Publicidade que as pessoas querem ver.',
    manifestoText: 'Nosso estilo combina humor disruptivo, personagens memoráveis e a capacidade de transformar publicidade em entretenimento que as pessoas querem assistir.',
    portfolioTitle: 'Trabalhos', portfolioText: 'Ideias, comerciais, ficção e universos para marcas e agências.',
    hybridTitle: 'Filmamos o real. Criamos o impossível.',
    hybridText: "Filmagem real, direção criativa e pós-produção com IA. Temos equipamentos de filmagem e estúdio de pós-produção.",
    caseLabel: 'Projeto em destaque · Produção híbrida', caseText: "As duas partes combinam filmagem real em chroma key, cenários criados com IA e composição digital.",
    caseAction: "Ver parte 2", stages: [['Filmagem', 'Atores, câmera, direção e chroma key.'], ['Pós-produção', 'Composição, montagem, VFX, cor e som.'], ['Inteligência artificial', 'Personagens, cenários e mundos visuais sob medida.']],
  },
  fr: {
    production: 'Production', seeWork: 'Voir nos projets',
    manifestoTitle: 'La publicité que l’on a envie de regarder.',
    manifestoText: 'Notre style associe humour disruptif, personnages mémorables et la capacité de transformer la publicité en un divertissement que le public a envie de regarder.',
    portfolioTitle: 'Nos projets', portfolioText: 'Des idées, des films publicitaires, des fictions et des univers pour les marques et les agences.',
    hybridTitle: 'Nous filmons le réel. Nous créons l’impossible.',
    hybridText: "Tournage réel, direction créative et postproduction IA. Nous disposons de matériel de tournage et d’un studio de postproduction.",
    caseLabel: 'Projet phare · Production hybride', caseText: "Les deux parties associent tournage réel sur fond vert, décors créés par IA et composition numérique.",
    caseAction: "Voir partie 2", stages: [['Tournage', 'Acteurs, caméra, direction et fond vert.'], ['Postproduction', 'Composition, montage, VFX, couleur et son.'], ['Intelligence artificielle', 'Personnages, décors et univers visuels sur mesure.']],
  },
  zh: {
    production: '制作', seeWork: '查看作品',
    manifestoTitle: '让人真正想看的广告。',
    manifestoText: '我们的风格融合打破常规的幽默和令人难忘的角色，将广告变成观众真正想看的娱乐内容。',
    portfolioTitle: '作品', portfolioText: '为品牌和代理商打造创意、广告、故事和视觉世界。',
    hybridTitle: '拍摄真实。创造不可能。',
    hybridText: "真人拍摄、创意指导及 AI 后期制作。我们拥有拍摄设备及后期制作工作室。",
    caseLabel: '精选案例 · 混合制作', caseText: "两部作品都将真人绿幕拍摄、AI 生成场景与数字合成相结合。",
    caseAction: "观看第二部", stages: [['真人拍摄', '演员、摄影、导演和绿幕。'], ['后期制作', '合成、剪辑、视觉特效、调色和声音。'], ['人工智能', '定制角色、场景和视觉世界。']],
  },
  hi: {
    production: 'प्रोडक्शन', seeWork: 'हमारा काम देखें',
    manifestoTitle: 'ऐसे विज्ञापन जिन्हें लोग देखना चाहें।',
    manifestoText: 'हमारी शैली परंपराओं को तोड़ने वाले हास्य, यादगार किरदारों और विज्ञापन को ऐसा मनोरंजन बनाने की क्षमता का मेल है जिसे लोग सच में देखना चाहते हैं।',
    portfolioTitle: 'हमारा काम', portfolioText: 'ब्रांडों और एजेंसियों के लिए विचार, विज्ञापन, कहानियाँ और नए संसार।',
    hybridTitle: 'हम वास्तविकता फिल्माते हैं। असंभव रचते हैं।',
    hybridText: "वास्तविक शूटिंग, रचनात्मक निर्देशन और AI पोस्ट-प्रोडक्शन। हमारे पास फिल्मांकन उपकरण और पोस्ट-प्रोडक्शन स्टूडियो हैं।",
    caseLabel: 'विशेष प्रोजेक्ट · हाइब्रिड प्रोडक्शन', caseText: "दोनों भागों में वास्तविक ग्रीन स्क्रीन शूटिंग, AI से निर्मित परिवेश और डिजिटल कंपोज़िटिंग शामिल हैं।",
    caseAction: "भाग 2 देखें", stages: [['शूटिंग', 'कलाकार, कैमरा, निर्देशन और ग्रीन स्क्रीन।'], ['पोस्ट-प्रोडक्शन', 'कंपोज़िटिंग, संपादन, VFX, रंग और ध्वनि।'], ['कृत्रिम बुद्धिमत्ता', 'विशेष किरदार, परिवेश और दृश्य संसार।']],
  },
  ar: {
    production: 'الإنتاج', seeWork: 'شاهد أعمالنا',
    manifestoTitle: 'إعلانات يرغب الناس في مشاهدتها.',
    manifestoText: 'يجمع أسلوبنا بين الفكاهة التي تكسر المألوف والشخصيات التي لا تُنسى والقدرة على تحويل الإعلان إلى ترفيه يرغب الجمهور حقًا في مشاهدته.',
    portfolioTitle: 'أعمالنا', portfolioText: 'أفكار وإعلانات وأعمال خيالية وعوالم إبداعية للعلامات التجارية والوكالات.',
    hybridTitle: 'نصوّر الواقع. ونبتكر المستحيل.',
    hybridText: "تصوير حقيقي وإخراج إبداعي وما بعد الإنتاج بالذكاء الاصطناعي. لدينا معدات تصوير واستوديو ما بعد الإنتاج.",
    caseLabel: 'مشروع مميز · إنتاج هجين', caseText: "يجمع الجزآن التصوير الحقيقي بالشاشة الخضراء والبيئات المولّدة بالذكاء الاصطناعي والتركيب الرقمي.",
    caseAction: "شاهد الجزء الثاني", stages: [['التصوير', 'ممثلون وكاميرا وإخراج وشاشة خضراء.'], ['ما بعد الإنتاج', 'تركيب ومونتاج ومؤثرات بصرية وألوان وصوت.'], ['الذكاء الاصطناعي', 'شخصيات وبيئات وعوالم بصرية مصممة خصيصًا.']],
  },
  bn: {
    production: 'প্রোডাকশন', seeWork: 'আমাদের কাজ দেখুন',
    manifestoTitle: 'বিজ্ঞাপন যা মানুষ দেখতে চায়।',
    manifestoText: 'আমাদের শৈলীতে রয়েছে প্রচলিত ধারা ভাঙা হাস্যরস, স্মরণীয় চরিত্র এবং বিজ্ঞাপনকে এমন বিনোদনে পরিণত করার ক্ষমতা যা মানুষ সত্যিই দেখতে চায়।',
    portfolioTitle: 'আমাদের কাজ', portfolioText: 'ব্র্যান্ড ও এজেন্সির জন্য ধারণা, বিজ্ঞাপন, কল্পকাহিনি ও নতুন জগৎ।',
    hybridTitle: 'বাস্তবকে ধারণ করি। অসম্ভবকে সৃষ্টি করি।',
    hybridText: "বাস্তব শুটিং, সৃজনশীল নির্দেশনা ও AI পোস্ট-প্রোডাকশন। আমাদের শুটিং সরঞ্জাম ও পোস্ট-প্রোডাকশন স্টুডিও রয়েছে।",
    caseLabel: 'বিশেষ প্রকল্প · হাইব্রিড প্রোডাকশন', caseText: "দুটি অংশেই বাস্তব গ্রিন স্ক্রিন শুটিং, AI-তৈরি পরিবেশ ও ডিজিটাল কম্পোজিটিং একত্র করা হয়েছে।",
    caseAction: "দ্বিতীয় অংশ দেখুন", stages: [['শুটিং', 'অভিনেতা, ক্যামেরা, পরিচালনা ও গ্রিন স্ক্রিন।'], ['পোস্ট-প্রোডাকশন', 'কম্পোজিটিং, সম্পাদনা, VFX, রং ও শব্দ।'], ['কৃত্রিম বুদ্ধিমত্তা', 'বিশেষ চরিত্র, পরিবেশ ও দৃশ্যজগৎ।']],
  },
  ru: {
    production: 'Производство', seeWork: 'Смотреть работы',
    manifestoTitle: 'Реклама, которую хочется смотреть.',
    manifestoText: 'Наш стиль объединяет нестандартный юмор, запоминающихся персонажей и умение превращать рекламу в развлечение, которое действительно хочется смотреть.',
    portfolioTitle: 'Наши работы', portfolioText: 'Идеи, реклама, художественные фильмы и миры для брендов и агентств.',
    hybridTitle: 'Снимаем реальное. Создаём невозможное.',
    hybridText: "Реальные съёмки, креативная режиссура и ИИ-постпродакшн. У нас есть съёмочное оборудование и студия постпродакшна.",
    caseLabel: 'Избранный проект · Гибридное производство', caseText: "Обе части сочетают реальные съёмки на зелёном фоне, созданные ИИ декорации и цифровой композитинг.",
    caseAction: "Смотреть часть 2", stages: [['Съёмка', 'Актёры, камера, режиссура и зелёный фон.'], ['Постпродакшн', 'Композиция, монтаж, VFX, цвет и звук.'], ['Искусственный интеллект', 'Персонажи, декорации и визуальные миры на заказ.']],
  },
  id: {
    production: 'Produksi', seeWork: 'Lihat karya',
    manifestoTitle: 'Iklan yang ingin ditonton orang.',
    manifestoText: 'Gaya kami memadukan humor disruptif, karakter yang tak terlupakan, dan kemampuan mengubah iklan menjadi hiburan yang benar-benar ingin ditonton orang.',
    portfolioTitle: 'Karya kami', portfolioText: 'Ide, iklan, fiksi, dan dunia visual untuk merek serta agensi.',
    hybridTitle: 'Kami merekam yang nyata. Menciptakan yang mustahil.',
    hybridText: "Syuting nyata, arahan kreatif, dan pascaproduksi AI. Kami memiliki peralatan syuting dan studio pascaproduksi.",
    caseLabel: 'Proyek unggulan · Produksi hibrida', caseText: "Kedua bagian memadukan syuting nyata dengan layar hijau, lingkungan buatan AI, dan komposit digital.",
    caseAction: "Tonton bagian 2", stages: [['Syuting', 'Aktor, kamera, arahan, dan layar hijau.'], ['Pascaproduksi', 'Komposit, penyuntingan, VFX, warna dan suara.'], ['Kecerdasan buatan', 'Karakter, lingkungan dan dunia visual khusus.']],
  },
};

type OdpCopy = {
  collaboration: string;
  currentWork: string;
  comparison: string;
  chromaLabel: string;
  finalLabel: string;
  pause: string;
  play: string;
};

const ODP_COPY: Record<string, OdpCopy> = {
  es: { collaboration: 'Trabajamos actualmente con', currentWork: "Realizamos piezas híbridas para Mario Pergolini en eltrece.", comparison: 'Recreación visual del croma a partir de un fotograma de Cien Viejos 2.', chromaLabel: 'Croma · recreación', finalLabel: 'Postproducción + IA', pause: 'Pausar comparación', play: 'Reproducir comparación' },
  en: { collaboration: 'Currently working with', currentWork: "We produce hybrid pieces for Mario Pergolini on eltrece.", comparison: 'Visual reconstruction of the green screen from a Cien Viejos 2 frame.', chromaLabel: 'Green screen · recreation', finalLabel: 'Post-production + AI', pause: 'Pause comparison', play: 'Play comparison' },
  pt: { collaboration: 'Trabalhamos atualmente com', currentWork: "Realizamos peças híbridas para Mario Pergolini no eltrece.", comparison: 'Recriação visual do chroma key a partir de um fotograma de Cien Viejos 2.', chromaLabel: 'Chroma · recriação', finalLabel: 'Pós-produção + IA', pause: 'Pausar comparação', play: 'Reproduzir comparação' },
  fr: { collaboration: 'Collaboration actuelle', currentWork: "Nous réalisons des pièces hybrides pour Mario Pergolini sur eltrece.", comparison: 'Reconstitution visuelle du fond vert à partir d’une image de Cien Viejos 2.', chromaLabel: 'Fond vert · reconstitution', finalLabel: 'Postproduction + IA', pause: 'Mettre en pause', play: 'Relancer la comparaison' },
  zh: { collaboration: '当前合作', currentWork: "我们为 eltrece 的 Mario Pergolini 制作混合作品。", comparison: '基于 Cien Viejos 2 画面进行的绿幕视觉重现。', chromaLabel: '绿幕 · 重现', finalLabel: 'AI 后期制作', pause: '暂停对比', play: '播放对比' },
  hi: { collaboration: 'वर्तमान सहयोग', currentWork: "हम eltrece पर Mario Pergolini के लिए हाइब्रिड वीडियो बनाते हैं।", comparison: 'Cien Viejos 2 के एक फ्रेम से ग्रीन स्क्रीन का दृश्य पुनर्निर्माण।', chromaLabel: 'ग्रीन स्क्रीन · पुनर्निर्माण', finalLabel: 'पोस्ट-प्रोडक्शन + AI', pause: 'तुलना रोकें', play: 'तुलना चलाएँ' },
  ar: { collaboration: 'تعاون حالي', currentWork: "ننتج أعمالًا هجينة لماريو بيرغوليني على eltrece.", comparison: 'إعادة إنشاء بصرية للشاشة الخضراء من لقطة من Cien Viejos 2.', chromaLabel: 'شاشة خضراء · إعادة إنشاء', finalLabel: 'ما بعد الإنتاج + AI', pause: 'إيقاف المقارنة مؤقتًا', play: 'تشغيل المقارنة' },
  bn: { collaboration: 'বর্তমান সহযোগিতা', currentWork: "আমরা eltrece-তে Mario Pergolini-এর জন্য হাইব্রিড ভিডিও তৈরি করি।", comparison: 'Cien Viejos 2-এর একটি ফ্রেম থেকে গ্রিন স্ক্রিনের দৃশ্যগত পুনর্নির্মাণ।', chromaLabel: 'গ্রিন স্ক্রিন · পুনর্নির্মাণ', finalLabel: 'পোস্ট-প্রোডাকশন + AI', pause: 'তুলনা থামান', play: 'তুলনা চালান' },
  ru: { collaboration: 'Текущее сотрудничество', currentWork: "Мы создаём гибридные ролики для Марио Перголини на eltrece.", comparison: 'Визуальная реконструкция хромакея по кадру из Cien Viejos 2.', chromaLabel: 'Хромакей · реконструкция', finalLabel: 'Постпродакшн + ИИ', pause: 'Приостановить сравнение', play: 'Воспроизвести сравнение' },
  id: { collaboration: 'Kolaborasi saat ini', currentWork: "Kami membuat video hibrida untuk Mario Pergolini di eltrece.", comparison: 'Rekonstruksi visual layar hijau dari frame Cien Viejos 2.', chromaLabel: 'Layar hijau · rekonstruksi', finalLabel: 'Pascaproduksi + AI', pause: 'Jeda perbandingan', play: 'Putar perbandingan' },
};

type FeaturedCopy = { hybridBadge: string; watchPartOne: string; egresanLabel: string; egresanText: string; egresanAction: string };
const FEATURED_COPY: Record<string, FeaturedCopy> = {
  es: {"hybridBadge": "HÍBRIDO", "watchPartOne": "Ver parte 1", "egresanLabel": "Caso destacado · Tráiler", "egresanText": "Tráiler realizado para OTRO DÍA PERDIDO, el programa de Mario Pergolini en eltrece.", "egresanAction": "Ver tráiler"},
  en: {"hybridBadge": "HYBRID", "watchPartOne": "Watch part 1", "egresanLabel": "Featured case · Trailer", "egresanText": "Trailer produced for OTRO DÍA PERDIDO, Mario Pergolini’s show on eltrece.", "egresanAction": "Watch trailer"},
  pt: {"hybridBadge": "HÍBRIDO", "watchPartOne": "Ver parte 1", "egresanLabel": "Projeto em destaque · Trailer", "egresanText": "Trailer realizado para OTRO DÍA PERDIDO, o programa de Mario Pergolini no eltrece.", "egresanAction": "Ver trailer"},
  fr: {"hybridBadge": "HYBRIDE", "watchPartOne": "Voir partie 1", "egresanLabel": "Projet phare · Bande-annonce", "egresanText": "Bande-annonce réalisée pour OTRO DÍA PERDIDO, l’émission de Mario Pergolini sur eltrece.", "egresanAction": "Voir la bande-annonce"},
  zh: {"hybridBadge": "混合制作", "watchPartOne": "观看第一部", "egresanLabel": "精选案例 · 预告片", "egresanText": "为 eltrece 的 Mario Pergolini 节目 OTRO DÍA PERDIDO 制作的预告片。", "egresanAction": "观看预告片"},
  hi: {"hybridBadge": "हाइब्रिड", "watchPartOne": "भाग 1 देखें", "egresanLabel": "विशेष प्रोजेक्ट · ट्रेलर", "egresanText": "eltrece पर Mario Pergolini के कार्यक्रम OTRO DÍA PERDIDO के लिए बनाया गया ट्रेलर।", "egresanAction": "ट्रेलर देखें"},
  ar: {"hybridBadge": "هجين", "watchPartOne": "شاهد الجزء الأول", "egresanLabel": "مشروع مميز · إعلان تشويقي", "egresanText": "إعلان تشويقي لبرنامج OTRO DÍA PERDIDO الذي يقدمه Mario Pergolini على eltrece.", "egresanAction": "شاهد الإعلان"},
  bn: {"hybridBadge": "হাইব্রিড", "watchPartOne": "প্রথম অংশ দেখুন", "egresanLabel": "বিশেষ প্রকল্প · ট্রেলার", "egresanText": "eltrece-তে Mario Pergolini-এর OTRO DÍA PERDIDO অনুষ্ঠানের জন্য তৈরি ট্রেলার।", "egresanAction": "ট্রেলার দেখুন"},
  ru: {"hybridBadge": "ГИБРИД", "watchPartOne": "Смотреть часть 1", "egresanLabel": "Избранный проект · Трейлер", "egresanText": "Трейлер для OTRO DÍA PERDIDO, программы Марио Перголини на eltrece.", "egresanAction": "Смотреть трейлер"},
  id: {"hybridBadge": "HIBRIDA", "watchPartOne": "Tonton bagian 1", "egresanLabel": "Proyek unggulan · Trailer", "egresanText": "Trailer untuk OTRO DÍA PERDIDO, acara Mario Pergolini di eltrece.", "egresanAction": "Tonton trailer"},
};

export function getStudioCopy(language: string) {
  return { ...(STUDIO_COPY[language] || STUDIO_COPY.en), ...(ODP_COPY[language] || ODP_COPY.en), ...(FEATURED_COPY[language] || FEATURED_COPY.en) };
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

export function StudioHero({ hero, copy, onWork, onProduction, pressSticker }: {
  hero: { eyebrow: string; title1: string; title2: string; title3: string; aiLabel: string; subtitle: string };
  copy: V2Copy;
  onWork: () => void;
  onProduction: () => void;
  pressSticker: ReactNode;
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
      {pressSticker}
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

function ChromaComparison({ copy }: { copy: OdpCopy }) {
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [pointerActive, setPointerActive] = useState(false);
  const [keyboardActive, setKeyboardActive] = useState(false);
  const position = useMotionValue(50);
  const clipPath = useTransform(position, value => `inset(0 ${100 - value}% 0 0)`);
  const dividerLeft = useTransform(position, value => `${value}%`);
  const handle = useRef<HTMLDivElement>(null);
  useMotionValueEvent(position, 'change', value => {
    handle.current?.setAttribute('aria-valuenow', String(Math.round(value)));
  });

  useEffect(() => {
    if (paused || reducedMotion || pointerActive || keyboardActive) return;
    // Return smoothly from the visitor's chosen split, then restart the loop.
    let cancelled = false;
    const approach = animate(position, 0, { duration: Math.max(.2, position.get() / 85), ease: 'easeInOut' });
    let loop: ReturnType<typeof animate> | undefined;
    void approach.then(() => {
      if (!cancelled) loop = animate(position, [0, 0, 100, 100, 0], {
        duration: 7, times: [0, .12, .44, .58, 1], repeat: Infinity, ease: 'easeInOut',
      });
    });
    return () => { cancelled = true; approach.stop(); loop?.stop(); };
  }, [position, paused, reducedMotion, pointerActive, keyboardActive]);

  const moveDivider = (event: ReactPointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    position.stop();
    setPointerActive(true);
    position.set(Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100)));
  };

  return (
    <figure className="v2-comparison">
      <div className="v2-comparison-visual"
        onPointerEnter={event => { if (event.pointerType === 'mouse') moveDivider(event); }}
        onPointerMove={event => { if (event.pointerType === 'mouse' || event.currentTarget.hasPointerCapture(event.pointerId)) moveDivider(event); }}
        onPointerLeave={event => { if (!event.currentTarget.hasPointerCapture(event.pointerId)) setPointerActive(false); }}
        onPointerDown={event => {
          if (event.pointerType !== 'mouse' && !(event.target as HTMLElement).closest('button')) {
            event.currentTarget.setPointerCapture(event.pointerId);
            moveDivider(event);
          }
        }}
        onPointerUp={event => { if (event.pointerType !== 'mouse') setPointerActive(false); }}
        onPointerCancel={() => setPointerActive(false)}
        onLostPointerCapture={() => setPointerActive(false)}>
        <img className="v2-comparison-final" src="/mario-odp-final.webp" width="1280" height="720" loading="lazy" alt="Mario Pergolini · Cien Viejos 2" draggable={false} />
        <motion.img className="v2-comparison-chroma" style={{ clipPath }} src="/mario-odp-chroma.webp" width="1280" height="720" loading="lazy" alt="" aria-hidden="true" draggable={false} />
        <motion.div ref={handle} className="v2-comparison-divider" style={{ left: dividerLeft }} role="slider" tabIndex={0}
          aria-label={`${copy.chromaLabel} / ${copy.finalLabel}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={50}
          onFocus={event => { if (event.currentTarget.matches(':focus-visible')) { position.stop(); setKeyboardActive(true); } }}
          onBlur={() => setKeyboardActive(false)}
          onKeyDown={event => {
            const key = event.key;
            if (!['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) return;
            event.preventDefault();
            position.stop();
            setKeyboardActive(true);
            position.set(key === 'Home' ? 0 : key === 'End' ? 100 : Math.max(0, Math.min(100, position.get() + (key === 'ArrowRight' || key === 'ArrowUp' ? 5 : -5))));
          }}>
          <span className="v2-comparison-handle" aria-hidden="true"><ChevronsLeftRight size={17} /></span>
        </motion.div>
        <span className="v2-comparison-tag v2-comparison-tag-chroma">{copy.chromaLabel}</span>
        <span className="v2-comparison-tag v2-comparison-tag-final">{copy.finalLabel}</span>
        {!reducedMotion && <button type="button" className="v2-comparison-toggle" onClick={() => setPaused(value => !value)} aria-label={paused ? copy.play : copy.pause}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>}
      </div>
      <figcaption>{copy.comparison}</figcaption>
    </figure>
  );
}

export function HybridProduction({ copy }: { copy: V2Copy & OdpCopy & FeaturedCopy }) {
  return (
    <section id="produccion" aria-labelledby="hybrid-title" className="v2-hybrid">
      <StudioReveal className="v2-hybrid-content">
        <div className="v2-hybrid-overview">
          <p className="v2-kicker">{copy.caseLabel}</p>
          <span className="v2-hybrid-badge">{copy.hybridBadge}</span>
          <h2 id="hybrid-title">{copy.hybridTitle}</h2>
          <p className="v2-hybrid-lead">{copy.hybridText}</p>
          <div className="v2-partner">
            <p>{copy.collaboration}</p>
            <div className="v2-partner-logos">
              <img src="/eltrece-white.png" alt="eltrece" loading="lazy" />
              <span aria-hidden="true" />
              <img src="/otro-dia-perdido-white.png" alt="Otro Día Perdido" loading="lazy" />
            </div>
          </div>
        </div>
        <div className="v2-case-panel">
          <ChromaComparison copy={copy} />
          <div className="v2-case-caption">
            <h3>Cien Viejos</h3>
            <p>{copy.caseText}</p>
          </div>
        </div>
      </StudioReveal>
    </section>
  );
}

export function EgresanCase({ copy, onTrailer }: { copy: FeaturedCopy; onTrailer: () => void }) {
  return (
    <section className="v2-egresan-case" aria-labelledby="egresan-title">
      <StudioReveal className="v2-egresan-content">
        <p className="v2-kicker">{copy.egresanLabel}</p>
        <div className="v2-egresan-title-block">
          <span className="v2-egresan-credit">OTRO DÍA PERDIDO · ELTRECE</span>
          <h2 id="egresan-title">EGRESAN<span>.</span></h2>
          <p>{copy.egresanText}</p>
        </div>
        <button type="button" className="v2-button v2-button-dark" onClick={onTrailer}>{copy.egresanAction}<ArrowUpRight size={18} /></button>
      </StudioReveal>
    </section>
  );
}

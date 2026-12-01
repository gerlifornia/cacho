import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Camera, Clapperboard, Layers3, Pause, Play } from 'lucide-react';
import { useState } from 'react';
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
    manifestoText: 'Nuestro estilo se caracteriza por el humor disruptivo, personajes memorables y la capacidad de convertir una publicidad en entretenimiento que la gente quería ver.',
    portfolioTitle: 'Trabajos',
    portfolioText: 'Ideas, comerciales, ficción y universos para marcas y agencias.',
    hybridTitle: 'Filmamos lo real. Creamos lo imposible.',
    hybridText: 'Integramos rodaje tradicional, dirección creativa y postproducción con IA. Contamos con equipos de filmación y estudio de postproducción para darle escala cinematográfica a cualquier idea.',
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
    hybridText: 'We combine live-action filmmaking, creative direction and AI post-production. Our filming equipment and post-production studio give ideas cinematic scale.',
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
    hybridText: 'Integramos filmagem tradicional, direção criativa e pós-produção com IA. Temos equipamentos de filmagem e estúdio de pós-produção para dar escala cinematográfica às ideias.',
    caseLabel: 'Projeto em destaque · Produção híbrida', caseText: "As duas partes combinam filmagem real em chroma key, cenários criados com IA e composição digital.",
    caseAction: "Ver parte 2", stages: [['Filmagem', 'Atores, câmera, direção e chroma key.'], ['Pós-produção', 'Composição, montagem, VFX, cor e som.'], ['Inteligência artificial', 'Personagens, cenários e mundos visuais sob medida.']],
  },
  fr: {
    production: 'Production', seeWork: 'Voir nos projets',
    manifestoTitle: 'La publicité que l’on a envie de regarder.',
    manifestoText: 'Notre style associe humour disruptif, personnages mémorables et la capacité de transformer la publicité en un divertissement que le public a envie de regarder.',
    portfolioTitle: 'Nos projets', portfolioText: 'Des idées, des films publicitaires, des fictions et des univers pour les marques et les agences.',
    hybridTitle: 'Nous filmons le réel. Nous créons l’impossible.',
    hybridText: 'Nous réunissons tournage réel, direction créative et postproduction par IA. Notre matériel de tournage et notre studio de postproduction donnent aux idées une dimension cinématographique.',
    caseLabel: 'Projet phare · Production hybride', caseText: "Les deux parties associent tournage réel sur fond vert, décors créés par IA et composition numérique.",
    caseAction: "Voir partie 2", stages: [['Tournage', 'Acteurs, caméra, direction et fond vert.'], ['Postproduction', 'Composition, montage, VFX, couleur et son.'], ['Intelligence artificielle', 'Personnages, décors et univers visuels sur mesure.']],
  },
  zh: {
    production: '制作', seeWork: '查看作品',
    manifestoTitle: '让人真正想看的广告。',
    manifestoText: '我们的风格融合打破常规的幽默和令人难忘的角色，将广告变成观众真正想看的娱乐内容。',
    portfolioTitle: '作品', portfolioText: '为品牌和代理商打造创意、广告、故事和视觉世界。',
    hybridTitle: '拍摄真实。创造不可能。',
    hybridText: '我们结合真人拍摄、创意指导与 AI 后期制作。拍摄设备和后期制作工作室让创意拥有电影级规模。',
    caseLabel: '精选案例 · 混合制作', caseText: "两部作品都将真人绿幕拍摄、AI 生成场景与数字合成相结合。",
    caseAction: "观看第二部", stages: [['真人拍摄', '演员、摄影、导演和绿幕。'], ['后期制作', '合成、剪辑、视觉特效、调色和声音。'], ['人工智能', '定制角色、场景和视觉世界。']],
  },
  hi: {
    production: 'प्रोडक्शन', seeWork: 'हमारा काम देखें',
    manifestoTitle: 'ऐसे विज्ञापन जिन्हें लोग देखना चाहें।',
    manifestoText: 'हमारी शैली परंपराओं को तोड़ने वाले हास्य, यादगार किरदारों और विज्ञापन को ऐसा मनोरंजन बनाने की क्षमता का मेल है जिसे लोग सच में देखना चाहते हैं।',
    portfolioTitle: 'हमारा काम', portfolioText: 'ब्रांडों और एजेंसियों के लिए विचार, विज्ञापन, कहानियाँ और नए संसार।',
    hybridTitle: 'हम वास्तविकता फिल्माते हैं। असंभव रचते हैं।',
    hybridText: 'हम वास्तविक शूटिंग, रचनात्मक निर्देशन और AI पोस्ट-प्रोडक्शन को जोड़ते हैं। हमारे फिल्मांकन उपकरण और पोस्ट-प्रोडक्शन स्टूडियो विचारों को सिनेमाई आकार देते हैं।',
    caseLabel: 'विशेष प्रोजेक्ट · हाइब्रिड प्रोडक्शन', caseText: "दोनों भागों में वास्तविक ग्रीन स्क्रीन शूटिंग, AI से निर्मित परिवेश और डिजिटल कंपोज़िटिंग शामिल हैं।",
    caseAction: "भाग 2 देखें", stages: [['शूटिंग', 'कलाकार, कैमरा, निर्देशन और ग्रीन स्क्रीन।'], ['पोस्ट-प्रोडक्शन', 'कंपोज़िटिंग, संपादन, VFX, रंग और ध्वनि।'], ['कृत्रिम बुद्धिमत्ता', 'विशेष किरदार, परिवेश और दृश्य संसार।']],
  },
  ar: {
    production: 'الإنتاج', seeWork: 'شاهد أعمالنا',
    manifestoTitle: 'إعلانات يرغب الناس في مشاهدتها.',
    manifestoText: 'يجمع أسلوبنا بين الفكاهة التي تكسر المألوف والشخصيات التي لا تُنسى والقدرة على تحويل الإعلان إلى ترفيه يرغب الجمهور حقًا في مشاهدته.',
    portfolioTitle: 'أعمالنا', portfolioText: 'أفكار وإعلانات وأعمال خيالية وعوالم إبداعية للعلامات التجارية والوكالات.',
    hybridTitle: 'نصوّر الواقع. ونبتكر المستحيل.',
    hybridText: 'نجمع التصوير الحقيقي والإخراج الإبداعي وما بعد الإنتاج بالذكاء الاصطناعي. تمنح معدات التصوير واستوديو ما بعد الإنتاج أفكارنا بعدًا سينمائيًا.',
    caseLabel: 'مشروع مميز · إنتاج هجين', caseText: "يجمع الجزآن التصوير الحقيقي بالشاشة الخضراء والبيئات المولّدة بالذكاء الاصطناعي والتركيب الرقمي.",
    caseAction: "شاهد الجزء الثاني", stages: [['التصوير', 'ممثلون وكاميرا وإخراج وشاشة خضراء.'], ['ما بعد الإنتاج', 'تركيب ومونتاج ومؤثرات بصرية وألوان وصوت.'], ['الذكاء الاصطناعي', 'شخصيات وبيئات وعوالم بصرية مصممة خصيصًا.']],
  },
  bn: {
    production: 'প্রোডাকশন', seeWork: 'আমাদের কাজ দেখুন',
    manifestoTitle: 'বিজ্ঞাপন যা মানুষ দেখতে চায়।',
    manifestoText: 'আমাদের শৈলীতে রয়েছে প্রচলিত ধারা ভাঙা হাস্যরস, স্মরণীয় চরিত্র এবং বিজ্ঞাপনকে এমন বিনোদনে পরিণত করার ক্ষমতা যা মানুষ সত্যিই দেখতে চায়।',
    portfolioTitle: 'আমাদের কাজ', portfolioText: 'ব্র্যান্ড ও এজেন্সির জন্য ধারণা, বিজ্ঞাপন, কল্পকাহিনি ও নতুন জগৎ।',
    hybridTitle: 'বাস্তবকে ধারণ করি। অসম্ভবকে সৃষ্টি করি।',
    hybridText: 'বাস্তব শুটিং, সৃজনশীল পরিচালনা এবং AI পোস্ট-প্রোডাকশনকে একত্র করি। আমাদের শুটিং সরঞ্জাম ও পোস্ট-প্রোডাকশন স্টুডিও ধারণাকে চলচ্চিত্রের মাত্রা দেয়।',
    caseLabel: 'বিশেষ প্রকল্প · হাইব্রিড প্রোডাকশন', caseText: "দুটি অংশেই বাস্তব গ্রিন স্ক্রিন শুটিং, AI-তৈরি পরিবেশ ও ডিজিটাল কম্পোজিটিং একত্র করা হয়েছে।",
    caseAction: "দ্বিতীয় অংশ দেখুন", stages: [['শুটিং', 'অভিনেতা, ক্যামেরা, পরিচালনা ও গ্রিন স্ক্রিন।'], ['পোস্ট-প্রোডাকশন', 'কম্পোজিটিং, সম্পাদনা, VFX, রং ও শব্দ।'], ['কৃত্রিম বুদ্ধিমত্তা', 'বিশেষ চরিত্র, পরিবেশ ও দৃশ্যজগৎ।']],
  },
  ru: {
    production: 'Производство', seeWork: 'Смотреть работы',
    manifestoTitle: 'Реклама, которую хочется смотреть.',
    manifestoText: 'Наш стиль объединяет нестандартный юмор, запоминающихся персонажей и умение превращать рекламу в развлечение, которое действительно хочется смотреть.',
    portfolioTitle: 'Наши работы', portfolioText: 'Идеи, реклама, художественные фильмы и миры для брендов и агентств.',
    hybridTitle: 'Снимаем реальное. Создаём невозможное.',
    hybridText: 'Мы объединяем реальные съёмки, творческую режиссуру и постпродакшн с ИИ. Съёмочное оборудование и студия постпродакшна придают идеям кинематографический масштаб.',
    caseLabel: 'Избранный проект · Гибридное производство', caseText: "Обе части сочетают реальные съёмки на зелёном фоне, созданные ИИ декорации и цифровой композитинг.",
    caseAction: "Смотреть часть 2", stages: [['Съёмка', 'Актёры, камера, режиссура и зелёный фон.'], ['Постпродакшн', 'Композиция, монтаж, VFX, цвет и звук.'], ['Искусственный интеллект', 'Персонажи, декорации и визуальные миры на заказ.']],
  },
  id: {
    production: 'Produksi', seeWork: 'Lihat karya',
    manifestoTitle: 'Iklan yang ingin ditonton orang.',
    manifestoText: 'Gaya kami memadukan humor disruptif, karakter yang tak terlupakan, dan kemampuan mengubah iklan menjadi hiburan yang benar-benar ingin ditonton orang.',
    portfolioTitle: 'Karya kami', portfolioText: 'Ide, iklan, fiksi, dan dunia visual untuk merek serta agensi.',
    hybridTitle: 'Kami merekam yang nyata. Menciptakan yang mustahil.',
    hybridText: 'Kami menggabungkan pengambilan gambar nyata, arahan kreatif, dan pascaproduksi AI. Peralatan syuting dan studio pascaproduksi kami memberikan skala sinematik pada ide.',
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
  es: { collaboration: 'Trabajamos actualmente con', currentWork: 'Actualmente trabajamos para OTRO DÍA PERDIDO, el programa de Mario Pergolini en eltrece, en la realización híbrida de sus piezas. Combinamos filmación real con IA aplicada a la postproducción.', comparison: 'Recreación visual del croma a partir de un fotograma de Cien Viejos 2.', chromaLabel: 'Croma · recreación', finalLabel: 'Postproducción + IA', pause: 'Pausar comparación', play: 'Reproducir comparación' },
  en: { collaboration: 'Currently working with', currentWork: 'We currently work with OTRO DÍA PERDIDO, Mario Pergolini’s television show on eltrece, on hybrid production. We combine live-action filming with AI in post-production.', comparison: 'Visual reconstruction of the green screen from a Cien Viejos 2 frame.', chromaLabel: 'Green screen · recreation', finalLabel: 'Post-production + AI', pause: 'Pause comparison', play: 'Play comparison' },
  pt: { collaboration: 'Trabalhamos atualmente com', currentWork: 'Trabalhamos atualmente com OTRO DÍA PERDIDO, o programa de Mario Pergolini no eltrece, na produção híbrida. Combinamos filmagem real com IA na pós-produção.', comparison: 'Recriação visual do chroma key a partir de um fotograma de Cien Viejos 2.', chromaLabel: 'Chroma · recriação', finalLabel: 'Pós-produção + IA', pause: 'Pausar comparação', play: 'Reproduzir comparação' },
  fr: { collaboration: 'Collaboration actuelle', currentWork: 'Nous travaillons actuellement pour OTRO DÍA PERDIDO, l’émission de Mario Pergolini sur eltrece, en production hybride. Nous combinons tournage réel et IA en postproduction.', comparison: 'Reconstitution visuelle du fond vert à partir d’une image de Cien Viejos 2.', chromaLabel: 'Fond vert · reconstitution', finalLabel: 'Postproduction + IA', pause: 'Mettre en pause', play: 'Relancer la comparaison' },
  zh: { collaboration: '当前合作', currentWork: '我们目前为 eltrece 电视台 Mario Pergolini 主持的 OTRO DÍA PERDIDO 节目提供混合制作服务，将真人拍摄与 AI 后期制作相结合。', comparison: '基于 Cien Viejos 2 画面进行的绿幕视觉重现。', chromaLabel: '绿幕 · 重现', finalLabel: 'AI 后期制作', pause: '暂停对比', play: '播放对比' },
  hi: { collaboration: 'वर्तमान सहयोग', currentWork: 'हम वर्तमान में eltrece पर Mario Pergolini के कार्यक्रम OTRO DÍA PERDIDO के लिए हाइब्रिड प्रोडक्शन कर रहे हैं। हम वास्तविक शूटिंग और AI पोस्ट-प्रोडक्शन को जोड़ते हैं।', comparison: 'Cien Viejos 2 के एक फ्रेम से ग्रीन स्क्रीन का दृश्य पुनर्निर्माण।', chromaLabel: 'ग्रीन स्क्रीन · पुनर्निर्माण', finalLabel: 'पोस्ट-प्रोडक्शन + AI', pause: 'तुलना रोकें', play: 'तुलना चलाएँ' },
  ar: { collaboration: 'تعاون حالي', currentWork: 'نعمل حاليًا مع برنامج OTRO DÍA PERDIDO الذي يقدمه Mario Pergolini على eltrece في الإنتاج الهجين، من خلال الجمع بين التصوير الحقيقي والذكاء الاصطناعي في مرحلة ما بعد الإنتاج.', comparison: 'إعادة إنشاء بصرية للشاشة الخضراء من لقطة من Cien Viejos 2.', chromaLabel: 'شاشة خضراء · إعادة إنشاء', finalLabel: 'ما بعد الإنتاج + AI', pause: 'إيقاف المقارنة مؤقتًا', play: 'تشغيل المقارنة' },
  bn: { collaboration: 'বর্তমান সহযোগিতা', currentWork: 'আমরা বর্তমানে eltrece-তে Mario Pergolini-এর OTRO DÍA PERDIDO অনুষ্ঠানের জন্য হাইব্রিড প্রোডাকশনে কাজ করছি। বাস্তব শুটিং ও AI পোস্ট-প্রোডাকশনকে একত্র করছি।', comparison: 'Cien Viejos 2-এর একটি ফ্রেম থেকে গ্রিন স্ক্রিনের দৃশ্যগত পুনর্নির্মাণ।', chromaLabel: 'গ্রিন স্ক্রিন · পুনর্নির্মাণ', finalLabel: 'পোস্ট-প্রোডাকশন + AI', pause: 'তুলনা থামান', play: 'তুলনা চালান' },
  ru: { collaboration: 'Текущее сотрудничество', currentWork: 'Мы сейчас работаем над гибридным производством для OTRO DÍA PERDIDO, программы Марио Перголини на eltrece. Сочетаем реальные съёмки с постпродакшном на базе ИИ.', comparison: 'Визуальная реконструкция хромакея по кадру из Cien Viejos 2.', chromaLabel: 'Хромакей · реконструкция', finalLabel: 'Постпродакшн + ИИ', pause: 'Приостановить сравнение', play: 'Воспроизвести сравнение' },
  id: { collaboration: 'Kolaborasi saat ini', currentWork: 'Saat ini kami bekerja untuk OTRO DÍA PERDIDO, acara Mario Pergolini di eltrece, dalam produksi hibrida. Kami menggabungkan syuting nyata dengan AI dalam pascaproduksi.', comparison: 'Rekonstruksi visual layar hijau dari frame Cien Viejos 2.', chromaLabel: 'Layar hijau · rekonstruksi', finalLabel: 'Pascaproduksi + AI', pause: 'Jeda perbandingan', play: 'Putar perbandingan' },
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

const STAGE_ICONS = [Camera, Clapperboard, Layers3];
const STAGE_IMAGES = ['/mario-odp-chroma.webp', '/mario-odp-final.webp', '/studio-ai-stage.webp'];

function ChromaComparison({ copy }: { copy: OdpCopy }) {
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  return (
    <figure className="v2-comparison">
      <div className={`v2-comparison-visual ${paused || reducedMotion ? 'is-paused' : ''}`}>
        <img className="v2-comparison-final" src="/mario-odp-final.webp" width="1280" height="720" loading="lazy" alt="Mario Pergolini · Cien Viejos 2" />
        <img className="v2-comparison-chroma" src="/mario-odp-chroma.webp" width="1280" height="720" loading="lazy" alt="" aria-hidden="true" />
        <div className="v2-comparison-divider" aria-hidden="true" />
        <span className="v2-comparison-tag v2-comparison-tag-chroma">{copy.chromaLabel}</span>
        <span className="v2-comparison-tag v2-comparison-tag-final">{copy.finalLabel}</span>
        {!reducedMotion && <button type="button" className="v2-comparison-toggle" onClick={() => setPaused(value => !value)} aria-label={paused ? copy.play : copy.pause}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>}
      </div>
      <figcaption>{copy.comparison}</figcaption>
    </figure>
  );
}

export function HybridProduction({ copy, onCase, onPartOne }: { copy: V2Copy & OdpCopy & FeaturedCopy; onCase: () => void; onPartOne: () => void }) {
  const [activeStage, setActiveStage] = useState(0);
  return (
    <section id="produccion" aria-labelledby="hybrid-title" className="v2-hybrid">
      <StudioReveal className="v2-hybrid-content">
        <div>
          <p className="v2-kicker">{copy.caseLabel}</p>
          <span className="v2-hybrid-badge">{copy.hybridBadge}</span>
          <h2 id="hybrid-title">{copy.hybridTitle}</h2>
          <p className="v2-hybrid-lead">{copy.hybridText}</p>
          <div className="v2-odp-partner">
            <p>{copy.collaboration}</p>
            <strong>OTRO DÍA<br />PERDIDO<span>.</span></strong>
            <p>{copy.currentWork}</p>
          </div>
        </div>
        <div className="v2-case-panel">
          <ChromaComparison copy={copy} />
          <div className="v2-case-caption">
            <h3>Cien Viejos</h3>
            <p>{copy.caseText}</p>
            <div className="v2-case-actions">
              <button type="button" className="v2-button v2-button-dark" onClick={onPartOne}>{copy.watchPartOne}<ArrowUpRight size={15} /></button>
              <button type="button" className="v2-button v2-button-dark" onClick={onCase}>{copy.caseAction}<ArrowUpRight size={15} /></button>
            </div>
          </div>
        </div>
      </StudioReveal>
      <StudioReveal className="v2-stage-grid">
        {copy.stages.map(([title, detail], index) => {
          const Icon = STAGE_ICONS[index];
          const active = activeStage === index;
          return (
            <button key={title} type="button" className={`v2-stage v2-stage-${index} ${active ? 'is-active' : ''}`}
              aria-expanded={active} aria-controls={`stage-detail-${index}`}
              onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActiveStage(index); }}
              onFocus={() => setActiveStage(index)} onClick={() => setActiveStage(index)}>
              <img src={STAGE_IMAGES[index]} loading="lazy" alt="" aria-hidden="true" />
              <span className="v2-stage-shade" aria-hidden="true" />
              <span className="v2-stage-index"><Icon size={22} strokeWidth={1.8} /></span>
              <span className="v2-stage-copy">
                <strong>{title}</strong>
                <span id={`stage-detail-${index}`} hidden={!active}>{detail}</span>
              </span>
            </button>
          );
        })}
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

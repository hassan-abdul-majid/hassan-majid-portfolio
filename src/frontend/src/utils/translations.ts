import type { Language } from "../context/LanguageContext";

interface TranslationDict {
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    experience: string;
    contact: string;
  };
  hero: {
    greeting: string;
    name: string;
    title: string;
    tagline: string;
    cta_primary: string;
    cta_secondary: string;
  };
  about: {
    title: string;
    bio: string;
    bio2: string;
    download_resume: string;
  };
  skills: {
    title: string;
    subtitle: string;
    technical: string;
    professional: string;
  };
  projects: {
    title: string;
    subtitle: string;
    view_code: string;
    live_demo: string;
    featured: string;
  };
  experience: {
    title: string;
    subtitle: string;
    services: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    name_label: string;
    email_label: string;
    message_label: string;
    submit: string;
    success_msg: string;
  };
  footer: {
    rights: string;
    built_with: string;
    connect: string;
  };
  github_stats: {
    title: string;
  };
}

type Translations = Record<Language, TranslationDict>;

export const translations: Translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    hero: {
      greeting: "Hello, I'm",
      name: "Hassan Majid",
      title: "Frontend Developer",
      tagline:
        "Crafting high-performance web experiences with React, Tailwind CSS & modern JavaScript.",
      cta_primary: "View My Work",
      cta_secondary: "Download Resume",
    },
    about: {
      title: "About Me",
      bio: "I'm a passionate Frontend Developer specializing in modern UI/UX, high-performance applications, and scalable React architectures. I transform complex ideas into beautiful, intuitive digital experiences.",
      bio2: "With deep expertise in the React ecosystem, TypeScript, and CSS animations, I build interfaces that are not just visually stunning but also accessible, performant, and production-ready.",
      download_resume: "Download Resume",
    },
    skills: {
      title: "Skills & Expertise",
      subtitle:
        "Technologies and methodologies I use to build exceptional digital products.",
      technical: "Technical Skills",
      professional: "Professional Skills",
    },
    projects: {
      title: "Featured Projects",
      subtitle:
        "A curated selection of projects that showcase my technical range and design sensibility.",
      view_code: "View Code",
      live_demo: "Live Demo",
      featured: "Featured",
    },
    experience: {
      title: "Experience & Services",
      subtitle: "What I bring to the table — from ideation to deployment.",
      services: "Services",
    },
    testimonials: {
      title: "Client Testimonials",
      subtitle: "What collaborators and clients say about working with me.",
    },
    contact: {
      title: "Get In Touch",
      subtitle:
        "Have a project in mind? I'd love to hear about it. Let's build something great together.",
      name_label: "Full Name",
      email_label: "Email Address",
      message_label: "Your Message",
      submit: "Send Message",
      success_msg: "Message sent successfully! I'll get back to you soon.",
    },
    footer: {
      rights: "All rights reserved.",
      built_with: "Built with React & Tailwind CSS",
      connect: "Connect with me",
    },
    github_stats: {
      title: "GitHub Activity",
    },
  },

  zh: {
    nav: {
      home: "首页",
      about: "关于",
      skills: "技能",
      projects: "项目",
      experience: "经验",
      contact: "联系",
    },
    hero: {
      greeting: "你好，我是",
      name: "Hassan Majid",
      title: "前端开发工程师",
      tagline: "用 React、Tailwind CSS 和现代 JavaScript 构建高性能 Web 体验。",
      cta_primary: "查看我的作品",
      cta_secondary: "下载简历",
    },
    about: {
      title: "关于我",
      bio: "我是一名充满激情的前端开发工程师，专注于现代 UI/UX、高性能应用和可扩展的 React 架构。我将复杂的想法转化为美观、直观的数字体验。",
      bio2: "凭借对 React 生态系统、TypeScript 和 CSS 动画的深厚专业知识，我构建的界面不仅视觉震撼，而且易于访问、性能卓越，随时可投入生产。",
      download_resume: "下载简历",
    },
    skills: {
      title: "技能与专长",
      subtitle: "我用来构建卓越数字产品的技术和方法论。",
      technical: "技术技能",
      professional: "专业技能",
    },
    projects: {
      title: "精选项目",
      subtitle: "展示我技术广度和设计感的精选项目集。",
      view_code: "查看代码",
      live_demo: "在线演示",
      featured: "精选",
    },
    experience: {
      title: "经验与服务",
      subtitle: "从构思到部署，我能提供的一切。",
      services: "服务",
    },
    testimonials: {
      title: "客户评价",
      subtitle: "合作者和客户对与我合作的评价。",
    },
    contact: {
      title: "联系我",
      subtitle: "有项目想法？我很乐意听听。让我们一起打造精彩作品。",
      name_label: "全名",
      email_label: "电子邮箱",
      message_label: "您的留言",
      submit: "发送消息",
      success_msg: "消息已发送成功！我会尽快回复您。",
    },
    footer: {
      rights: "版权所有。",
      built_with: "使用 React 和 Tailwind CSS 构建",
      connect: "与我联系",
    },
    github_stats: {
      title: "GitHub 动态",
    },
  },

  ar: {
    nav: {
      home: "الرئيسية",
      about: "عني",
      skills: "المهارات",
      projects: "المشاريع",
      experience: "الخبرة",
      contact: "تواصل",
    },
    hero: {
      greeting: "مرحباً، أنا",
      name: "حسن ماجد",
      title: "مطوّر واجهات أمامية",
      tagline:
        "أصنع تجارب ويب عالية الأداء باستخدام React و Tailwind CSS وجافاسكريبت الحديث.",
      cta_primary: "عرض أعمالي",
      cta_secondary: "تحميل السيرة الذاتية",
    },
    about: {
      title: "عني",
      bio: "أنا مطوّر واجهات أمامية شغوف، متخصص في تصميم UI/UX الحديث والتطبيقات عالية الأداء ومعماريات React القابلة للتوسع. أحوّل الأفكار المعقدة إلى تجارب رقمية جميلة وبديهية.",
      bio2: "بفضل خبرتي العميقة في نظام React البيئي وTypeScript وحركات CSS، أبني واجهات مذهلة بصرياً وسهلة الوصول وعالية الأداء وجاهزة للإنتاج.",
      download_resume: "تحميل السيرة الذاتية",
    },
    skills: {
      title: "المهارات والخبرات",
      subtitle:
        "التقنيات والمنهجيات التي أستخدمها لبناء منتجات رقمية استثنائية.",
      technical: "المهارات التقنية",
      professional: "المهارات المهنية",
    },
    projects: {
      title: "المشاريع المميزة",
      subtitle: "مجموعة منتقاة من المشاريع تعكس نطاقي التقني وحسي التصميمي.",
      view_code: "عرض الكود",
      live_demo: "عرض مباشر",
      featured: "مميز",
    },
    experience: {
      title: "الخبرة والخدمات",
      subtitle: "ما أقدمه من الفكرة حتى النشر.",
      services: "الخدمات",
    },
    testimonials: {
      title: "آراء العملاء",
      subtitle: "ما يقوله المتعاونون والعملاء عن العمل معي.",
    },
    contact: {
      title: "تواصل معي",
      subtitle: "هل لديك مشروع في ذهنك؟ يسعدني سماعه. لنبني شيئاً رائعاً معاً.",
      name_label: "الاسم الكامل",
      email_label: "البريد الإلكتروني",
      message_label: "رسالتك",
      submit: "إرسال الرسالة",
      success_msg: "تم إرسال رسالتك بنجاح! سأرد عليك قريباً.",
    },
    footer: {
      rights: "جميع الحقوق محفوظة.",
      built_with: "مبني بـ React و Tailwind CSS",
      connect: "تواصل معي",
    },
    github_stats: {
      title: "نشاط GitHub",
    },
  },

  ur: {
    nav: {
      home: "ہوم",
      about: "میرے بارے میں",
      skills: "مہارتیں",
      projects: "پراجیکٹس",
      experience: "تجربہ",
      contact: "رابطہ",
    },
    hero: {
      greeting: "ہیلو، میں ہوں",
      name: "حسن ماجد",
      title: "فرنٹ اینڈ ڈیولپر",
      tagline:
        "React، Tailwind CSS اور جدید JavaScript سے اعلیٰ کارکردگی کے ویب تجربات تخلیق کرتا ہوں۔",
      cta_primary: "میرا کام دیکھیں",
      cta_secondary: "ریزیومے ڈاؤنلوڈ کریں",
    },
    about: {
      title: "میرے بارے میں",
      bio: "میں ایک پرجوش فرنٹ اینڈ ڈیولپر ہوں جو جدید UI/UX، اعلیٰ کارکردگی کی ایپلیکیشنز اور قابلِ توسیع React آرکیٹیکچر میں مہارت رکھتا ہے۔ میں پیچیدہ خیالات کو خوبصورت اور بدیہی ڈیجیٹل تجربات میں بدلتا ہوں۔",
      bio2: "React ایکوسسٹم، TypeScript اور CSS اینیمیشنز میں گہری مہارت کے ساتھ، میں ایسے انٹرفیس بناتا ہوں جو نہ صرف بصری طور پر شاندار ہوتے ہیں بلکہ قابلِ رسائی، تیز اور پروڈکشن کے لیے تیار بھی ہوتے ہیں۔",
      download_resume: "ریزیومے ڈاؤنلوڈ کریں",
    },
    skills: {
      title: "مہارتیں اور مہارت",
      subtitle:
        "وہ ٹیکنالوجیز اور طریقہ کار جو میں شاندار ڈیجیٹل مصنوعات بنانے کے لیے استعمال کرتا ہوں۔",
      technical: "تکنیکی مہارتیں",
      professional: "پیشہ ورانہ مہارتیں",
    },
    projects: {
      title: "نمایاں پراجیکٹس",
      subtitle:
        "منتخب پراجیکٹس کا مجموعہ جو میری تکنیکی وسعت اور ڈیزائن حس کو ظاہر کرتا ہے۔",
      view_code: "کوڈ دیکھیں",
      live_demo: "لائیو ڈیمو",
      featured: "نمایاں",
    },
    experience: {
      title: "تجربہ اور خدمات",
      subtitle: "خیال سے لے کر تعیناتی تک میں جو کچھ پیش کرتا ہوں۔",
      services: "خدمات",
    },
    testimonials: {
      title: "کلائنٹ تاثرات",
      subtitle: "تعاون کاروں اور کلائنٹس کے میرے ساتھ کام کرنے کے تجربات۔",
    },
    contact: {
      title: "رابطہ کریں",
      subtitle:
        "کوئی پراجیکٹ ذہن میں ہے؟ میں اسے سننا پسند کروں گا۔ مل کر کچھ شاندار بنائیں۔",
      name_label: "پورا نام",
      email_label: "ای میل ایڈریس",
      message_label: "آپ کا پیغام",
      submit: "پیغام بھیجیں",
      success_msg:
        "آپ کا پیغام کامیابی سے بھیج دیا گیا! میں جلد ہی جواب دوں گا۔",
    },
    footer: {
      rights: "جملہ حقوق محفوظ ہیں۔",
      built_with: "React اور Tailwind CSS سے بنایا گیا",
      connect: "مجھ سے جڑیں",
    },
    github_stats: {
      title: "GitHub سرگرمی",
    },
  },

  tr: {
    nav: {
      home: "Ana Sayfa",
      about: "Hakkımda",
      skills: "Yetenekler",
      projects: "Projeler",
      experience: "Deneyim",
      contact: "İletişim",
    },
    hero: {
      greeting: "Merhaba, ben",
      name: "Hassan Majid",
      title: "Frontend Geliştirici",
      tagline:
        "React, Tailwind CSS ve modern JavaScript ile yüksek performanslı web deneyimleri tasarlıyorum.",
      cta_primary: "Çalışmalarımı Gör",
      cta_secondary: "CV'mi İndir",
    },
    about: {
      title: "Hakkımda",
      bio: "Modern UI/UX, yüksek performanslı uygulamalar ve ölçeklenebilir React mimarileri konusunda uzmanlaşmış tutkulu bir Frontend Geliştirici'yim. Karmaşık fikirleri güzel, sezgisel dijital deneyimlere dönüştürüyorum.",
      bio2: "React ekosistemi, TypeScript ve CSS animasyonlarındaki derin uzmanlığımla; görsel olarak etkileyici, erişilebilir, yüksek performanslı ve üretime hazır arayüzler inşa ediyorum.",
      download_resume: "CV'mi İndir",
    },
    skills: {
      title: "Yetenekler ve Uzmanlık",
      subtitle:
        "Olağanüstü dijital ürünler oluşturmak için kullandığım teknolojiler ve metodolojiler.",
      technical: "Teknik Yetenekler",
      professional: "Profesyonel Yetenekler",
    },
    projects: {
      title: "Öne Çıkan Projeler",
      subtitle:
        "Teknik yelpazemi ve tasarım anlayışımı sergileyen seçilmiş projeler.",
      view_code: "Kodu Gör",
      live_demo: "Canlı Demo",
      featured: "Öne Çıkan",
    },
    experience: {
      title: "Deneyim ve Hizmetler",
      subtitle: "Fikirden dağıtıma kadar sunduklarım.",
      services: "Hizmetler",
    },
    testimonials: {
      title: "Müşteri Görüşleri",
      subtitle:
        "İş arkadaşlarım ve müşterilerimin benimle çalışma deneyimleri.",
    },
    contact: {
      title: "İletişime Geç",
      subtitle:
        "Aklında bir proje mi var? Duymak isterim. Birlikte harika bir şey inşa edelim.",
      name_label: "Ad Soyad",
      email_label: "E-posta Adresi",
      message_label: "Mesajınız",
      submit: "Mesaj Gönder",
      success_msg:
        "Mesajınız başarıyla gönderildi! En kısa sürede geri döneceğim.",
    },
    footer: {
      rights: "Tüm hakları saklıdır.",
      built_with: "React ve Tailwind CSS ile geliştirildi",
      connect: "Benimle bağlantı kur",
    },
    github_stats: {
      title: "GitHub Aktivitesi",
    },
  },
};

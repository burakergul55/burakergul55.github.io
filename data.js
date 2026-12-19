/**
 * ============================================================
 * BURAK ERGÜL — KURUMSAL DİJİTAL CV & PORTFOLYO VERİ MERKEZİ
 * ============================================================
 */

const YEARS_IN_IT = Math.max(14, new Date().getFullYear() - 2011);
const YEARS_AT_TURKCELL = Math.max(11, new Date().getFullYear() - 2014);

const PORTFOLIO_DATA = Object.freeze({
  // ---- GENEL PROFİL BİLGİLERİ ----
  profile: {
    name: "Burak Ergül",
    initials: "BE",
    avatar: "profil.jpg",
    email: "burakergul@hotmail.com.tr",
    phone: "+90 532 555 20 96",
    whatsapp: "905325552096",
    location: {
      tr: "Ankara, Türkiye",
      en: "Ankara, Turkey",
    },
    availability: {
      active: true,
      tr: "Turkcell Global Bilgi • Ankara Bölge IT Uzmanı",
      en: "Turkcell Global Bilgi • Ankara Regional IT Specialist",
    },
    cvFile: "",
  },

  // ---- DOĞRUDAN İLETİŞİM KANALLARI ----
  socials: [
    {
      name: "WhatsApp",
      handle: "+90 532 555 20 96",
      url: "https://wa.me/905325552096",
      icon: "whatsapp",
    },
    {
      name: "E-posta",
      handle: "burakergul@hotmail.com.tr",
      url: "mailto:burakergul@hotmail.com.tr",
      icon: "mail",
    },
    {
      name: "Telefon",
      handle: "+90 532 555 20 96",
      url: "tel:+905325552096",
      icon: "phone",
    },
  ],

  // ---- İSTATİSTİKLER (Animasyonlu Sayaçlar) ----
  stats: [
    {
      value: YEARS_IN_IT,
      suffix: "+",
      label: { tr: "Yıl Kesintisiz BT Deneyimi", en: "Years of IT Experience" },
    },
    {
      value: YEARS_AT_TURKCELL,
      suffix: "+",
      label: { tr: "Yıl Turkcell Global Bilgi", en: "Years at Turkcell Global Bilgi" },
    },
    {
      value: 300,
      suffix: "+",
      label: { tr: "Saat Sistem & Ağ Uzmanlığı", en: "Hrs Systems & Network Training" },
    },
    {
      value: 6,
      suffix: "",
      label: { tr: "Derece & Kurumsal Sertifika", en: "Degrees & Certifications" },
    },
  ],

  // ---- TEK SATIRA TAM SIĞAN DÖNEN ÜNVANLAR (Satır kayması yok) ----
  typingRoles: {
    tr: [
      "Bilgi Teknolojileri Uzmanı",
      "Microsoft Sistem Yöneticisi",
      "Web & AI Çözüm Geliştirici",
      "Dijital İçerik & Medya Uzmanı",
    ],
    en: [
      "IT Infrastructure Specialist",
      "Microsoft System Admin (MCP)",
      "Web & AI Solutions Builder",
      "AI Content & Digital Creator",
    ],
  },

  // ---- İNTERAKTİF TERMİNAL KART SEKMELERİ ----
  terminalTabs: {
    tr: [
      {
        id: "profile",
        label: "profil.json",
        lines: [
          { type: "brace", text: "{" },
          { type: "kv", key: "ad_soyad", val: '"Burak Ergül"', cls: "code-string" },
          { type: "kv", key: "pozisyon", val: '"BT Ankara Bölge Uzmanı"', cls: "code-string" },
          { type: "kv", key: "kurum", val: '"Turkcell Global Bilgi"', cls: "code-success" },
          { type: "kv", key: "deneyim_baslangic", val: "2011", cls: "code-number" },
          { type: "kv", key: "sertifika", val: '["Microsoft MCP", "Google Dijital"]', cls: "code-accent" },
          { type: "kv", key: "odak", val: '["Sistem", "Web", "AI", "YouTube"]', cls: "code-accent", last: true },
          { type: "brace", text: "}" },
        ],
      },
      {
        id: "infra",
        label: "altyapi.sh",
        lines: [
          { type: "comment", text: "# Kurumsal Sistem & Altyapı Yığını" },
          { type: "cmd", key: "OS & Dizin", val: "Windows Server • Active Directory • GPO" },
          { type: "cmd", key: "Sanallaştırma", val: "VMware vSphere • Microsoft Hyper-V" },
          { type: "cmd", key: "Mesajlaşma", val: "Microsoft Exchange Server" },
          { type: "cmd", key: "Depolama & Ağ", val: "NAS / Storage • Symantec • DrayTek" },
          { type: "cmd", key: "Operasyon", val: "Çağrı Merkezi BT • SLA & İş Sürekliliği" },
        ],
      },
      {
        id: "ai",
        label: "ai_stack.yml",
        lines: [
          { type: "comment", text: "# Üretken Yapay Zeka & Dijital Üretim" },
          { type: "kv", key: "modeller", val: '["Claude AI", "Google Gemini"]', cls: "code-accent" },
          { type: "kv", key: "web_tasarim", val: '"Modern, Mobil Öncelikli, Hızlı"', cls: "code-string" },
          { type: "kv", key: "youtube_ai", val: '"Otomasyonlu İçerik & AdSense Geliri"', cls: "code-success" },
          { type: "kv", key: "analitik", val: '"Veri Madenciliği + Google Pazarlama"', cls: "code-accent", last: true },
        ],
      },
    ],
    en: [
      {
        id: "profile",
        label: "profile.json",
        lines: [
          { type: "brace", text: "{" },
          { type: "kv", key: "name", val: '"Burak Ergül"', cls: "code-string" },
          { type: "kv", key: "role", val: '"Ankara Regional IT Specialist"', cls: "code-string" },
          { type: "kv", key: "company", val: '"Turkcell Global Bilgi"', cls: "code-success" },
          { type: "kv", key: "active_since", val: "2011", cls: "code-number" },
          { type: "kv", key: "credentials", val: '["Microsoft MCP", "Google Digital"]', cls: "code-accent" },
          { type: "kv", key: "focus", val: '["Systems", "Web", "AI", "YouTube"]', cls: "code-accent", last: true },
          { type: "brace", text: "}" },
        ],
      },
      {
        id: "infra",
        label: "infra.sh",
        lines: [
          { type: "comment", text: "# Enterprise Systems & Infrastructure Stack" },
          { type: "cmd", key: "Directory", val: "Windows Server • Active Directory • GPO" },
          { type: "cmd", key: "Virtualization", val: "VMware vSphere • Microsoft Hyper-V" },
          { type: "cmd", key: "Messaging", val: "Microsoft Exchange Server" },
          { type: "cmd", key: "Storage & Net", val: "NAS / Storage • Symantec • DrayTek" },
          { type: "cmd", key: "Operations", val: "Enterprise Call Center IT • High SLA" },
        ],
      },
      {
        id: "ai",
        label: "ai_stack.yml",
        lines: [
          { type: "comment", text: "# Generative AI & Digital Creation" },
          { type: "kv", key: "ai_models", val: '["Claude AI", "Google Gemini"]', cls: "code-accent" },
          { type: "kv", key: "web_dev", val: '"Modern, Mobile-First, High-Speed"', cls: "code-string" },
          { type: "kv", key: "youtube_ai", val: '"AI Media Pipeline & AdSense Revenue"', cls: "code-success" },
          { type: "kv", key: "analytics", val: '"Data Mining + Google Digital Marketing"', cls: "code-accent", last: true },
        ],
      },
    ],
  },

  // ---- BÖLÜM METİNLERİ (TR & EN) ----
  content: {
    tr: {
      nav: {
        about: "Hakkımda",
        skills: "Yetkinlikler",
        experience: "Deneyim",
        projects: "Projeler",
        certifications: "Eğitim & Sertifika",
        contact: "İletişim",
      },
      hero: {
        badgePrefix: "IT Specialist",
        bio: "2011'den bugüne kurumsal BT operasyonları, Microsoft sistem yönetimi ve sanallaştırma alanında derin saha deneyimine sahip; bu birikimi modern web geliştirme, Claude & Gemini yapay zeka projeleri ve AdSense gelirli dijital içerik üretimiyle birleştiren çok yönlü teknoloji uzmanıyım.",
        primaryCta: "WhatsApp'tan Ulaş",
        cvCta: "CV İndir / PDF",
        copyEmail: "E-postayı Kopyala",
        copied: "E-posta kopyalandı!",
        statusLabel: "DURUM",
        statusValue: "Aktif • Ankara",
        focusLabel: "UZMANLIK",
        focusValue: "Sistem • Web • AI • Dijital Medya",
        locationLabel: "KONUM",
      },
      sections: {
        aboutTag: "01 // HAKKIMDA",
        aboutTitle: "Kurumsal Altyapı Gücünü Yapay Zeka ve Modern Web ile Birleştiriyorum",
        aboutParagraphs: [
          "Bilgi teknolojileri kariyerime 2011 yılında donanım ve teknik servis operasyonlarıyla başladım; ardından kurumsal ağ/depolama (Symantec, DrayTek NAS & Storage) sistemleri ile kamu ve özel sektör sistem odalarında sunucu ve istemci kurulumları yöneterek uçtan uca altyapı uzmanlığı kazandım.",
          "2014 yılından bu yana Turkcell Grup şirketi Turkcell Global Bilgi bünyesinde Bilgi Teknolojileri Fonksiyonu Ankara Bölge Uzmanı olarak yüksek ölçekli çağrı merkezi operasyonlarının teknoloji sürekliliğini sağlıyorum. Kurumsal Microsoft sistem yönetimi ve sanallaştırma disiplinimi; modern web tasarımı, Claude & Gemini tabanlı yapay zeka projeleri, veri madenciliği ve Google AdSense gelirli AI YouTube içerik üretimiyle yeni nesil dijital çözümlere dönüştürüyorum.",
        ],
        highlights: [
          {
            icon: "server",
            title: "Microsoft Sistem & Sanallaştırma",
            desc: "Windows Server, Active Directory, Group Policy, Exchange Server, VMware ve Hyper-V ile ölçeklenebilir kurumsal altyapı yönetimi.",
          },
          {
            icon: "shield",
            title: "Kurumsal BT & Operasyon Sürekliliği",
            desc: "Yüksek hacimli çağrı merkezi desteği, sistem odası kurulumları, NAS/Storage yönetimi ve SLA odaklı olay müdahalesi.",
          },
          {
            icon: "sparkles",
            title: "Üretken Yapay Zeka (Claude & Gemini)",
            desc: "Prompt mühendisliği, iş akışı otomasyonu, akıllı asistan prototipleri ve yapay zeka destekli dijital ürün geliştirme.",
          },
          {
            icon: "code",
            title: "Modern Web & Dijital Büyüme",
            desc: "Mobil öncelikli yüksek hızlı web siteleri, AI destekli YouTube içerik üretimi, Google AdSense monetizasyonu ve dijital pazarlama.",
          },
        ],
        skillsTag: "02 // YETKİNLİKLER",
        skillsTitle: "Teknik Yetkinlik & Teknoloji Ekosistemi",
        skillsSubtitle:
          "15 yıla yaklaşan kurumsal sistem yönetimi disiplinini yeni nesil web, yapay zeka ve dijital pazarlama araçlarıyla harmanlıyorum.",
        experienceTag: "03 // KARİYER YOLCULUĞU",
        experienceTitle: "Profesyonel İş Deneyimi",
        projectsTag: "04 // PROJELER & ÇÖZÜM ALANLARI",
        projectsTitle: "Öne Çıkan Teknoloji & Dijital Projeler",
        projectsSubtitle:
          "Yapay zeka, dijital medya monetizasyonu, web geliştirme ve kurumsal sistem mimarisi odağındaki seçili çalışmalarım.",
        filterAll: "Tümü",
        certificationsTag: "05 // SERTİFİKALAR & EĞİTİM",
        certificationsTitle: "Kurumsal Sertifikalar ve Akademik Geçmiş",
        certsSubheading: "Sertifikalar & Uzmanlık Programları",
        eduSubheading: "Üniversite Eğitimi",
        contactTag: "06 // İLETİŞİM",
        contactTitle: "Projeleriniz İçin İletişime Geçin",
        contactSubtitle:
          "Kurumsal BT danışmanlığı, modern web sitesi geliştirme, Claude/Gemini tabanlı yapay zeka çözümleri veya iş birliği için doğrudan ulaşabilirsiniz.",
        quickLinksTitle: "Doğrudan İletişim Kanalları",
        sendEmailBtn: "E-posta Gönder",
        whatsappBtn: "WhatsApp'tan Yaz",
        footerText: "Bilgi Teknolojileri Uzmanı • Dijital CV & Portfolyo",
        backToTop: "Yukarı",
      },
    },
    en: {
      nav: {
        about: "About",
        skills: "Skills",
        experience: "Experience",
        projects: "Projects",
        certifications: "Credentials",
        contact: "Contact",
      },
      hero: {
        badgePrefix: "IT Specialist",
        bio: "Seasoned IT professional active since 2011—combining deep enterprise Microsoft administration, virtualization, and regional IT operations with modern web development, Claude & Gemini AI projects, and AdSense-monetized AI content creation.",
        primaryCta: "Message on WhatsApp",
        cvCta: "Download CV / PDF",
        copyEmail: "Copy Email",
        copied: "Email copied!",
        statusLabel: "STATUS",
        statusValue: "Active • Ankara",
        focusLabel: "EXPERTISE",
        focusValue: "Systems • Web • AI • Digital Media",
        locationLabel: "LOCATION",
      },
      sections: {
        aboutTag: "01 // ABOUT ME",
        aboutTitle: "Bridging Enterprise IT Reliability With Modern Web & Generative AI",
        aboutParagraphs: [
          "Starting my IT career in 2011 with hardware diagnostics and technical service, I expanded into configuring enterprise NAS/Storage and networking gear (Symantec, DrayTek) and leading server-room and client deployments across public and private institutions.",
          "Since 2014, I have served as the Ankara Regional IT Specialist at Turkcell Global Bilgi (a Turkcell Group company), ensuring uninterrupted IT continuity for high-volume call center operations. Beyond Microsoft infrastructure and virtualization, I design modern websites, build generative AI workflows with Claude and Gemini, and leverage digital marketing and data mining—including building AdSense-monetized AI YouTube content.",
        ],
        highlights: [
          {
            icon: "server",
            title: "Microsoft Systems & Virtualization",
            desc: "Scalable infrastructure management across Windows Server, Active Directory, GPO, Exchange Server, VMware, and Hyper-V.",
          },
          {
            icon: "shield",
            title: "Enterprise IT & Continuity",
            desc: "High-volume call center IT support, server room rollouts, NAS/Storage operations, and SLA-driven incident response.",
          },
          {
            icon: "sparkles",
            title: "Generative AI (Claude & Gemini)",
            desc: "Prompt engineering, intelligent automation workflows, AI prototypes, and next-gen productivity solutions.",
          },
          {
            icon: "code",
            title: "Modern Web & Digital Growth",
            desc: "High-speed responsive websites, AI-powered YouTube production, Google AdSense monetization, and digital marketing.",
          },
        ],
        skillsTag: "02 // SKILLS",
        skillsTitle: "Technical Expertise & Technology Stack",
        skillsSubtitle:
          "Blending over a decade of enterprise systems administration with modern web engineering, AI, and digital analytics.",
        experienceTag: "03 // CAREER TIMELINE",
        experienceTitle: "Professional Experience",
        projectsTag: "04 // PROJECTS & CAPABILITIES",
        projectsTitle: "Featured Tech & Digital Initiatives",
        projectsSubtitle:
          "Selected work spanning generative AI, YouTube monetization, web engineering, and enterprise IT infrastructure.",
        filterAll: "All",
        certificationsTag: "05 // CERTIFICATIONS & EDUCATION",
        certificationsTitle: "Certifications & Academic Background",
        certsSubheading: "Certifications & Specialized Training",
        eduSubheading: "Higher Education",
        contactTag: "06 // CONTACT",
        contactTitle: "Let's Build Something Impactful",
        contactSubtitle:
          "Reach out directly via WhatsApp or email for website development, Claude/Gemini AI projects, IT consulting, or collaborations.",
        quickLinksTitle: "Direct Contact Channels",
        sendEmailBtn: "Send Email",
        whatsappBtn: "Message on WhatsApp",
        footerText: "Information Technology Specialist • Digital CV & Portfolio",
        backToTop: "Top",
      },
    },
  },

  // ---- TEKNİK YETKİNLİKLER ----
  skillGroups: [
    {
      icon: "server",
      title: { tr: "Microsoft Sistem & Sanallaştırma", en: "Microsoft Systems & Virtualization" },
      items: [
        { name: "Active Directory & Group Policy (GPO)", level: 95 },
        { name: "Windows Server & Exchange Server", level: 92 },
        { name: "VMware vSphere & Microsoft Hyper-V", level: 90 },
        { name: "Sistem Odası Sunucu & İstemci Mimarisi", level: 94 },
      ],
    },
    {
      icon: "shield",
      title: { tr: "Kurumsal BT, Ağ & Depolama", en: "Enterprise IT, Network & Storage" },
      items: [
        { name: "Çağrı Merkezi & Bölge BT Operasyon Yönetimi", level: 96 },
        { name: "Sistem ve Ağ Yöneticiliği (BilgeAdam 300 Saat)", level: 91 },
        { name: "NAS, Storage & Ağ Cihazları (Symantec, DrayTek)", level: 89 },
        { name: "Donanım, Teknik Servis & SLA Olay Yönetimi", level: 95 },
      ],
    },
    {
      icon: "sparkles",
      title: { tr: "Yapay Zeka, Web & Dijital Pazarlama", en: "AI, Web & Digital Marketing" },
      items: [
        { name: "Claude & Gemini AI Proje Geliştirme", level: 91 },
        { name: "Modern Web Tasarımı & Frontend Geliştirme", level: 88 },
        { name: "AI YouTube İçerik Üretimi & Google AdSense", level: 88 },
        { name: "Online Pazarlama (Google) & Veri Madenciliği", level: 85 },
      ],
    },
  ],

  // ---- TEKNOLOJİ ETİKETLERİ ----
  techBadges: [
    "Microsoft MCP",
    "Windows Server",
    "Active Directory",
    "Group Policy",
    "Exchange Server",
    "VMware",
    "Hyper-V",
    "NAS & Storage",
    "Symantec",
    "DrayTek",
    "Claude AI",
    "Google Gemini",
    "Prompt Engineering",
    "YouTube AI Studio",
    "Google AdSense",
    "Web Development",
    "Google Dijital Pazarlama",
    "Veri Madenciliği",
  ],

  // ---- PROFESYONEL İŞ DENEYİMİ (2011 — GÜNÜMÜZ) ----
  experience: [
    {
      period: { tr: "2014 — Günümüz", en: "2014 — Present" },
      role: {
        tr: "Bilgi Teknolojileri Ankara Bölge Uzmanı",
        en: "IT Regional Specialist — Ankara",
      },
      company: "Turkcell Global Bilgi (Turkcell Grup)",
      location: { tr: "Ankara, Türkiye", en: "Ankara, Turkey" },
      summary: {
        tr: "Turkcell Grup şirketinde Bilgi Teknolojileri Fonksiyonu kapsamında Ankara bölge operasyonlarının yönetimi ve yüksek hacimli çağrı merkezi çalışanlarına kesintisiz kurumsal BT desteği.",
        en: "Leading regional IT support operations in Ankara within the IT Function of Turkcell Global Bilgi (Turkcell Group), ensuring high availability for large-scale call center teams.",
      },
      achievements: {
        tr: [
          "Yüksek tempolu çağrı merkezi operasyonlarında çalışan yüzlerce kullanıcının sistem, yazılım, ağ ve donanım süreçlerine uçtan uca SLA odaklı destek sağlanması.",
          "Active Directory, Group Policy, Exchange Server ile VMware ve Hyper-V sanallaştırma katmanlarında kurumsal sistem sürekliliğinin desteklenmesi.",
          "Bölge bazlı kritik olay (incident) müdahalesi, iş sürekliliği koordinasyonu ve son kullanıcı BT standartlarının sürekli iyileştirilmesi.",
        ],
        en: [
          "Delivering end-to-end SLA-driven hardware, software, and systems support for large-scale call center operations.",
          "Supporting enterprise continuity across Active Directory, Group Policy, Exchange Server, VMware, and Hyper-V.",
          "Coordinating regional critical incident response, endpoint standardization, and operational resilience in Ankara.",
        ],
      },
    },
    {
      period: { tr: "2012 — 2013", en: "2012 — 2013" },
      role: {
        tr: "Kurumsal Yazılım Destek & Sistem Kurulum Uzmanı",
        en: "Enterprise Software Support & Deployment Specialist",
      },
      company: "AMP Yazılım",
      location: { tr: "Ankara, Türkiye", en: "Ankara, Turkey" },
      summary: {
        tr: "Şirket bünyesinde geliştirilen kurumsal yazılımların kamu kurumları ve özel sektör sistem odalarındaki sunuculara ve istemcilere uçtan uca kurulumu ile kurum içi BT yönetimi.",
        en: "Managed end-to-end server-room and client deployments of proprietary company software across public institutions and private enterprises, alongside internal IT operations.",
      },
      achievements: {
        tr: [
          "Kamu kurumları ve özel sektör kuruluşlarının sistem odalarındaki sunuculara kurumsal yazılımların kurulum, yapılandırma ve devreye alma süreçlerinin yürütülmesi.",
          "Kurum genelinde istemci (client) kurulumları, erişim doğrulamaları ve sorunsuz canlıya geçiş (go-live) operasyonlarının tamamlanması.",
          "Şirket içi BT cihazları, ağ altyapısı ve çalışan iş istasyonlarının teknik destek ve bakım süreçlerinin yönetimi.",
        ],
        en: [
          "Installed and configured proprietary enterprise software on server-room infrastructure for public and private sector clients.",
          "Executed organization-wide client rollouts, connectivity verification, and smooth go-live transitions.",
          "Maintained internal IT assets and provided full technical support for employees and workstations.",
        ],
      },
    },
    {
      period: { tr: "2012", en: "2012" },
      role: {
        tr: "Kurumsal Teknik Servis & Ağ/Depolama Sorumlusu",
        en: "Technical Service & Storage/Network Specialist",
      },
      company: "Simet Teknoloji",
      location: { tr: "Ankara, Türkiye", en: "Ankara, Turkey" },
      summary: {
        tr: "Anlaşmalı kurumsal ağ, veri depolama ve güvenlik donanımlarının teknik servis, kurulum ve ileri düzey yapılandırma süreçlerinin yönetimi.",
        en: "Managed technical service, setup, and advanced configuration for contracted enterprise networking, security, and storage hardware.",
      },
      achievements: {
        tr: [
          "Symantec ve DrayTek başta olmak üzere kurumsal NAS, Storage, yedekleme ve modem cihazlarına kurulum ve yapılandırma desteği verilmesi.",
          "Kurumsal müşteri arızalarının kök neden analizi, donanım servis takibi ve kesintisiz veri erişimi için teknik çözümlerin üretilmesi.",
        ],
        en: [
          "Configured and supported enterprise NAS, Storage, backup, and modem hardware including Symantec and DrayTek.",
          "Conducted root-cause hardware diagnostics and technical service workflows to ensure client infrastructure stability.",
        ],
      },
    },
    {
      period: { tr: "2011", en: "2011" },
      role: {
        tr: "Teknik Servis & Donanım Destek Uzmanı",
        en: "Technical Service & Hardware Support Technician",
      },
      company: "Askom Bilgisayar",
      location: { tr: "Ankara, Türkiye", en: "Ankara, Turkey" },
      summary: {
        tr: "Teknik servise ulaşan bilgisayar ve çevre birimlerinin donanım arıza tespiti, sistem kurulumu ve kullanıcı teknik desteğinin sağlanması.",
        en: "Handled hardware diagnostics, component servicing, OS installations, and direct technical support for incoming service devices.",
      },
      achievements: {
        tr: [
          "Teknik servise gelen masaüstü, dizüstü ve donanım bileşenlerinin arıza tespiti, parça değişimi ve performans testlerinin gerçekleştirilmesi.",
          "İşletim sistemi kurulumu, sürücü optimizasyonu ve temel ağ/yazılım yapılandırmalarıyla BT kariyerinin güçlü donanım temelinin atılması.",
        ],
        en: [
          "Diagnosed hardware faults, performed component replacements, and validated stability for desktop and laptop devices.",
          "Executed OS installations, driver optimization, and software setups, building a solid hands-on hardware foundation.",
        ],
      },
    },
  ],

  // ---- ÖNE ÇIKAN PROJELER & ÇALIŞMA ALANLARI ----
  projects: [
    {
      category: "ai",
      categoryLabel: { tr: "Yapay Zeka & AI", en: "AI & Automation" },
      title: {
        tr: "Claude & Gemini Tabanlı Yapay Zeka Çözümleri",
        en: "Generative AI Solutions With Claude & Gemini",
      },
      desc: {
        tr: "Anthropic Claude ve Google Gemini modelleri üzerine kurulu; içerik üretimi, kodlama, dokümantasyon ve iş akışı otomasyonunu hızlandıran özel AI projeleri ve prompt mimarileri.",
        en: "Custom generative AI workflows, prompt architectures, and productivity automations built with Anthropic Claude and Google Gemini.",
      },
      metrics: { tr: "Claude & Gemini", en: "Claude & Gemini" },
      tags: ["Claude AI", "Google Gemini", "Prompt Engineering", "AI Workflows"],
    },
    {
      category: "ai",
      categoryLabel: { tr: "Yapay Zeka & AI", en: "AI & Automation" },
      title: {
        tr: "AI Destekli YouTube İçerik Stüdyosu & Google AdSense",
        en: "AI-Powered YouTube Studio & Google AdSense Monetization",
      },
      desc: {
        tr: "Yapay zeka araçlarıyla senaryo, görsel ve video kurgu süreçlerini otomatize ederek özgün YouTube içerikleri ürettim; izlenme ve etkileşim büyümesiyle Google AdSense üzerinden gelir elde ettim.",
        en: "Built an AI-assisted script, visual, and video production workflow for YouTube—scaling audience engagement and monetizing content via Google AdSense.",
      },
      metrics: { tr: "AdSense Gelirli", en: "AdSense Monetized" },
      tags: ["YouTube", "AI Video & Content", "Google AdSense", "Kanal Büyüme"],
    },
    {
      category: "web",
      categoryLabel: { tr: "Web & Dijital Büyüme", en: "Web & Digital Growth" },
      title: {
        tr: "Modern, Dinamik & Güvenli Web Siteleri",
        en: "Modern, Dynamic & Hardened Websites",
      },
      desc: {
        tr: "Kişisel markalar ve işletmeler için mobil öncelikli, milisaniyeler içinde yüklenen, animasyonlu, SEO uyumlu ve güvenlik başlıklarıyla sertleştirilmiş web deneyimleri.",
        en: "Mobile-first, ultra-fast, animated, SEO-ready, and security-hardened web experiences tailored for personal brands and businesses.",
      },
      metrics: { tr: "Mobil Öncelikli UI", en: "Mobile-First UI" },
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive UX", "CSP Security"],
    },
    {
      category: "web",
      categoryLabel: { tr: "Web & Dijital Büyüme", en: "Web & Digital Growth" },
      title: {
        tr: "Dijital Pazarlama, SEO & Web Analitik Stratejileri",
        en: "Digital Marketing, SEO & Web Analytics Strategy",
      },
      desc: {
        tr: "Google Dijital Atölye (23 modül) ve Galatasaray Üniversitesi Veri Madenciliği bilgi birikimini birleştirerek arama görünürlüğü, hedefleme ve veri odaklı dijital performans optimizasyonu.",
        en: "Combining Google Digital Workshop (23 modules) and Data Mining expertise to drive search visibility, audience targeting, and web analytics optimization.",
      },
      metrics: { tr: "Google • Veri Analitiği", en: "Google • Analytics" },
      tags: ["SEO", "Web Analizi", "Dijital Pazarlama", "Veri Madenciliği"],
    },
    {
      category: "infra",
      categoryLabel: { tr: "Sistem & Altyapı", en: "Systems & Infra" },
      title: {
        tr: "Microsoft Kurumsal Sistem & Sanallaştırma Mimarisi",
        en: "Microsoft Enterprise Systems & Virtualization",
      },
      desc: {
        tr: "Windows Server, Active Directory, Group Policy, Exchange Server, VMware ve Hyper-V üzerinde güvenli kimlik yönetimi, merkezi politika denetimi ve yüksek erişilebilirlik.",
        en: "Centralized identity, policy enforcement, messaging, and high-availability virtualization across Windows Server, AD, GPO, Exchange, VMware, and Hyper-V.",
      },
      metrics: { tr: "Microsoft MCP", en: "Microsoft MCP" },
      tags: ["Active Directory", "Group Policy", "Exchange Server", "VMware", "Hyper-V"],
    },
    {
      category: "infra",
      categoryLabel: { tr: "Sistem & Altyapı", en: "Systems & Infra" },
      title: {
        tr: "Sistem Odası, Depolama & Ağ Donanımı Operasyonları",
        en: "Data Center, Storage & Enterprise Network Rollouts",
      },
      desc: {
        tr: "Kamu ve özel sektör sistem odalarında sunucu/istemci devreye alma projeleri ile Symantec ve DrayTek tabanlı kurumsal NAS, Storage ve modem yapılandırmaları.",
        en: "Hands-on public and private sector server room deployments, client rollouts, and Symantec/DrayTek enterprise NAS, Storage, and modem configurations.",
      },
      metrics: { tr: "Kamu & Özel Sektör", en: "Public & Enterprise" },
      tags: ["Server Room", "NAS / Storage", "Symantec", "DrayTek"],
    },
  ],

  // ---- SERTİFİKALAR & UZMANLIK EĞİTİMLERİ ----
  certifications: [
    {
      title: {
        tr: "Microsoft Certified Professional (MCP)",
        en: "Microsoft Certified Professional (MCP)",
      },
      issuer: { tr: "Microsoft", en: "Microsoft" },
      year: { tr: "MCP Sertifikası", en: "MCP Certified" },
      desc: {
        tr: "Microsoft sunucu, sistem yönetimi ve kurumsal altyapı teknolojilerinde uluslararası geçerliliğe sahip uzmanlık sertifikası.",
        en: "Internationally recognized Microsoft credential validating expertise in enterprise server and systems administration.",
      },
    },
    {
      title: {
        tr: "Online Pazarlama Eğitimi (Dijital Atölye — 23 Modül)",
        en: "Online Marketing Certification (Digital Workshop — 23 Modules)",
      },
      issuer: {
        tr: "Google (Google Türkiye, TOBB, İŞKUR & ÇSGB Ortaklığı)",
        en: "Google (Google Turkey, TOBB, İŞKUR & Ministry of Labor Partnership)",
      },
      year: { tr: "05.2017", en: "05.2017" },
      desc: {
        tr: "Pazarlama temelleri, arama, e-posta, sosyal medya, görüntülü reklamlar, video, e-ticaret, coğrafi hedefleme ve web analizi dahil 23 modülden oluşan kapsamlı dijital pazarlama sertifika programı.",
        en: "Comprehensive 23-module program covering marketing fundamentals, search, email, social media, display ads, video, e-commerce, geo-targeting, and web analytics.",
      },
    },
    {
      title: {
        tr: "Sistem ve Ağ Yöneticiliği Uzmanlık Eğitimi (300 Saat)",
        en: "Systems & Network Administration Program (300 Hours)",
      },
      issuer: { tr: "BilgeAdam Akademi", en: "BilgeAdam Academy" },
      year: { tr: "300 Saat", en: "300 Hours" },
      desc: {
        tr: "Windows Server, Active Directory, ağ topolojileri, güvenlik ve kurumsal sistem yönetimi odaklı 300 saatlik uygulamalı mühendislik eğitimi.",
        en: "Intensive 300-hour hands-on program focused on Windows Server, Active Directory, network architecture, security, and enterprise administration.",
      },
    },
    {
      title: {
        tr: "Veri Madenciliği Sertifikası",
        en: "Data Mining Certificate",
      },
      issuer: { tr: "Galatasaray Üniversitesi", en: "Galatasaray University" },
      year: { tr: "Sertifika", en: "Certified" },
      desc: {
        tr: "Büyük veri kümelerinden anlamlı örüntüler çıkarma, veri analizi metodolojileri ve karar destek yaklaşımları üzerine akademik sertifika programı.",
        en: "Academic certificate program focused on extracting actionable insights from datasets, analytical methodologies, and data-driven decision support.",
      },
    },
  ],

  // ---- ÜNİVERSİTE EĞİTİMİ ----
  education: [
    {
      degree: {
        tr: "Bilgisayar Programcılığı (Ön Lisans)",
        en: "Associate Degree in Computer Programming",
      },
      school: {
        tr: "İstanbul Üniversitesi",
        en: "Istanbul University",
      },
      period: "",
    },
    {
      degree: {
        tr: "Türk Dili ve Edebiyatı (Lisans)",
        en: "B.A. in Turkish Language and Literature",
      },
      school: {
        tr: "Anadolu Üniversitesi",
        en: "Anadolu University",
      },
      period: "",
    },
  ],
});

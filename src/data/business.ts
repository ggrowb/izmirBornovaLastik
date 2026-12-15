export interface ServiceItem {
  slug: string;
  shortTitle: string;
  title: string;
  badge: string;
  badgeVariant?: 'brand' | 'neutral';
  summary: string;
  description: string[];
  highlights: string[];
  image: string;
  icon: 'roadside' | 'change' | 'repair' | 'mount' | 'truck';
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  image: string;
  imageAlt: string;
  badge: string;
}

export const BUSINESS = {
  name: 'İzmir Lastik Yol Yardım',
  wordmark: 'İZMİR LASTİK',
  tagline: '7/24 Mobil Lastik Yol Yardım — Bornova / İzmir',
  phoneDisplay: '0530 025 67 37',
  phoneHref: 'tel:+905300256737',
  whatsappHref:
    'https://wa.me/905300256737?text=Merhaba%2C%20acil%20mobil%20lastik%20yol%20yard%C4%B1m%20hizmeti%20almak%20istiyorum.',
  address: 'Kazımdirik, Üniversite Cd No:35100, 35030 Bornova/İzmir',
  plusCode: 'F683+W2 Bornova, İzmir',
  coordinates: {
    lat: 38.4672976,
    lng: 27.2025334,
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=38.4672976,27.2025334',
  hours: '7/24 Açık (Pazartesi – Pazar, 24 Saat)',
  rating: '5,0',
  reviewCount: 3,
  aboutShort:
    'İzmir genelinde 7/24 mobil lastik yol yardım hizmeti. Binek araç, kamyon ve tır lastiklerinde yerinde lastik değişimi, lastik tamiri, sökme ve takma hizmetleri sunuyoruz.',
  aboutExtended:
    'Acil lastik ihtiyaçlarınızda bulunduğunuz konuma gelerek hızlı ve güvenilir destek sağlıyoruz. Bornova merkezli mobil servis araçlarımızla İzmir’in tüm ilçelerine kesintisiz hizmet veriyoruz.',
  featuredReview: {
    author: 'Sebati Besler',
    rating: 5,
    text: 'Bir gece yarısı yolda kaldım lastiğim patladı sağ olsun çok yardımcı oldu arkadaşlar.',
    ownerReply: 'Her zaman, ne zaman yolda kalırsanız arayınız.',
  },
  districts: [
    'Bornova',
    'Bayraklı',
    'Karşıyaka',
    'Konak',
    'Buca',
    'Çiğli',
    'Gaziemir',
    'Balçova',
    'Narlıdere',
    'Kemalpaşa',
    'Menemen',
    'Torbalı',
  ],
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'mobil-lastik-yol-yardim',
    eyebrow: 'BORNOVA / İZMİR • 7/24 AKTİF',
    headline: 'MOBİL LASTİK YOL YARDIM',
    subheadline: '7/24 Mobil Yol Yardım — Binek, Kamyon ve Tır',
    image: '/images/hero-mobile-service.webp',
    imageAlt: 'İzmir Bornova 7/24 mobil lastik yol yardım servisi',
    badge: '7/24 AKTİF',
  },
  {
    id: 'yerinde-lastik-degisimi',
    eyebrow: 'İZMİR’İN TÜM İLÇELERİNE HIZLI ULAŞIM',
    headline: 'YERİNDE LASTİK DEĞİŞİMİ',
    subheadline: 'Bulunduğunuz Konumda Profesyonel Sökme ve Takma',
    image: '/images/service-tire-change.webp',
    imageAlt: 'Yerinde profesyonel lastik değişimi ve montaj',
    badge: 'YERİNDE SERVİS',
  },
  {
    id: 'acil-lastik-tamiri',
    eyebrow: 'EN YAKIN MOBİL LASTİK TAMİRCİSİ',
    headline: 'ACİL LASTİK TAMİRİ',
    subheadline: 'Gece Gündüz Kesintisiz Yol Yardım Desteği',
    image: '/images/service-tire-repair.webp',
    imageAlt: 'Mobil araç içi hassas lastik tamiri ve kontrolü',
    badge: 'HIZLI MÜDAHALE',
  },
  {
    id: 'kamyon-tir-lastik',
    eyebrow: 'AĞIR VASITA MOBİL SERVİS',
    headline: 'KAMYON VE TIR LASTİK YARDIM',
    subheadline: 'Ağır Vasıta Yerinde Lastik Değişimi ve Tamiri',
    image: '/images/service-truck-tire.webp',
    imageAlt: 'Kamyon ve tır için 7/24 otoyol lastik yol yardım',
    badge: 'AĞIR VASITA',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'mobil-lastik-yol-yardim',
    shortTitle: 'Mobil Lastik Yol Yardım',
    title: 'Mobil Lastik Yol Yardım',
    badge: '7/24 AKTİF',
    badgeVariant: 'brand',
    summary:
      'İzmir genelinde yolda kaldığınız her noktaya tam donanımlı mobil lastik aracımızla ulaşıyor, çekici beklemeden aracınızı güvenle yola döndürüyoruz.',
    description: [
      'Bornova Kazımdirik merkezli mobil yol yardım ekibimiz, günün her saati İzmir’in tüm ilçelerine ve çevre yolu bağlantılarına hızlı müdahale sağlar.',
      'Patlayan, havası inen veya hasar gören lastikleriniz için aracınızı servise taşımanıza gerek kalmadan bulunduğunuz konumda profesyonel çözüm sunuyoruz.',
    ],
    highlights: [
      'İzmir tüm ilçelerine 7/24 kesintisiz mobil ulaşım',
      'Binek, SUV, hafif ticari, kamyon ve tır desteği',
      'Çekici gerektirmeyen yerinde teknik müdahale',
      'Konum paylaşımı ile hızlı ekip yönlendirme',
    ],
    image: '/images/hero-mobile-service.webp',
    icon: 'roadside',
  },
  {
    slug: 'yerinde-lastik-degisimi',
    shortTitle: 'Yerinde Lastik Değişimi',
    title: 'Yerinde Lastik Değişimi',
    badge: 'YERİNDE SERVİS',
    badgeVariant: 'neutral',
    summary:
      'Binek araç, ticari araç, kamyon ve tırlarınız için stepne değişimi veya yeni lastik montajını bulunduğunuz noktada eksiksiz ekipmanla gerçekleştiriyoruz.',
    description: [
      'Ev, iş yeri, otopark ya da otoyol kenarında lastik değişimine ihtiyaç duyduğunuzda mobil servis aracımız tam donanımıyla yanınıza gelir.',
      'Bijon tork kontrolü, sibop kontrolü ve hava basıncı ayarı titizlikle yapılarak güvenli sürüşünüz garanti altına alınır.',
    ],
    highlights: [
      'Stepne takma ve yerinde yeni lastik değişimi',
      'Hassas tork anahtarı ve profesyonel kriko ekipmanı',
      'Sibop ve lastik basınç kontrolü',
      'Bornova ve çevre ilçelerde dakikalar içinde müdahale',
    ],
    image: '/images/service-tire-change.webp',
    icon: 'change',
  },
  {
    slug: 'lastik-tamiri-ve-yama',
    shortTitle: 'Lastik Tamiri & Yama',
    title: 'Lastik Tamiri ve Yama',
    badge: 'HIZLI TAMİR',
    badgeVariant: 'neutral',
    summary:
      'Çivi, vida veya yol kaynaklı delinmelerde lastiğinizin yapısını koruyan kalıcı tamir ve yama işlemlerini yerinde uyguluyoruz.',
    description: [
      'Onarılabilir lastik hasarlarında lastiği janttan ayırarak içten profesyonel yama ve sızdırmazlık testi gerçekleştiriyoruz.',
      'Gece yarısı veya tatil günlerinde dahi lastiğinizi güvenle onararak yolculuğunuza ara vermeden devam etmenizi sağlıyoruz.',
    ],
    highlights: [
      'Delinme ve hava kaçağı tespiti',
      'Kalıcı ve güvenli içten yama uygulaması',
      'Tamir sonrası basınç ve kaçak kontrolü',
      '7/24 acil gece yol yardım desteği',
    ],
    image: '/images/service-tire-repair.webp',
    icon: 'repair',
  },
  {
    slug: 'sokme-ve-takma-hizmeti',
    shortTitle: 'Sökme & Takma Hizmeti',
    title: 'Lastik Sökme ve Takma',
    badge: 'MOBİL EKİPMAN',
    badgeVariant: 'neutral',
    summary:
      'Mobil aracımızdaki profesyonel sökme-takma donanımı ile janta zarar vermeden lastik sökme ve takma işlemlerini bulunduğunuz adreste yapıyoruz.',
    description: [
      'Jant koruyucu ekipmanlarımızla alüminyum alaşımlı jantlar dahil tüm binek ve ticari araçlarda güvenli sökme-takma işlemi uyguluyoruz.',
      'Mevsimlik geçişlerde veya acil lastik yenilemelerinde zaman kaybetmeden yerinde hizmet alabilirsiniz.',
    ],
    highlights: [
      'Jant dostu profesyonel sökme-takma işlemi',
      'Binek ve hafif ticari tüm ebatlarla uyumlu',
      'Hava basıncı ve bijon güvenlik kontrolü',
      'Randevulu veya acil 7/24 mobil servis',
    ],
    image: '/images/service-tire-change.webp',
    icon: 'mount',
  },
  {
    slug: 'kamyon-ve-tir-lastik-yardim',
    shortTitle: 'Kamyon & Tır Lastik Yardım',
    title: 'Kamyon ve Tır Lastik Servisi',
    badge: 'AĞIR VASITA',
    badgeVariant: 'brand',
    summary:
      'Kamyon, tır, dorse ve ağır ticari araçlarınız için yüksek tonajlı ekipmanlarımızla İzmir’in tüm otoyol ve sanayi bölgelerinde 7/24 mobil lastik hizmeti.',
    description: [
      'Lojistik ve sevkiyat süreçlerinizin aksamaması için Bornova, Kemalpaşa, Işıkkent, Pınarbaşı ve İzmir çevre yollarında ağır vasıta lastik yol yardım desteği sunuyoruz.',
      'Ağır ticari araçlara özel güçlü kriko, bijon tabancası ve sökme-takma ekipmanlarımızla yerinde lastik değişimi ve tamiri yapıyoruz.',
    ],
    highlights: [
      'Kamyon, tır ve dorse lastik değişimi & tamiri',
      'Otoyol, sanayi sitesi ve lojistik merkezlerine hızlı ulaşım',
      'Yüksek tonajlı profesyonel mobil servis ekipmanı',
      'Zaman kaybını önleyen 7/24 acil müdahale',
    ],
    image: '/images/service-truck-tire.webp',
    icon: 'truck',
  },
];

// The 3 stacked showcase cards in Section B ("Hizmetlerimiz"), matching 724mobillastikhizmeti.com.tr
export const SHOWCASE_SERVICES: ServiceItem[] = [
  SERVICES[0], // Mobil Lastik Yol Yardım (Image Left, Text Right)
  SERVICES[1], // Yerinde Lastik Değişimi (Text Left, Image Right)
  SERVICES[4], // Kamyon ve Tır Lastik Servisi (Text Left, Image Right)
];

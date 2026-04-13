export const siteConfig = {
  name: 'Women Advancement Organization',
  shortName: 'WAO',
  description: 'Empowering women and youth in South Sudan through education, livelihoods, and protection',
  year: new Date().getFullYear()
};

export const contactInfo = {
  address: 'Munuki Block "B" Behind EB Clinic, Juba South Sudan',
  phone: '+211925188395',
  emails: ['info@womenadvancement.org', 'womenwao@gmail.com'],
  social: {
    facebook: 'https://www.facebook.com/womenadvancement/',
    twitter: 'https://twitter.com/WomenAdvancement',
    youtube: 'https://www.youtube.com/@WomenAdvancementOrganization'
  }
};

export const navigation = [
  { name: 'Home', path: '/' },
  {
    name: 'About Us',
    path: '/about',
    dropdown: [
      { name: 'History', path: '/about/history' },
      { name: 'Mission & Vision', path: '/about/mission' },
      { name: 'Leadership', path: '/about/leadership' }
    ]
  },
  {
    name: 'Programs',
    path: '/programs',
    dropdown: [
      { name: 'Current Projects', path: '/programs#projects' },
      { name: 'Overview', path: '/programs#overview' }
    ]
  },
  {
    name: 'Events',
    path: '/events',
    dropdown: [
      { name: 'Upcoming Events', path: '/events#upcoming' },
      { name: 'Past Events', path: '/events#past' }
    ]
  },
  {
    name: 'Resources',
    path: '/resources',
    dropdown: [
      { name: 'Publications', path: '/resources#publications' },
      { name: 'Blog/News', path: '/resources#news' },
      { name: 'Media Gallery', path: '/resources#gallery' }
    ]
  },
  { name: 'Contact', path: '/contact' },
  { name: 'Donate', path: '/donate', isButton: true }
];

export const heroSlides = [
  {
    id: 1,
    title: 'WOMEN ADVANCEMENT ORGANIZATION (WAO)',
    description: 'The weekly staff meeting at WAO boardroom carried out to follow up and get update on the activities from the various field locations across the country.',
    image: '/images/heroes/IMG_0122-2.jpg'
  },
  {
    id: 2,
    title: 'WOMEN ADVANCEMENT ORGANIZATION (WAO)',
    description: 'Football club promoting peace building and psychosocial support among the youth.',
    image: '/images/heroes/IMG_8878-1.jpg'
  },
  {
    id: 3,
    title: 'WOMEN ADVANCEMENT ORGANIZATION (WAO)',
    description: 'Women knitting bed sheets at Gondokoro Island.',
    image: '/images/heroes/IMG_8873-1.jpg'
  }
];

export const aboutContent = {
  title: 'Women Advancement Organization (WAO)',
  subtitle: 'Women Advancement Organization (WAO) is a national non-profit Organization (NNGO), founded in 2012 in Juba, South Sudan, registered by the Relief and Rehabilitation Commission (RRC) registration No.439.',
  established: [
    'Empower, support vulnerable women and out of school youth through training in life skills, Alternative Education Systems and Technical, Vocational Education and',
    'Advocate for the Fundamental rights of marginalized groups to access basic education, healthcare',
    'Influence laws and policies in South Sudan to be fair to all citizens',
    'Promote inclusion in all sectors for women, youth and people living with disability',
    'Protect and promote the rights of women and children'
  ],
  image: '/images/heroes/IMG_0122-2.jpg',
  stats: {
    staff: '43',
    states: '9+',
    beneficiaries: '10,000+',
    years: '12+'
  }
};

export const features = [
  {
    id: 1,
    title: 'Geographical Coverage',
    description: 'Central Equatorial, Western Bahar El Ghazel, Lake\'s state, Western Equatorial, Jonglei state, Upper Nile, Unity, Eastern and Western Equatoria States and one administrative area of Abyei.',
    icon: 'globe'
  },
  {
    id: 2,
    title: 'Our Vision',
    description: 'Resilient society with sustainable services.',
    icon: 'eye'
  },
  {
    id: 3,
    title: 'Our Mission',
    description: 'To reduce illiteracy among women and out of school youth, improve their livelihoods, protect their rights and increase their participation in socio-economic activities.',
    icon: 'target'
  },
  {
    id: 4,
    title: 'Our Mandate',
    description: 'To empower women to participate in social and economic development in order to achieve their potential.',
    icon: 'shield'
  },
  {
    id: 5,
    title: 'Our Core Values',
    description: 'Integrity, Accountability and transparency. Adherence to do no harm principle and neutrality. Equity and justice. Effective partnership (Development actors, Government, private sector and community engagement). Compassion and solidarity with the conflict and disaster affected community.',
    icon: 'heart'
  }
];

export const programs = [
  {
    id: 1,
    title: 'Food Security & Livelihood',
    description: 'Food security and livelihood (FSL) - We engage communities in vegetable production, income generating activities, fruit seedling, village saving and lending association, crop production and seed distribution to the conflict affected population.',
    image: '/images/programs/food-security.png',
    details: [
      'Vegetable production',
      'Income generating activities',
      'Fruit seedling cultivation',
      'Village saving and lending associations',
      'Crop production and seed distribution'
    ]
  },
  {
    id: 2,
    title: 'Education',
    description: 'We engage communities in Early Childhood Development, Accelerated Learning Program, Technical Vocational Education Training, mobile Pastoralist education programs, Language/English course & Functional literacy/adult education program.',
    image: '/images/heroes/IMG_0416-3.jpg',
    details: [
      'Early Childhood Development (ECD)',
      'Accelerated Learning Program',
      'Technical Vocational Education Training (TVET)',
      'Mobile Pastoralist education',
      'Functional literacy/adult education'
    ]
  },
  {
    id: 3,
    title: 'Gender Based Violence',
    description: 'We respond to Gender Based violence through awareness raising via community workshops, film production on ending of early child marriage, trainings of GBV volunteers, referrals, advocacy, psychosocial support, reproductive health programming, economic empowerment.',
    image: '/images/heroes/IMG_8873-1.jpg',
    details: [
      'Community awareness workshops',
      'Film production on ending early child marriage',
      'GBV volunteers training',
      'Psychosocial support services',
      'Women & child friendly spaces',
      'Legal aid and referrals'
    ]
  },
  {
    id: 4,
    title: 'Peace Building',
    description: 'We engage communities on Conflict analysis, conflict prevention, community dialogue, policy development and governance. WAO integrates conflict sensitive approaches in education programmes and training to foster a culture of peace in the communities where we work.',
    image: '/images/heroes/IMG_20230421_170755.jpg',
    details: [
      'Conflict analysis',
      'Conflict prevention',
      'Community dialogue',
      'Policy development',
      'Peace education clusters',
      'Youth peace initiatives'
    ]
  }
];

export const currentProjects = [
  {
    id: 1,
    title: 'Cultural Festival in Juba',
    description: 'Women Advancement Organization in partnership with Norwegian People\'s Aid (NPA) is commemorating cultural festival to promote peaceful co-existence in South Sudan.',
    date: 'October 15, 2024',
    partner: 'NPA',
    image: '/images/heroes/IMG_8878-1.jpg'
  },
  {
    id: 2,
    title: 'Youth Empowerment Activity',
    description: 'The second graduation ceremony was conducted by WAO in partnership with EDC with the support of USAID funding in Kapoeta North.',
    date: 'October 15, 2024',
    partner: 'EDC/USAID',
    image: '/images/heroes/IMG_8873-1.jpg'
  },
  {
    id: 3,
    title: 'TVET Graduation',
    description: 'WAO Graduated over 400 beneficiaries in 5 different departments in Wau NBG state.',
    date: 'October 15, 2024',
    partner: 'UNICEF, UNESCO, EDC, NRC',
    image: '/images/heroes/IMG_0416-3.jpg'
  },
  {
    id: 4,
    title: 'GBV Response Program',
    description: 'Through partnership with Norwegian People\'s Aid (NPA), WAO has reached thousands of women, girls, youths, and men in Juba County.',
    date: 'June 20, 2024',
    partner: 'NPA',
    image: '/images/heroes/IMG_8873-1.jpg'
  },
  {
    id: 5,
    title: 'COVID-19 Emergency Response',
    description: 'WAO responded to COVID-19 outbreak by rolling out an efficient risk communication strategy to reach wider groups.',
    date: 'July 8, 2021',
    partner: 'Various',
    image: '/images/heroes/IMG_0122-2.jpg'
  },
  {
    id: 6,
    title: 'Vehicle Donation for YEA',
    description: 'WAO receives 3 land cruisers to accelerate Youth Empowerment Activity in Kapoeta North, Budi and Wau.',
    date: 'October 15, 2024',
    partner: 'USAID/EDC',
    image: '/images/heroes/IMG_8878-1.jpg'
  }
];

export const testimonials = [
  {
    id: 1,
    text: 'I dropped out of school at a primary level due to early forced marriage. My husband couldn\'t afford to care for us due to war. I moved back to my mum\'s house. I heard of WAO which was helping women to sustain their livelihoods. I joined catering and English lessons. After six months of training, I was able to get a restaurant job and now my life has changed.',
    author: 'Winnie Maneno',
    role: 'Program Graduate'
  },
  {
    id: 2,
    text: 'WAO\'s TVET program gave me skills that changed my life. I learned tailoring and now I can provide for my family. The training was free and they even provided materials.',
    author: 'Mary Achol',
    role: 'TVET Graduate'
  },
  {
    id: 3,
    text: 'The GBV awareness training helped our community understand the importance of protecting women and children. Now we have a committee that works on preventing violence.',
    author: 'James Simon',
    role: 'Community Leader'
  }
];

export const partners = [
  { name: 'UNMISS', logo: '/images/partners/UNmiss.jpeg' },
  { name: 'UNESCO', logo: '/images/partners/UNESCO.jpg' },
  { name: 'WFP', logo: '/images/partners/WFP.png' },
  { name: 'FAO', logo: '/images/partners/FAO.png' },
  { name: 'UNOPS', logo: '/images/partners/UNOPS.png' },
  { name: 'UN Women', logo: '/images/partners/UNWomen.png' },
  { name: 'SIHA', logo: '/images/partners/SIHA.png' },
  { name: 'AET', logo: '/images/partners/AET.png' },
  { name: 'Stromme Foundation', logo: '/images/partners/Stromme.jpg' },
  { name: 'Ministry', logo: '/images/partners/Ministry.jpeg' },
  { name: 'UNICEF', logo: '/images/partners/UNICEF.png' },
  { name: 'NPA', logo: '/images/partners/NPA.jpeg' }
];

export const blogPosts = [
  {
    id: 1,
    title: 'Cultural festival in Juba with the support of NPA',
    excerpt: 'Women Advancement Organization in partnership with Norwegian People\'s Aid (NPA) is commemorating cultural festival to promote peaceful co-existence in South Sudan.',
    date: 'October 15, 2024',
    author: 'WAO Team',
    image: '/images/heroes/IMG_8878-1.jpg',
    category: 'Events'
  },
  {
    id: 2,
    title: 'Youth Empowerment Activity graduation in Kapoeta North',
    excerpt: 'The second graduation ceremony was conducted by WAO in partnership with EDC with the support of the USAID funding.',
    date: 'October 15, 2024',
    author: 'WAO Team',
    image: '/images/heroes/IMG_8873-1.jpg',
    category: 'Education'
  },
  {
    id: 3,
    title: 'WAO receives 3 land cruisers to accelerate YEA activities',
    excerpt: 'WAO has been implementing the Youth Empowerment Activity in Eastern Equatoria state in Kapoeta North, Budi and Wau.',
    date: 'October 15, 2024',
    author: 'WAO Team',
    image: '/images/heroes/IMG_8878-1.jpg',
    category: 'News'
  },
  {
    id: 4,
    title: 'Graduation ceremony of TVET in Wau NBG state',
    excerpt: 'TVET- Technical Vocational Education Training. WAO Graduated over 400 beneficiaries in 5 different departments.',
    date: 'October 15, 2024',
    author: 'WAO Team',
    image: '/images/heroes/IMG_0416-3.jpg',
    category: 'Education'
  },
  {
    id: 5,
    title: 'National NGO takes gender-based violence by the horns',
    excerpt: 'The Women Advancement Organization (WAO), a National Non-Governmental Organization in South Sudan, has developed mechanisms to fight and mitigate gender-based violence.',
    date: 'June 20, 2024',
    author: 'Radio Tamazuj',
    image: '/images/heroes/IMG_8873-1.jpg',
    category: 'GBV'
  },
  {
    id: 6,
    title: 'Covid 19 Emergency Response',
    excerpt: 'WAO has responded to Covid19 outbreak by rolling out an efficient risk communication strategy to reach wider groups.',
    date: 'July 8, 2021',
    author: 'WAO Team',
    image: '/images/heroes/IMG_0122-2.jpg',
    category: 'Health'
  }
];

export const events = [
  {
    id: 1,
    title: 'International Women\'s Day Celebration',
    description: 'Join us for our annual International Women\'s Day celebration featuring workshops, speeches, and community engagement.',
    date: 'March 8, 2026',
    location: 'Juba, South Sudan',
    status: 'upcoming'
  },
  {
    id: 2,
    title: 'GBV Awareness Campaign',
    description: 'Community awareness campaign on ending gender-based violence in Juba County.',
    date: 'February 2026',
    location: 'Juba County',
    status: 'upcoming'
  },
  {
    id: 3,
    title: 'TVET Graduation Ceremony',
    description: 'Graduation ceremony for beneficiaries completing vocational training programs.',
    date: 'December 2025',
    location: 'Wau, Western Bahr El Ghazal',
    status: 'upcoming'
  }
];

export const pastEvents = [
  {
    id: 1,
    title: 'Cultural Festival in Juba',
    description: 'Cultural festival in partnership with Norwegian People\'s Aid (NPA) to promote peaceful co-existence.',
    date: 'October 15, 2024',
    location: 'Juba, South Sudan'
  },
  {
    id: 2,
    title: 'Youth Empowerment Activity Graduation',
    description: 'Second graduation ceremony for Youth Empowerment Activity in Kapoeta North.',
    date: 'October 2024',
    location: 'Kapoeta North, Eastern Equatoria'
  },
  {
    id: 3,
    title: 'TVET Graduation',
    description: 'Graduation of over 400 beneficiaries in 5 different departments.',
    date: 'October 2024',
    location: 'Wau, NBG State'
  }
];

export const resources = {
  publications: [
    { id: 1, title: 'Annual Report 2024', type: 'PDF', size: '2.5 MB' },
    { id: 2, title: 'Strategic Plan 2024-2028', type: 'PDF', size: '1.8 MB' },
    { id: 3, title: 'GBV Response Guidelines', type: 'PDF', size: '950 KB' },
    { id: 4, title: 'Education Program Manual', type: 'PDF', size: '1.2 MB' }
  ],
  mediaGallery: [
    { id: 1, image: '/images/heroes/IMG_0122-2.jpg', title: 'Staff Meeting' },
    { id: 2, image: '/images/heroes/IMG_8878-1.jpg', title: 'Football Club' },
    { id: 3, image: '/images/heroes/IMG_8873-1.jpg', title: 'Women Knitting' },
    { id: 4, image: '/images/heroes/IMG_0416-3.jpg', title: 'Education Training' },
    { id: 5, image: '/images/heroes/IMG_20230421_170755.jpg', title: 'Peace Building' },
    { id: 6, image: '/images/programs/food-security.png', title: 'Food Security' }
  ]
};

export const teamMembers = [
  {
    id: 1,
    name: 'Suzan Pasquale',
    position: 'Executive Director',
    bio: '20 years experience serving communities. She holds Master\'s degree in Social Work and Social Administration.',
    image: '/images/team/suzan.jpg',
    email: 'suzan@womenadvancement.org',
    phone: '+211925188395',
    social: {
      facebook: 'https://www.facebook.com/womenadvancement/',
      instagram: 'https://www.instagram.com/womenadvancement/',
      linkedin: 'https://www.linkedin.com/company/womenadvancement',
      twitter: 'https://twitter.com/WomenAdvancement'
    }
  },
  {
    id: 2,
    name: 'Joseph Simiyu',
    position: 'Program Manager',
    bio: '25 years experience in project management. He holds Master\'s in Agriculture & Environmental Science.',
    image: '/images/team/joseph.jpg',
    email: 'joseph@womenadvancement.org',
    phone: '+211925188395',
    social: {
      facebook: 'https://www.facebook.com/womenadvancement/',
      instagram: 'https://www.instagram.com/womenadvancement/',
      linkedin: 'https://www.linkedin.com/company/womenadvancement',
      twitter: 'https://twitter.com/WomenAdvancement'
    }
  },
  {
    id: 3,
    name: 'Nelly Hellen Onditi',
    position: 'Finance Manager',
    bio: '13 years experience in Accounting & Finance. She holds degree in Accounting & Finance, CPA.',
    image: '/images/team/nelly.jpg',
    email: 'nelly@womenadvancement.org',
    phone: '+211925188395',
    social: {
      facebook: 'https://www.facebook.com/womenadvancement/',
      instagram: 'https://www.instagram.com/womenadvancement/',
      linkedin: 'https://www.linkedin.com/company/womenadvancement',
      twitter: 'https://twitter.com/WomenAdvancement'
    }
  },
  {
    id: 4,
    name: 'Rev. Penina Samuel',
    position: 'GBV Coordinator',
    bio: '15 years experience in GBV counselling. She holds B.A in Peace & Conflict Resolution.',
    image: '/images/team/penina.jpg',
    email: 'penina@womenadvancement.org',
    phone: '+211925188395',
    social: {
      facebook: 'https://www.facebook.com/womenadvancement/',
      instagram: 'https://www.instagram.com/womenadvancement/',
      linkedin: 'https://www.linkedin.com/company/womenadvancement',
      twitter: 'https://twitter.com/WomenAdvancement'
    }
  }
];

export const boardMembers = [
  {
    id: 1,
    name: 'Lilian V. Riziq',
    position: 'President & Founder',
    organization: 'SSWEN',
    bio: 'Prominent leader in South Sudan\'s women\'s movement, served as State Minister of Finance and Agriculture in Western Bahr El Gazal State.'
  },
  {
    id: 2,
    name: 'Margaret Mathew Mathiang',
    position: 'Board Chair',
    organization: 'Social Development Professional',
    bio: 'Social and development professional with over 15 years of experience working with civil society, government, and UN organizations.'
  },
  {
    id: 3,
    name: 'Amb. Agnes A. Oswaha',
    position: 'Board Member',
    organization: 'Ministry of Foreign Affairs',
    bio: 'Director of Human Rights and East African Community at Ministry of Foreign Affairs, member of South Sudan Border Committee.'
  },
  {
    id: 4,
    name: 'Jehan Mechak Deng',
    position: 'Public Relations Director',
    organization: 'Former State Minister',
    bio: 'Former State Minister for Health and Environment in Jonglei and Eastern Nile States.'
  }
];

export const donateOptions = [
  { amount: 25, description: 'Provides school supplies for one child' },
  { amount: 50, description: 'Funds vocational training materials for one woman' },
  { amount: 100, description: 'Supports a family with food supplies for a month' },
  { amount: 250, description: 'Sponsors a GBV survivor with psychosocial support' },
  { amount: 500, description: 'Funds a community awareness session' },
  { amount: 1000, description: 'Supports a complete TVET program for one beneficiary' }
];

export const paymentMethods = {
  mtn: {
    name: 'MTN Mobile Money',
    phone: '+211925188395',
    instructions: 'Transfer to this number via MTN app'
  },
  zain: {
    name: 'Zain Cash',
    phone: '+211915188395',
    instructions: 'Transfer to this number via Zain app'
  },
  bank: {
    name: 'Bank Transfer',
    bankName: 'Bank of South Sudan',
    accountName: 'Women Advancement Organization',
    accountNumber: 'XXX-XXX-XXXX',
    swiftCode: 'BOSSJuba'
  },
  paypal: {
    name: 'PayPal',
    url: 'https://paypal.me/waosouthsudan'
  }
};

export const bankDetails = {
  bankName: 'Bank of South Sudan',
  accountName: 'Women Advancement Organization',
  accountNumber: 'XXX-XXX-XXXX',
  swiftCode: 'BOSSJuba',
  routingNumber: 'N/A'
};

export const seoConfig = {
  title: 'Women Advancement Organization - WAO',
  description: 'Empowering women and youth in South Sudan through education, livelihoods, GBV response, and peace building programs.',
  keywords: 'women empowerment, South Sudan, NGO, education, livelihoods, GBV, peace building',
  ogImage: '/images/logos/cropped-LOGO.png',
  twitterHandle: '@WomenAdvancement',
  siteUrl: 'https://womenadvancement.org'
};
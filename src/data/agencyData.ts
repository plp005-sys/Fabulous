import { Model, CoachingProgram, EditorialArticle } from '../types';
import imgMegan from '../assets/images/high_fashion_model_harare_1787262539283.jpg';
import imgAmy from '../assets/images/editorial_model_bulawayo_1787262549878.jpg';
import imgRachel from '../assets/images/new_face_model_gweru_1787262561537.jpg';
import imgElena from '../assets/images/commercial_model_chinhoyi_1787262571664.jpg';
import imgAfyna from '../assets/images/curve_model_mutare_1787262582158.jpg';
import imgValerie from '../assets/images/couture_model_zimbabwe_1787262592527.jpg';
import imgDania from '../assets/images/young_african_girl_1_1787262611797.jpg';
import imgChipo from '../assets/images/young_african_girl_2_1787262622721.jpg';
import imgTariro from '../assets/images/model_tariro_1787307813438.jpg';
import imgNaomi from '../assets/images/model_naomi_1787307829673.jpg';
import imgNyasha from '../assets/images/coach_nyasha_1787308209412.jpg';
import imgFarai from '../assets/images/coach_farai_1787308221454.jpg';
import imgHarareOffice from '../assets/images/office_harare_1787309194501.jpg';
import imgTariroCoach from '../assets/images/coach_tariro_1787308232683.jpg';
import imgMaleModel from '../assets/images/zimbabwean_male_model_1_1787263925172.jpg';
import imgEditorial1 from '../assets/images/victoria_falls_modern_dressing_1787301551219.jpg';
import imgEditorial2 from '../assets/images/zimbabwe_editorial_feature_2_1787263955277.jpg';



export const AGENCY_INFO = {
  name: 'Fabulous Modelling Agency',
  shortName: 'FMA',
  tagline: 'Mentorship | Management | Coaching',
  establishedYear: 1990,
  phone: '+1 800 123 4567',
  email: 'castings@fabulousagency.com',
  scoutingEmail: 'scouting@fabulousagency.com',
  vipConcierge: 'vip@fabulousagency.com',
  locations: [
    {
      city: 'Harare',
      address: 'Corner Jaison Moyo street and Rotten Row, Harare, Zimbabwe, suite N4 sixth floor netone building/kopje plaza',
      phone: '+263 77 463 2812',
      email: 'harare@fabulousagency.com',
      image: imgHarareOffice,
      timeZone: 'CAT (UTC+2)'
    }
  ]
};

// Featured Models including the exact 5 from "the page.jfif"
export const MODELS_DATA: Model[] = [
  {
    id: 'megan',
    name: 'MEGAN',
    codeName: 'Megan Vance',
    division: 'High Fashion',
    isTopModel: true,
    featuredInPageRef: true,
    image: imgMegan,
    secondaryImage: imgMegan,
    polaroids: [imgMegan],
    height: '5\'10.5" / 179cm',
    heightCm: 179,
    bust: '32" / 81cm',
    waist: '24" / 61cm',
    hips: '35" / 89cm',
    shoes: '9 US / 40 EU',
    eyes: 'Dark Brown',
    hair: 'Natural',
    dressSize: '2 US / 34 EU',
    location: 'Harare, Zimbabwe',
    nationality: 'Zimbabwean',
    instagram: '@megan.vance',
    bio: 'Renowned for her sharp jawline, intellectual allure, and dynamic runway stride. Megan has opened for Saint Laurent, walked for Prada, and fronted multiple Vogue Global covers.',
    recentCampaigns: ['Saint Laurent Winter 2026', 'Prada Eyewear Collection', 'Vogue Italia Cover #890', 'Bottega Veneta Intrecciato'],
    runwayShows: ['Paris Haute Couture', 'Milan Fashion Week SS26', 'New York Fashion Week'],
    verified: true,
    experienceYears: 6
  },
  {
    id: 'amy',
    name: 'AMY',
    codeName: 'Amy St. Clair',
    division: 'Editorial',
    isTopModel: true,
    featuredInPageRef: true,
    image: imgAmy,
    secondaryImage: imgAmy,
    polaroids: [imgAmy],
    height: '5\'11.5" / 181cm',
    heightCm: 181,
    bust: '31.5" / 80cm',
    waist: '23.5" / 60cm',
    hips: '34.5" / 88cm',
    shoes: '8.5 US / 39 EU',
    eyes: 'Dark Brown',
    hair: 'Braided',
    dressSize: '0-2 US / 32-34 EU',
    location: 'Bulawayo, Zimbabwe',
    nationality: 'Zimbabwean',
    instagram: '@amystclair.noir',
    bio: 'The definition of dark luxury and gothic haute couture. Amy possesses an intense editorial gaze that captivates photographers like Steven Meisel and Mert & Marcus.',
    recentCampaigns: ['Givenchy Haute Couture', 'Alexander McQueen Fall Noir', 'Dazed Magazine Cover', 'Mugler Alien Perfume'],
    runwayShows: ['Maison Margiela Artisanal', 'Rick Owens Paris', 'Schiaparelli Haute Couture'],
    verified: true,
    experienceYears: 8
  },
  {
    id: 'rachel',
    name: 'RUTENDO',
    codeName: 'Rutendo Lindqvist',
    division: 'High Fashion',
    isTopModel: true,
    featuredInPageRef: true,
    image: imgRachel,
    secondaryImage: imgRachel,
    polaroids: [imgRachel],
    height: '6\'0" / 183cm',
    heightCm: 183,
    bust: '33" / 84cm',
    waist: '24" / 61cm',
    hips: '35" / 89cm',
    shoes: '9.5 US / 41 EU',
    eyes: 'Dark Brown',
    hair: 'Short Natural',
    dressSize: '2-4 US / 34-36 EU',
    location: 'Gweru, Zimbabwe',
    nationality: 'Zimbabwean',
    instagram: '@rachel.lindqvist',
    bio: 'Sculptural elegance paired with Scandinavian minimalism. Rachel is a favorite muse for Chanel, Fendi, and Valentino, embodying pure high-fashion grace.',
    recentCampaigns: ['Chanel Fine Jewelry', 'Fendi Spring/Summer 2026', 'Harper\'s Bazaar UK', 'Celine Runway'],
    runwayShows: ['Chanel Grand Palais', 'Fendi Haute Fourrure', 'Valentino Rome Show'],
    verified: true,
    experienceYears: 7
  },
  {
    id: 'elena',
    name: 'NYASHA',
    codeName: 'Nyasha Rostova',
    division: 'Editorial',
    isTopModel: true,
    featuredInPageRef: true,
    image: imgElena,
    secondaryImage: imgElena,
    polaroids: [imgElena],
    height: '5\'11" / 180cm',
    heightCm: 180,
    bust: '32.5" / 82cm',
    waist: '24" / 61cm',
    hips: '35" / 89cm',
    shoes: '8.5 US / 39 EU',
    eyes: 'Dark Brown',
    hair: 'Voluminous',
    dressSize: '2 US / 34 EU',
    location: 'Chinhoyi, Zimbabwe',
    nationality: 'Zimbabwean',
    instagram: '@elena.rostova.off',
    bio: 'Renowned for dramatic shape-shifting editorial transformations, chameleon-like beauty, and commanding stage poise. Trained extensively in contemporary dance.',
    recentCampaigns: ['Gucci Surrealism Capsule', 'Vogue Japan Editorial', 'Versace Medusa Collection', 'Dior Makeup Artistry'],
    runwayShows: ['Versace Milan', 'Gucci Cruise', 'Jean Paul Gaultier Couture'],
    verified: true,
    experienceYears: 5
  },
  {
    id: 'afyna',
    name: 'AFYNA',
    codeName: 'Afyna Mor',
    division: 'Women',
    isTopModel: true,
    featuredInPageRef: true,
    image: imgAfyna,
    secondaryImage: imgAfyna,
    polaroids: [imgAfyna],
    height: '5\'10" / 178cm',
    heightCm: 178,
    bust: '33" / 84cm',
    waist: '24.5" / 62cm',
    hips: '35.5" / 90cm',
    shoes: '8 US / 38.5 EU',
    eyes: 'Dark Brown',
    hair: 'Natural',
    dressSize: '2-4 US / 34-36 EU',
    location: 'Mutare, Zimbabwe',
    nationality: 'Zimbabwean',
    instagram: '@afynamor',
    bio: 'Epitomizing timeless romanticism, couture majesty, and flawless luminous skin. Afyna brings a warm, magnetic presence to international runways and luxury beauty campaigns.',
    recentCampaigns: ['Dolce & Gabbana Alta Moda', 'Armani Beauty Luminous Silk', 'Elle France Cover', 'Tiffany & Co. Flora'],
    runwayShows: ['Dolce & Gabbana Venice', 'Elie Saab Paris', 'Zimmermann New York'],
    verified: true,
    experienceYears: 6
  },
  // Additional Diverse Top Models across Men, Curve, New Faces, Commercial
  {
    id: 'dante',
    name: 'DANIA',
    codeName: 'Dania Castiglione',
    division: 'Women',
    isTopModel: true,
    image: imgDania,
    secondaryImage: imgDania,
    polaroids: [imgDania],
    height: '5\'10" / 178cm',
    heightCm: 178,
    bust: '33" / 84cm',
    waist: '24" / 61cm',
    hips: '35" / 89cm',
    shoes: '8 US / 39 EU',
    eyes: 'Dark Brown',
    hair: 'Natural',
    dressSize: '2 US / 34 EU',
    location: 'Harare, Zimbabwe',
    nationality: 'Zimbabwean',
    instagram: '@dante.castiglione',
    bio: 'Chiseled classic structure with an effortless Roman charm. Principal face for Giorgio Armani, Tom Ford Tailoring, and GQ Men of the Year campaigns.',
    recentCampaigns: ['Tom Ford Noir Extreme', 'Giorgio Armani Tailoring', 'GQ Style Cover', 'Ermenegildo Zegna'],
    runwayShows: ['Milan Men\'s Fashion Week', 'Paris Homme FW26', 'Ralph Lauren Purple Label'],
    verified: true,
    experienceYears: 5
  },
  {
    id: 'sora',
    name: 'CHIPO',
    codeName: 'Chipo Tanaka',
    division: 'New Faces',
    isTopModel: false,
    image: imgChipo,
    secondaryImage: imgChipo,
    polaroids: [imgChipo],
    height: '5\'11" / 180cm',
    heightCm: 180,
    bust: '31" / 79cm',
    waist: '23" / 58cm',
    hips: '34" / 86cm',
    shoes: '8 US / 38.5 EU',
    eyes: 'Dark Brown',
    hair: 'Natural',
    dressSize: '0 US / 32 EU',
    location: 'Bulawayo, Zimbabwe',
    nationality: 'Zimbabwean',
    instagram: '@sora.newface',
    bio: 'Discovered during our Shibuya Digital Scouting round. In her debut season, Sora was booked exclusively for Balenciaga and Loewe Paris.',
    recentCampaigns: ['Balenciaga Summer 2026', 'Loewe Leather Goods', 'Numero Tokyo Feature'],
    runwayShows: ['Balenciaga Paris', 'Loewe Paris', 'Sacai Tokyo'],
    verified: true,
    experienceYears: 1
  },
  {
    id: 'valerie',
    name: 'VALERIE',
    codeName: 'Valerie Stone',
    division: 'Curve',
    isTopModel: true,
    image: imgValerie,
    secondaryImage: imgValerie,
    polaroids: [imgValerie],
    height: '5\'10.5" / 179cm',
    heightCm: 179,
    bust: '38D / 96cm',
    waist: '30" / 76cm',
    hips: '43" / 109cm',
    shoes: '9.5 US / 41 EU',
    eyes: 'Dark Brown',
    hair: 'Natural',
    dressSize: '12-14 US / 44-46 EU',
    location: 'Gweru, Zimbabwe',
    nationality: 'Zimbabwean',
    instagram: '@valerie.stone.curve',
    bio: 'Pioneering inclusivity at the highest level of luxury fashion. Valerie has graced the covers of Vogue Scandinavia and featured prominently in Fenty and Balmain.',
    recentCampaigns: ['Savage x Fenty Luxury', 'Balmain Inclusive Couture', 'Sports Illustrated Swimsuit', 'Vogue Cover Story'],
    runwayShows: ['New York Fashion Week', 'Balmain Paris', 'Miami Swim Week'],
    verified: true,
    experienceYears: 6
  },
  {
    id: 'julian',
    name: 'TARIRO',
    codeName: 'Tariro Mercer',
    division: 'Women',
    isTopModel: true,
    image: imgTariro,
    secondaryImage: imgTariro,
    polaroids: [imgTariro],
    height: '5\'11" / 180cm',
    heightCm: 180,
    bust: '33" / 84cm',
    waist: '24" / 61cm',
    hips: '35" / 89cm',
    shoes: '8 US / 39 EU',
    eyes: 'Dark Brown',
    hair: 'Natural',
    dressSize: '2 US / 34 EU',
    location: 'Mutare, Zimbabwe',
    nationality: 'Zimbabwean',
    instagram: '@julianmercer',
    bio: 'Aristocratic features combined with raw modern energy. Julian stars in Burberry heritage campaigns, Dior Sauvage fragrance stories, and London Men\'s Week.',
    recentCampaigns: ['Burberry Trench Edition', 'Dior Sauvage Film', 'Vogue Hommes Paris', 'Acne Studios'],
    runwayShows: ['London Fashion Week Men\'s', 'Dior Men Paris', 'Burberry Hyde Park'],
    verified: true,
    experienceYears: 4
  },
  {
    id: 'naomi-k',
    name: 'NAOMI K.',
    codeName: 'Naomi Keita',
    division: 'Commercial',
    isTopModel: true,
    image: imgNaomi,
    secondaryImage: imgNaomi,
    polaroids: [imgNaomi],
    height: '5\'10" / 178cm',
    heightCm: 178,
    bust: '34" / 86cm',
    waist: '25" / 63cm',
    hips: '36" / 91cm',
    shoes: '8.5 US / 39 EU',
    eyes: 'Deep Brown',
    hair: 'Natural Curls',
    dressSize: '4 US / 36 EU',
    location: 'Chinhoyi, Zimbabwe',
    nationality: 'Zimbabwean',
    instagram: '@naomi.keita.mode',
    bio: 'Radiant smile, regal poise, and unmatched commercial versatility. Endorsed by L\'Oréal Paris, Sephora Worldwide, and Estée Lauder.',
    recentCampaigns: ['L\'Oréal Paris Worldwide', 'Sephora Beauty Standards', 'Estée Lauder Advanced Night', 'Vogue Beauty'],
    runwayShows: ['L\'Oréal Paris Show on the Seine', 'Jacquemus Arles', 'Off-White Paris'],
    verified: true,
    experienceYears: 7
  },
  {
    id: 'm1',
    name: 'TENDAI',
    codeName: 'Tendai Mutasa',
    division: 'Men',
    isTopModel: true,
    image: imgMaleModel,
    secondaryImage: imgMaleModel,
    polaroids: [imgMaleModel],
    height: '6\'2" / 188cm',
    heightCm: 188,
    bust: '39" / 99cm',
    waist: '31" / 79cm',
    hips: '40" / 102cm',
    shoes: '10.5 US / 44 EU',
    eyes: 'Dark Brown',
    hair: 'Short Natural',
    dressSize: 'M',
    location: 'Harare, Zimbabwe',
    nationality: 'Zimbabwean',
    instagram: '@tendai.official',
    bio: 'Rising male star bringing strong architectural features to the global runway.',
    recentCampaigns: [],
    runwayShows: [],
    verified: true,
    experienceYears: 2
  }
];

// Coaching & Mentorship Programs (Reflecting the logo's core subtitle)
export const COACHING_PROGRAMS: CoachingProgram[] = [
  {
    id: 'runway-mastery',
    title: 'Runway Architecture & Catwalk Poise',
    category: 'Coaching',
    duration: '4 Weeks Intensive (16 Hours)',
    level: 'Pro Runway',
    description: 'Master the distinct strides required by luxury fashion houses—from the sharp Haute Couture pace to relaxed avant-garde pacing. Includes high-heel balance ergonomics, garment flow management, and live turn choreography.',
    curriculum: [
      'Anatomy of the Signature Catwalk Stride',
      'High-Heel Center of Gravity & Spine Alignment',
      'Turn Techniques: 180° Pivot, 360° Studio Pause, End-of-Runway Pose Timing',
      'Handling Haute Couture Fabrics (Trains, Capes, Heavy Embellishments)',
      'Live Fashion Week Runway Simulation & Video Critique'
    ],
    coach: 'Nyasha Chikwinya',
    coachRole: 'Former Head Runway Coach, Paris Haute Couture Federation',
    coachImage: imgNyasha,
    price: '$1,850',
    spotsLeft: 4
  },
  {
    id: 'editorial-camera',
    title: 'Editorial Posing & High-Fashion Camera Dynamics',
    category: 'Mentorship',
    duration: '3 Weeks (12 Hours Studio Work)',
    level: 'Emerging Talent',
    description: 'Transform from a static poser into a dynamic storytelling muse. Learn micro-expressions, architectural angles, tension release, and how to communicate emotion that captivates elite fashion editors.',
    curriculum: [
      'Mastering Asymmetry and Negative Space in Fashion',
      'Facial Micro-Expressions & Eye Direction Dynamics',
      'Working with Studio Flash, Ring Lights, and Natural Directional Lighting',
      'Rapid Transition Posing (1 Pose per Second rhythm)',
      'Hands, Necklines, and Accessory Showcase Positioning'
    ],
    coach: 'Farai Mupfumira',
    coachRole: 'Contributing Photographer for Vogue, Elle & Harper\'s Bazaar',
    coachImage: imgFarai,
    price: '$1,600',
    spotsLeft: 6
  },
  {
    id: 'career-management',
    title: 'Global Career Management & Financial Literacy for Models',
    category: 'Management',
    duration: '2 Weeks (8 Hours Seminar + 1-on-1)',
    level: 'Beginner',
    description: 'Navigate global agency mother agency contracts, direct booking negotiation, buyouts, international tax compliance across African and global markets, and building a high-value personal brand that outlasts trends.',
    curriculum: [
      'Deconstructing Agency Contracts, Commissions & Exclusivity Clauses',
      'Global Work Visas (O-1 USA, Schengen Talent Passports)',
      'Brand Endorsement Strategy & Social Media Monetization',
      'Mental Health, Longevity, and Wellness in High-Pressure Markets',
      '1-on-1 Career Roadmap Audit with FMA Senior Directors'
    ],
    coach: 'Tariro Sibanda',
    coachRole: 'Managing Director & Global Talent Agent, FMA Worldwide',
    coachImage: imgTariroCoach,
    price: '$1,200',
    spotsLeft: 3
  }
];

// Editorial Articles & Campaigns
export const EDITORIAL_ARTICLES: EditorialArticle[] = [
  {
    id: 'victoria-falls-fashion-week',
    title: 'Victoria Falls: The Rise of Zimbabwean Haute Couture',
    subtitle: 'How our top faces Megan and Tendai defined the mood of midnight elegance along the Zambezi River.',
    category: 'Fashion Week',
    date: 'August 14, 2026',
    readTime: '5 min read',
    coverImage: imgEditorial1,
    author: 'Tatenda Moyo',
    authorRole: 'Senior Fashion Editor, FMA Journal',
    content: [
      'The majestic views of Victoria Falls sparkled with life as the lights rose for the Fall/Winter 2026 Haute Couture presentations. At Fabulous Modeling Agency, preparation began four months prior with intense runway poise conditioning and precise fitting schedules.',
      'Megan Vance stepped out for the opening silhouette—a structured architectural coat in obsidian wool that captured the collective breath of the front row. The synergy between model and garment was electrifying. She was followed closely by Tendai, our rising male star, whose sharp features cut through the runway lights.',
      'Our approach to talent representation has always prioritized the symbiosis between physical precision and intellectual grace. In an era saturated with fleeting virality, genuine haute couture demands discipline, presence, and unmatched craft.'
    ],
    featuredModels: ['MEGAN', 'TENDAI'],
    gallery: [
      imgMegan,
      imgMaleModel,
      imgEditorial1
    ]
  },
  {
    id: 'scouting-in-the-digital-age',
    title: 'The Art of Scouting: Discovering Diamonds in Masvingo',
    subtitle: 'How FMA scouts discover stunning natural talent in Zimbabwe\'s cultural hub without losing the human intuition.',
    category: 'Industry Insights',
    date: 'July 28, 2026',
    readTime: '4 min read',
    coverImage: imgEditorial2,
    author: 'Chiedza Ndlovu',
    authorRole: 'Head of Global Scouting',
    content: [
      'What makes a face unforgettable? It is rarely perfection alone. More often, it is an arresting asymmetry, an emotional depth behind the gaze, or the way someone carries their posture when they think no one is watching.',
      'Through our regional scouting initiatives, we have met thousands of incredible young men and women from Masvingo, Mutare, and Gweru. Every submission is reviewed by our panel of master agents and coaches who understand the unique aesthetic of Southern African beauty.'
    ],
    featuredModels: ['CHIPO', 'NYASHA'],
    gallery: [
      imgChipo,
      imgElena,
      imgEditorial2
    ]
  },
  {
    id: 'sculptural-beauty',
    title: 'Rutendo Lindqvist on Zimbabwean Poise & Heritage',
    subtitle: 'A candid conversation on dominating the local high fashion scene and the power of embracing natural roots.',
    category: 'Cover Story',
    date: 'June 19, 2026',
    readTime: '6 min read',
    coverImage: imgRachel,
    author: 'Ruvimbo Gatsi',
    authorRole: 'Editor-in-Chief',
    content: [
      'We sat down with Rutendo on a brisk morning overlooking the Great Zimbabwe ruins. Her journey from local castings in Gweru to becoming one of the most sought-after faces in the region is a masterclass in perseverance.',
      '"The camera doesn\'t just capture your face," Rutendo explains, sipping local tea. "It captures your history, your confidence, and the energy you bring into the room. True beauty is grounded in identity."'
    ],
    featuredModels: ['RUTENDO'],
    gallery: [
      imgRachel,
      imgRachel,
      imgRachel
    ]
  }
];

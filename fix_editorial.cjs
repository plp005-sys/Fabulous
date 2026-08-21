const fs = require('fs');

let content = fs.readFileSync('./src/data/agencyData.ts', 'utf8');

const newImports = `
import imgMaleModel from '../assets/images/zimbabwean_male_model_1_1787263925172.jpg';
import imgEditorial1 from '../assets/images/zimbabwe_editorial_feature_1_1787263941194.jpg';
import imgEditorial2 from '../assets/images/zimbabwe_editorial_feature_2_1787263955277.jpg';
`;

content = content.replace("import imgChipo from '../assets/images/young_african_girl_2_1787262622721.jpg';", "import imgChipo from '../assets/images/young_african_girl_2_1787262622721.jpg';" + newImports);

// Find the last model and add a new male model
content = content.replace(/location: 'Chinhoyi, Zimbabwe',[\s\n]*nationality: 'Zimbabwean'[\s\n]*\}/g, `location: 'Chinhoyi, Zimbabwe',
    nationality: 'Zimbabwean'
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
    height: '6\\'2" / 188cm',
    heightCm: 188,
    bust: '39" / 99cm',
    waist: '31" / 79cm',
    hips: '40" / 102cm',
    shoes: '10.5 US / 44 EU',
    eyes: 'Dark Brown',
    hair: 'Short Natural',
    dressSize: 'M',
    location: 'Harare, Zimbabwe',
    nationality: 'Zimbabwean'
  }`);

const newArticles = `export const EDITORIAL_ARTICLES: EditorialArticle[] = [
  {
    id: 'harare-fashion-week',
    title: 'Harare Nights: The Rise of Zimbabwean Haute Couture',
    subtitle: 'How our top faces Megan and Tendai defined the mood of midnight elegance along Samora Machel Avenue.',
    category: 'Fashion Week',
    date: 'August 14, 2026',
    readTime: '5 min read',
    coverImage: imgEditorial1,
    author: 'Tatenda Moyo',
    authorRole: 'Senior Fashion Editor, FMA Journal',
    content: [
      'The vibrant streets of Harare sparkled with life as the lights at the National Gallery rose for the Fall/Winter 2026 Haute Couture presentations. At Fabulous Modeling Agency, preparation began four months prior with intense runway poise conditioning and precise fitting schedules.',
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
    title: 'The Art of Scouting: Discovering Diamonds in Bulawayo',
    subtitle: 'How FMA scouts discover stunning natural talent in Zimbabwe\\'s cultural hub without losing the human intuition.',
    category: 'Industry Insights',
    date: 'July 28, 2026',
    readTime: '4 min read',
    coverImage: imgEditorial2,
    author: 'Chiedza Ndlovu',
    authorRole: 'Head of Global Scouting',
    content: [
      'What makes a face unforgettable? It is rarely perfection alone. More often, it is an arresting asymmetry, an emotional depth behind the gaze, or the way someone carries their posture when they think no one is watching.',
      'Through our regional scouting initiatives, we have met thousands of incredible young men and women from Bulawayo, Mutare, and Gweru. Every submission is reviewed by our panel of master agents and coaches who understand the unique aesthetic of Southern African beauty.'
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
      '"The camera doesn\\'t just capture your face," Rutendo explains, sipping local tea. "It captures your history, your confidence, and the energy you bring into the room. True beauty is grounded in identity."'
    ],
    featuredModels: ['RUTENDO'],
    gallery: [
      imgRachel,
      imgRachel,
      imgRachel
    ]
  }
];`;

content = content.replace(/export const EDITORIAL_ARTICLES: EditorialArticle\[\] = \[[\s\S]*?(?=export const MODEL_REVIEWS)/, newArticles + '\n\n');

fs.writeFileSync('./src/data/agencyData.ts', content, 'utf8');

const fs = require('fs');

let content = fs.readFileSync('./src/data/agencyData.ts', 'utf8');

const imports = `import imgMegan from '../assets/images/high_fashion_model_harare_1787262539283.jpg';
import imgAmy from '../assets/images/editorial_model_bulawayo_1787262549878.jpg';
import imgRachel from '../assets/images/new_face_model_gweru_1787262561537.jpg';
import imgElena from '../assets/images/commercial_model_chinhoyi_1787262571664.jpg';
import imgAfyna from '../assets/images/curve_model_mutare_1787262582158.jpg';
import imgValerie from '../assets/images/couture_model_zimbabwe_1787262592527.jpg';
import imgDania from '../assets/images/young_african_girl_1_1787262611797.jpg';
import imgChipo from '../assets/images/young_african_girl_2_1787262622721.jpg';
`;

content = content.replace("import { Model, CoachingProgram, EditorialArticle } from '../types';", "import { Model, CoachingProgram, EditorialArticle } from '../types';\n" + imports);

// Megan
content = content.replace(/name: 'MEGAN'[\s\S]*?location: 'New York \/ Paris'[\s\S]*?nationality: 'American'/, `name: 'MEGAN',
    codeName: 'Megan Vance',
    division: 'High Fashion',
    isTopModel: true,
    featuredInPageRef: true,
    image: imgMegan,
    secondaryImage: imgMegan,
    polaroids: [imgMegan],
    height: '5\\'10.5" / 179cm',
    heightCm: 179,
    bust: '32" / 81cm',
    waist: '24" / 61cm',
    hips: '35" / 89cm',
    shoes: '9 US / 40 EU',
    eyes: 'Dark Brown',
    hair: 'Natural',
    dressSize: '2 US / 34 EU',
    location: 'Harare, Zimbabwe / Paris',
    nationality: 'Zimbabwean'`);

// Amy
content = content.replace(/name: 'AMY'[\s\S]*?location: 'Paris \/ London'[\s\S]*?nationality: 'French \/ British'/, `name: 'AMY',
    codeName: 'Amy St. Clair',
    division: 'Editorial',
    isTopModel: true,
    featuredInPageRef: true,
    image: imgAmy,
    secondaryImage: imgAmy,
    polaroids: [imgAmy],
    height: '5\\'11.5" / 181cm',
    heightCm: 181,
    bust: '31.5" / 80cm',
    waist: '23.5" / 60cm',
    hips: '34.5" / 88cm',
    shoes: '8.5 US / 39 EU',
    eyes: 'Dark Brown',
    hair: 'Braided',
    dressSize: '0-2 US / 32-34 EU',
    location: 'Bulawayo, Zimbabwe / London',
    nationality: 'Zimbabwean'`);

// Rachel
content = content.replace(/name: 'RACHEL'[\s\S]*?location: 'Stockholm \/ New York'[\s\S]*?nationality: 'Swedish'/, `name: 'RUTENDO',
    codeName: 'Rutendo Lindqvist',
    division: 'High Fashion',
    isTopModel: true,
    featuredInPageRef: true,
    image: imgRachel,
    secondaryImage: imgRachel,
    polaroids: [imgRachel],
    height: '6\\'0" / 183cm',
    heightCm: 183,
    bust: '33" / 84cm',
    waist: '24" / 61cm',
    hips: '35" / 89cm',
    shoes: '9.5 US / 41 EU',
    eyes: 'Dark Brown',
    hair: 'Short Natural',
    dressSize: '2-4 US / 34-36 EU',
    location: 'Gweru, Zimbabwe / New York',
    nationality: 'Zimbabwean'`);

// Elena
content = content.replace(/name: 'ELENA'[\s\S]*?location: 'Milan \/ Tokyo'[\s\S]*?nationality: 'Italian \/ Eastern European'/, `name: 'NYASHA',
    codeName: 'Nyasha Rostova',
    division: 'Editorial',
    isTopModel: true,
    featuredInPageRef: true,
    image: imgElena,
    secondaryImage: imgElena,
    polaroids: [imgElena],
    height: '5\\'11" / 180cm',
    heightCm: 180,
    bust: '32.5" / 82cm',
    waist: '24" / 61cm',
    hips: '35" / 89cm',
    shoes: '8.5 US / 39 EU',
    eyes: 'Dark Brown',
    hair: 'Voluminous',
    dressSize: '2 US / 34 EU',
    location: 'Chinhoyi, Zimbabwe / Milan',
    nationality: 'Zimbabwean'`);

// Afyna
content = content.replace(/name: 'AFYNA'[\s\S]*?location: 'London \/ New York'[\s\S]*?nationality: 'British \/ Moroccan'/, `name: 'AFYNA',
    codeName: 'Afyna Mor',
    division: 'Women',
    isTopModel: true,
    featuredInPageRef: true,
    image: imgAfyna,
    secondaryImage: imgAfyna,
    polaroids: [imgAfyna],
    height: '5\\'10" / 178cm',
    heightCm: 178,
    bust: '33" / 84cm',
    waist: '24.5" / 62cm',
    hips: '35.5" / 90cm',
    shoes: '8 US / 38.5 EU',
    eyes: 'Dark Brown',
    hair: 'Natural',
    dressSize: '2-4 US / 34-36 EU',
    location: 'Mutare, Zimbabwe / London',
    nationality: 'Zimbabwean'`);

// Dante -> Dania
content = content.replace(/name: 'DANTE'[\s\S]*?location: 'Milan \/ London'[\s\S]*?nationality: 'Italian'/, `name: 'DANIA',
    codeName: 'Dania Castiglione',
    division: 'Women',
    isTopModel: true,
    image: imgDania,
    secondaryImage: imgDania,
    polaroids: [imgDania],
    height: '5\\'10" / 178cm',
    heightCm: 178,
    bust: '33" / 84cm',
    waist: '24" / 61cm',
    hips: '35" / 89cm',
    shoes: '8 US / 39 EU',
    eyes: 'Dark Brown',
    hair: 'Natural',
    dressSize: '2 US / 34 EU',
    location: 'Harare, Zimbabwe / Milan',
    nationality: 'Zimbabwean'`);

// Sora -> Chipo
content = content.replace(/name: 'SORA'[\s\S]*?location: 'Tokyo \/ Paris'[\s\S]*?nationality: 'Japanese'/, `name: 'CHIPO',
    codeName: 'Chipo Tanaka',
    division: 'New Faces',
    isTopModel: false,
    image: imgChipo,
    secondaryImage: imgChipo,
    polaroids: [imgChipo],
    height: '5\\'11" / 180cm',
    heightCm: 180,
    bust: '31" / 79cm',
    waist: '23" / 58cm',
    hips: '34" / 86cm',
    shoes: '8 US / 38.5 EU',
    eyes: 'Dark Brown',
    hair: 'Natural',
    dressSize: '0 US / 32 EU',
    location: 'Bulawayo, Zimbabwe / Paris',
    nationality: 'Zimbabwean'`);

// Valerie
content = content.replace(/name: 'VALERIE'[\s\S]*?location: 'New York \/ Los Angeles'[\s\S]*?nationality: 'American'/, `name: 'VALERIE',
    codeName: 'Valerie Stone',
    division: 'Curve',
    isTopModel: true,
    image: imgValerie,
    secondaryImage: imgValerie,
    polaroids: [imgValerie],
    height: '5\\'10.5" / 179cm',
    heightCm: 179,
    bust: '38D / 96cm',
    waist: '30" / 76cm',
    hips: '43" / 109cm',
    shoes: '9.5 US / 41 EU',
    eyes: 'Dark Brown',
    hair: 'Natural',
    dressSize: '12-14 US / 44-46 EU',
    location: 'Gweru, Zimbabwe / New York',
    nationality: 'Zimbabwean'`);

// Julian -> Tariro
content = content.replace(/name: 'JULIAN'[\s\S]*?location: 'London \/ New York'[\s\S]*?nationality: 'British'/, `name: 'TARIRO',
    codeName: 'Tariro Mercer',
    division: 'Women',
    isTopModel: true,
    image: imgMegan,
    secondaryImage: imgMegan,
    polaroids: [imgMegan],
    height: '5\\'11" / 180cm',
    heightCm: 180,
    bust: '33" / 84cm',
    waist: '24" / 61cm',
    hips: '35" / 89cm',
    shoes: '8 US / 39 EU',
    eyes: 'Dark Brown',
    hair: 'Natural',
    dressSize: '2 US / 34 EU',
    location: 'Mutare, Zimbabwe / London',
    nationality: 'Zimbabwean'`);

// Naomi K
content = content.replace(/name: 'NAOMI K.'[\s\S]*?location: 'Paris \/ New York'[\s\S]*?nationality: 'Senegalese \/ French'/, `name: 'NAOMI K.',
    codeName: 'Naomi Keita',
    division: 'Commercial',
    isTopModel: true,
    image: imgAfyna,
    secondaryImage: imgAfyna,
    polaroids: [imgAfyna],
    height: '5\\'10" / 178cm',
    heightCm: 178,
    bust: '34" / 86cm',
    waist: '25" / 63cm',
    hips: '36" / 91cm',
    shoes: '8.5 US / 39 EU',
    eyes: 'Deep Brown',
    hair: 'Natural Curls',
    dressSize: '4 US / 36 EU',
    location: 'Chinhoyi, Zimbabwe / Paris',
    nationality: 'Zimbabwean'`);

fs.writeFileSync('./src/data/agencyData.ts', content, 'utf8');

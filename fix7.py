with open('./src/data/agencyData.ts', 'r') as f:
    content = f.read()
import re
# Match experienceYears: 7, \n ,\n ];
content = re.sub(r'experienceYears:\s*7\n,\n\];', """experienceYears: 7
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
    nationality: 'Zimbabwean',
    instagram: '@tendai.official',
    bio: 'Rising male star bringing strong architectural features to the global runway.',
    recentCampaigns: [],
    runwayShows: [],
    verified: true,
    experienceYears: 2
  }
];""", content)

with open('./src/data/agencyData.ts', 'w') as f:
    f.write(content)

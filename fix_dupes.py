import re
with open('./src/data/agencyData.ts', 'r') as f:
    content = f.read()

# Find all occurrences of Tendai block and keep only one
parts = content.split("    id: 'm1',")
if len(parts) > 2:
    # It has duplicates. 
    # The first part is everything before the first Tendai.
    # The last part is everything after the LAST Tendai ID till the end of the file.
    
    # Actually, Tendai block is:
    block = """  {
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
  }"""
    
    content = content.replace(block, "")
    # now put it back exactly once where it belongs
    content = content.replace("experienceYears: 7\n  }\n];", "experienceYears: 7\n  },\n" + block + "\n];")

with open('./src/data/agencyData.ts', 'w') as f:
    f.write(content)


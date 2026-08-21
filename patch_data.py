import re

with open('src/data/agencyData.ts', 'r') as f:
    content = f.read()

content = content.replace("coach: 'Madame Vivienne Moreau'", "coach: 'Nyasha Chikwinya'")
content = content.replace("coach: 'Marcus Lind'", "coach: 'Farai Mupfumira'")
content = content.replace("coach: 'Eleanor Vance'", "coach: 'Tariro Sibanda'")

with open('src/data/agencyData.ts', 'w') as f:
    f.write(content)

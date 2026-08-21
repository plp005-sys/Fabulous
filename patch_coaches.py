import re

with open('src/data/agencyData.ts', 'r') as f:
    content = f.read()

# Add imports for coaches
imports_to_add = """import imgNyasha from '../assets/images/coach_nyasha_1787308209412.jpg';
import imgFarai from '../assets/images/coach_farai_1787308221454.jpg';
import imgTariroCoach from '../assets/images/coach_tariro_1787308232683.jpg';
"""

# Insert imports at the top where other imports are. 
# We'll just replace "import imgMaleModel" with the new imports + "import imgMaleModel"
content = content.replace("import imgMaleModel", imports_to_add + "import imgMaleModel")

# Replace the Unsplash URLs
content = content.replace(
    "'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'",
    "imgNyasha"
)
content = content.replace(
    "'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80'",
    "imgFarai"
)
content = content.replace(
    "'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80'",
    "imgTariroCoach"
)

with open('src/data/agencyData.ts', 'w') as f:
    f.write(content)

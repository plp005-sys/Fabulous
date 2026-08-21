import re

with open('src/components/CastingSection.tsx', 'r') as f:
    content = f.read()

# Add import
import_statement = "import imgPanashe from '../assets/images/photographer_panashe_1787308905703.jpg';\n"
content = content.replace("import zimbabweMaleBg from '../assets/images/zimbabwean_male_model_1_1787263925172.jpg';", import_statement + "import zimbabweMaleBg from '../assets/images/zimbabwean_male_model_1_1787263925172.jpg';")

# Replace Helen Thompson image
target_img = 'src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"'
content = content.replace(target_img, 'src={imgPanashe}')

# Replace Name
content = content.replace('alt="Helen Thompson"', 'alt="Panashe Mafunde"')
content = content.replace('Helen Thompson</h3>', 'Panashe Mafunde</h3>')

# Replace Quote
old_quote = """            Pork loin andouille rump, corned beef bacon kevin venison tail. Tri-tip boudin
            pig tenderloin ham. Meatloaf cupim picanha pork chop landjaeger
            pork chicken andouille jerky, shoulder flank turkey."""
new_quote = """            Fabulous modeling agency has the best faces, the best texture, and the best poses of models I've ever taken pictures of. They are simply the best."""
content = content.replace(old_quote, new_quote)

with open('src/components/CastingSection.tsx', 'w') as f:
    f.write(content)

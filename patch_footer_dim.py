import re

with open('src/components/Footer.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    'className="bg-gradient-to-br from-purple-900 to-[#d4af37] ',
    'className="bg-[#05070a] bg-gradient-to-br from-purple-900/40 to-[#d4af37]/20 '
)

with open('src/components/Footer.tsx', 'w') as f:
    f.write(content)

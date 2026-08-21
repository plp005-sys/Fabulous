import re

with open('src/components/Footer.tsx', 'r') as f:
    content = f.read()

# Update main padding
content = content.replace('pt-20 pb-12', 'pt-10 pb-6')

# Update grid spacing
content = content.replace('gap-10 mb-16', 'gap-6 mb-8')

# Update col 1 spacing
content = content.replace('lg:col-span-2 space-y-6', 'lg:col-span-2 space-y-4')

# Update bottom credits spacing
content = content.replace('pt-8 flex flex-col', 'pt-4 border-t border-white/5 mt-4 flex flex-col')

with open('src/components/Footer.tsx', 'w') as f:
    f.write(content)

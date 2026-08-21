import re

with open('src/components/MentorshipSection.tsx', 'r') as f:
    content = f.read()

content = content.replace('<span className="text-xs font-bold text-white font-mono">{program.price}</span>', '')
content = content.replace('({selectedProgram.price})', '')

with open('src/components/MentorshipSection.tsx', 'w') as f:
    f.write(content)

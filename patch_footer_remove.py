import re

with open('src/components/Footer.tsx', 'r') as f:
    content = f.read()

target = """              <li>
                <span className="text-neutral-500">Digital Scouting Guidelines</span>
              </li>
              <li>
                <span className="text-neutral-500">Model Welfare Charter</span>
              </li>
              <li>
                <span className="text-neutral-500">Press & Media Enquiries</span>
              </li>"""

content = content.replace(target, '')

with open('src/components/Footer.tsx', 'w') as f:
    f.write(content)

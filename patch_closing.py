import re

with open('src/components/CastingSection.tsx', 'r') as f:
    content = f.read()

target = """        </div>
      </section>

{/* 4. Casting Form Section */}"""

replacement = """        </div>
        </div>
      </section>

{/* 4. Casting Form Section */}"""

content = content.replace(target, replacement)

with open('src/components/CastingSection.tsx', 'w') as f:
    f.write(content)

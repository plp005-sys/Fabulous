import re

with open('src/components/CastingSection.tsx', 'r') as f:
    content = f.read()

import_str = "import { MODELS_DATA } from '../data/agencyData';"
new_import_str = "import { MODELS_DATA } from '../data/agencyData';\nimport zimbabweMaleBg from '../assets/images/zimbabwean_male_model_1_1787263925172.jpg';"
content = content.replace(import_str, new_import_str)

target = """      {/* 3.5. Digital Scouting Guidelines */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-white/10">
        <div className="text-center mb-16">"""

replacement = """      {/* 3.5. Digital Scouting Guidelines */}
      <section className="relative w-full py-24 border-t border-white/10 flex items-center justify-center">
        {/* Background Image with Dark Overlay */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${zimbabweMaleBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 20%',
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#111]/90 via-[#05070a]/80 to-[#111]/90" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-16">"""

content = content.replace(target, replacement)

with open('src/components/CastingSection.tsx', 'w') as f:
    f.write(content)

with open('src/components/Footer.tsx', 'r') as f:
    content = f.read()

target = """        {/* Global Cities Bar */}
        <div className="py-6 border-y border-white/10 flex flex-wrap items-center justify-between text-xs text-neutral-400 gap-4">
          <span className="font-semibold text-neutral-200">GLOBAL HEADQUARTERS:</span>
          <span>PARIS: 28 Place Vendôme</span>
          <span>•</span>
          <span>NEW YORK: 584 Broadway, SoHo</span>
          <span>•</span>
          <span>MILAN: Via Montenapoleone 8</span>
          <span>•</span>
          <span>LONDON: 14 Berkeley Square</span>
          <span>•</span>
          <span>TOKYO: Roppongi Minato-ku</span>
        </div>"""

replacement = """"""

content = content.replace(target, replacement)

with open('src/components/Footer.tsx', 'w') as f:
    f.write(content)

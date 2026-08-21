with open('src/components/Footer.tsx', 'r') as f:
    content = f.read()

target = """        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-4">
          <div>
            © {new Date().getFullYear()} Fabulous Modelling Agency. All Rights Reserved. Mentorship | Management | Coaching.
          </div>"""

replacement = """        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] text-neutral-500 gap-4">
          <div>
            © {new Date().getFullYear()} Fabulous Modelling Agency. All Rights Reserved.<br />
            site by PLP Media
          </div>"""

content = content.replace(target, replacement)

with open('src/components/Footer.tsx', 'w') as f:
    f.write(content)

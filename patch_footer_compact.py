import re

with open('src/components/Footer.tsx', 'r') as f:
    content = f.read()

# Make the padding smaller
content = content.replace('pt-10 pb-6', 'pt-8 pb-4')
content = content.replace('gap-6 mb-8', 'gap-4 mb-6')

# Brand & Bio: make contact info horizontal
target_contact = """            <div className="space-y-2 text-neutral-300">
              <div className="flex items-center gap-2">"""
replace_contact = """            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-neutral-300">
              <div className="flex items-center gap-2">"""
content = content.replace(target_contact, replace_contact)

# Remove the mt-1 from WhatsApp to align properly
content = content.replace('<div className="flex items-center gap-2 mt-1">', '<div className="flex items-center gap-2">')

# Newsletter: make it a flex row instead of stacked
target_form = """              <form onSubmit={handleNewsletter} className="space-y-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="editor@fashion.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-xs placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#e0218a] hover:bg-[#ff2a9d] text-white font-bold uppercase tracking-wider text-[11px] transition-all flex items-center justify-center gap-1.5"
                >"""
replace_form = """              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="editor@fashion.com"
                  className="flex-1 min-w-0 px-3.5 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#e0218a] hover:bg-[#ff2a9d] text-white font-bold uppercase tracking-wider text-[11px] transition-all flex items-center justify-center shrink-0"
                >"""
content = content.replace(target_form, replace_form)

# And remove the icon or space from button if it was there (the replace above keeps the opening tag, let's just make sure the rest is fine)

# Update Bottom Credits
target_credits = """          <div>
            © {new Date().getFullYear()} Fabulous Modelling Agency. All Rights Reserved.<br />
            site by PLP Media
          </div>"""
replace_credits = """          <div>
            © {new Date().getFullYear()} Fabulous Modelling Agency. All Rights Reserved. <span className="mx-2 text-white/20">|</span> site by PLP Media
          </div>"""
content = content.replace(target_credits, replace_credits)


with open('src/components/Footer.tsx', 'w') as f:
    f.write(content)

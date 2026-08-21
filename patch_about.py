import re

with open('src/components/AboutSection.tsx', 'r') as f:
    content = f.read()

# Header replacements
content = content.replace("Worldwide Agency Network", "Our Office")
content = content.replace("GLOBAL PRESENCE & OFFICES", "AGENCY HEADQUARTERS")
content = content.replace(
    "Headquartered in Paris and New York with direct management hubs across the world's primary fashion capitals.",
    "Located in the heart of Harare, Zimbabwe. Our vision is to identify and support talented youth and young women from disadvantaged backgrounds by using arts, sports, and culture platforms as a pathway to education and opportunity."
)

# Grid layout replacement
content = content.replace(
    '<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">',
    '<div className="flex justify-center mb-16">\n          <div className="w-full max-w-sm">'
)

# We also need to close the extra div after the map.
# Finding the end of the map block:
map_block = """          {AGENCY_INFO.locations.map((loc) => (
            <div"""

content = content.replace(map_block, map_block.replace('<div', '<div')) # wait, I just need to add a closing div after the map.
# Let's use regex or just string replacement carefully.
# The map ends with `          ))}
#         </div>
# 
#         {/* Agency Values & Standards */}`

content = content.replace(
    "          ))}\n        </div>\n\n        {/* Agency Values & Standards */}",
    "          ))}\n          </div>\n        </div>\n\n        {/* Agency Values & Standards */}"
)

# Values replacements
content = content.replace("across every show and editorial booking globally.", "across every show and editorial booking.")
content = content.replace("Global Mother Agency", "Local Roots, Global Reach")
content = content.replace(
    "Long-term career longevity over fleeting seasons. We strategically position talent with premier mother agency agreements across 12 countries.",
    "We believe in long-term career longevity over fleeting seasons, nurturing our models from their roots in Zimbabwe."
)
content = content.replace(
    "Immediate 2-hour option confirmations for luxury fashion houses, world-class photographers, and international casting directors.",
    "Immediate option confirmations for fashion houses, photographers, and casting directors."
)

with open('src/components/AboutSection.tsx', 'w') as f:
    f.write(content)

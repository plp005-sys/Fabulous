import re

with open('src/data/agencyData.ts', 'r') as f:
    content = f.read()

# Add import for Harare office
imports = "import imgHarareOffice from '../assets/images/office_harare_1787309194501.jpg';\n"
content = content.replace("import imgTariroCoach", imports + "import imgTariroCoach")

old_locations = """  locations: [
    {
      city: 'New York',
      address: '584 Broadway, Penthouse 11, SoHo, NY 10012',
      phone: '+1 212 555 0192',
      email: 'nyc@fabulousagency.com',
      image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
      timeZone: 'EST (UTC-5)'
    },
    {
      city: 'Paris',
      address: '28 Place Vendôme, 75001 Paris, France',
      phone: '+33 1 42 68 55 00',
      email: 'paris@fabulousagency.com',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
      timeZone: 'CET (UTC+1)'
    },
    {
      city: 'Milan',
      address: 'Via Montenapoleone 8, 20121 Milano MI, Italy',
      phone: '+39 02 7600 4411',
      email: 'milan@fabulousagency.com',
      image: 'https://images.unsplash.com/photo-1513581166391-887a96ddeafd?auto=format&fit=crop&w=800&q=80',
      timeZone: 'CET (UTC+1)'
    },
    {
      city: 'London',
      address: '14 Berkeley Square, Mayfair, London W1J 6BQ',
      phone: '+44 20 7946 0912',
      email: 'london@fabulousagency.com',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80',
      timeZone: 'GMT (UTC+0)'
    },
    {
      city: 'Tokyo',
      address: '6-10-1 Roppongi, Minato-ku, Tokyo 106-0032',
      phone: '+81 3 5555 8899',
      email: 'tokyo@fabulousagency.com',
      image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
      timeZone: 'JST (UTC+9)'
    }
  ]"""

new_locations = """  locations: [
    {
      city: 'Harare',
      address: '128 Samora Machel Avenue, Harare, Zimbabwe',
      phone: '+263 242 790 000',
      email: 'harare@fabulousagency.com',
      image: imgHarareOffice,
      timeZone: 'CAT (UTC+2)'
    }
  ]"""

content = content.replace(old_locations, new_locations)

with open('src/data/agencyData.ts', 'w') as f:
    f.write(content)

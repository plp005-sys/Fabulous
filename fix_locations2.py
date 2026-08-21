with open('./src/data/agencyData.ts', 'r') as f:
    content = f.read()

# First Card (Harare -> Victoria Falls)
content = content.replace("id: 'harare-fashion-week'", "id: 'victoria-falls-fashion-week'")
content = content.replace("title: 'Harare Nights: The Rise of Zimbabwean Haute Couture'", "title: 'Victoria Falls: The Rise of Zimbabwean Haute Couture'")
content = content.replace("along Samora Machel Avenue.", "along the Zambezi River.")
content = content.replace("The vibrant streets of Harare sparkled with life as the lights at the National Gallery rose", "The majestic views of Victoria Falls sparkled with life as the lights rose")

# Second Card (Bulawayo -> Masvingo)
content = content.replace("title: 'The Art of Scouting: Discovering Diamonds in Bulawayo'", "title: 'The Art of Scouting: Discovering Diamonds in Masvingo'")
content = content.replace("from Bulawayo, Mutare, and Gweru.", "from Masvingo, Mutare, and Gweru.")

with open('./src/data/agencyData.ts', 'w') as f:
    f.write(content)

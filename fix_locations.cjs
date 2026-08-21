const fs = require('fs');
let content = fs.readFileSync('./src/data/agencyData.ts', 'utf8');

content = content.replace(/, Zimbabwe \/ Paris/g, ', Zimbabwe');
content = content.replace(/, Zimbabwe \/ London/g, ', Zimbabwe');
content = content.replace(/, Zimbabwe \/ New York/g, ', Zimbabwe');
content = content.replace(/, Zimbabwe \/ Milan/g, ', Zimbabwe');
content = content.replace(/, Zimbabwe \/ Los Angeles/g, ', Zimbabwe');
content = content.replace(/, Zimbabwe \/ Tokyo/g, ', Zimbabwe');

fs.writeFileSync('./src/data/agencyData.ts', content, 'utf8');

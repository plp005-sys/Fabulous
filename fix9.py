with open('./src/data/agencyData.ts', 'r') as f:
    content = f.read()

import re
content = re.sub(r'spotsLeft:\s*3[\s,\]]+;', """spotsLeft: 3
  }
];""", content)

with open('./src/data/agencyData.ts', 'w') as f:
    f.write(content)

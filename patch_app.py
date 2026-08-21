import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

# Remove the EditorialSection component from rendering
target = """            {/* Editorial Stories */}
            <EditorialSection
              onSelectModelByName={handleSelectModelByName}
            />"""
content = content.replace(target, '')

# Also remove the import so we don't get linting errors
content = content.replace("import { EditorialSection } from './components/EditorialSection';\n", '')

with open('src/App.tsx', 'w') as f:
    f.write(content)

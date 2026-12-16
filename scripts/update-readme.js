const fs = require('fs');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const readme = fs.readFileSync('README.md', 'utf8');

const depsList = Object.entries(pkg.dependencies || {})
  .map(([name, version]) => `- **${name}**: \`${version}\``)
  .join('\n');

const updatedReadme = readme.replace(
  /<!-- DEPS:START -->[\s\S]*?<!-- DEPS:END -->/,
  `<!-- DEPS:START -->\n${depsList}\n<!-- DEPS:END -->`
);

fs.writeFileSync('README.md', updatedReadme);

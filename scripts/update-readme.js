const fs = require('fs');

function formatDeps(pkgPath) {
  if (!fs.existsSync(pkgPath)) return '_No dependencies found._';
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  const deps = pkg.dependencies || {};

  const entries = Object.entries(deps);
  if (entries.length === 0) return '_No dependencies._';

  return entries
    .map(([name, version]) => `- **${name}**: \`${version}\``)
    .join('\n');
}

function replaceSection(content, tag, replacement) {
  const regex = new RegExp(`(<!-- ${tag}:START -->)[\\s\\S]*?(<!-- ${tag}:END -->)`);
  return content.replace(regex, `$1\n${replacement}\n$2`);
}

let readme = fs.readFileSync('README.md', 'utf8');

readme = replaceSection(readme, 'ROOT-DEPS', formatDeps('package.json'));
readme = replaceSection(readme, 'CLIENT-DEPS', formatDeps('client/package.json'));
readme = replaceSection(readme, 'SERVER-DEPS', formatDeps('server/package.json'));

fs.writeFileSync('README.md', readme);

const fs = require('fs');
const path = require('path');

const target = path.join(
  __dirname,
  '..',
  'node_modules',
  'react-dev-utils',
  'checkRequiredFiles.js'
);

if (!fs.existsSync(target)) {
  return;
}

const source = fs.readFileSync(target, 'utf8');
const patched = source.replace('fs.accessSync(filePath, fs.F_OK);', 'fs.accessSync(filePath, fs.constants.F_OK);');

if (patched !== source) {
  fs.writeFileSync(target, patched);
}

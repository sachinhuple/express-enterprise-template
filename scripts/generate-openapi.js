/**
 * Generate openapi.json into docs/api/openapi.json
 */
import fs from 'fs';
import path from 'path';
import swaggerSpec from '../src/swagger.js';

const outDir = path.resolve('docs/api');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

fs.writeFileSync(path.join(outDir, 'openapi.json'), JSON.stringify(swaggerSpec, null, 2));
console.log('Wrote docs/api/openapi.json');

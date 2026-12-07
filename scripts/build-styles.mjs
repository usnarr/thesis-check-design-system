// Copies components/styles.css to dist/styles.css. Run after tsup, which cleans dist.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
mkdirSync(join(root, 'dist'), { recursive: true });
copyFileSync(join(root, 'components/styles.css'), join(root, 'dist/styles.css'));
console.log('dist/styles.css written');

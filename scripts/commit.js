import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

try {
  console.log('Adding changes...');
  execSync('git add .', { cwd: projectRoot, stdio: 'inherit' });
  
  console.log('\nCommitting changes...');
  execSync('git commit -m "Convert resume to markdown format and add rendered resume page"', { 
    cwd: projectRoot, 
    stdio: 'inherit' 
  });
  
  console.log('\nChanges committed successfully!');
} catch (error) {
  console.error('Error during commit:', error.message);
  process.exit(1);
}

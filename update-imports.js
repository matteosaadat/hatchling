const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '4-horse-competition/frontend/src');
const oldPath = 'types/';
const newPath = 'models/types/';

function updateImports(dir) {
    const files = fs.readdirSync(dir);

    files.forEach((file) => {
        const fullPath = path.join(dir, file);

        if (fs.statSync(fullPath).isDirectory()) {
            updateImports(fullPath);
        } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            const updatedContent = content.replace(
                new RegExp(`(['"])\\./${oldPath}`, 'g'),
                `$1./${newPath}`
            );

            if (content !== updatedContent) {
                fs.writeFileSync(fullPath, updatedContent, 'utf8');
                console.log(`Updated imports in: ${fullPath}`);
            }
        }
    });
}

updateImports(projectRoot);

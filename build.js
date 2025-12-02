const fs = require('fs');
const path = require('path');

const SRC_DIR = path.join(__dirname, 'src');
const SECTIONS_DIR = path.join(SRC_DIR, 'sections');
const OUTPUT_FILE = path.join(__dirname, 'index.html');
const TEMPLATE_FILE = path.join(SRC_DIR, 'template.html');

function build() {
    console.log('Building...');
    
    try {
        let template = fs.readFileSync(TEMPLATE_FILE, 'utf8');
        
        // Read all section files
        const files = fs.readdirSync(SECTIONS_DIR)
            .filter(file => file.endsWith('.html'))
            .sort(); // Ensure consistent order based on filename
            
        let sectionsContent = '';
        
        for (const file of files) {
            const content = fs.readFileSync(path.join(SECTIONS_DIR, file), 'utf8');
            sectionsContent += `<!-- SECTION: ${file} -->\n${content}\n`;
        }
        
        // Inject sections into template
        const finalHtml = template.replace('<!-- SECTIONS -->', sectionsContent);
        
        fs.writeFileSync(OUTPUT_FILE, finalHtml);
        console.log(`Build complete! Output: ${OUTPUT_FILE}`);
    } catch (err) {
        console.error('Build failed:', err);
    }
}

// Simple watch mode if requested
if (process.argv.includes('--watch')) {
    console.log('Watching for changes...');
    build();
    fs.watch(SRC_DIR, { recursive: true }, (eventType, filename) => {
        if (filename) {
            console.log(`Change detected in ${filename}, rebuilding...`);
            build();
        }
    });
} else {
    build();
}

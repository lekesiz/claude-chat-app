const { execSync } = require('child_process');
const path = require('path');

// Change to the project directory
process.chdir(__dirname);

const commands = [
    { cmd: 'git init', desc: 'Initializing git repository' },
    { cmd: 'git add .', desc: 'Adding all files' },
    { cmd: 'git commit -m "Initial commit: Claude Chat App"', desc: 'Creating commit' },
    { cmd: 'git remote add origin https://github.com/lekesiz/claude-chat-app.git', desc: 'Adding remote' },
    { cmd: 'git branch -M main', desc: 'Renaming branch to main' },
    { cmd: 'git push -u origin main', desc: 'Pushing to GitHub' }
];

console.log('🚀 Starting git push process...\n');
console.log(`📁 Working directory: ${process.cwd()}\n`);

for (const { cmd, desc } of commands) {
    try {
        console.log(`⏳ ${desc}...`);
        const output = execSync(cmd, { encoding: 'utf-8' });
        console.log(`✅ ${desc} - Done`);
        if (output) console.log(output);
        console.log('');
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        console.log('\n💡 Please run the following commands manually:');
        
        // Show remaining commands
        const currentIndex = commands.findIndex(c => c.cmd === cmd);
        for (let i = currentIndex; i < commands.length; i++) {
            console.log(`   ${commands[i].cmd}`);
        }
        process.exit(1);
    }
}

console.log('✨ Successfully pushed to GitHub!');
console.log('🌐 Visit: https://github.com/lekesiz/claude-chat-app');
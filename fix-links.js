const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('./src/app/components', function(filePath) {
  if (filePath.endsWith('.html') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    // We only want to replace /dashboard, /owners, /patients, /veterinarians, /appointments, /admin
    let newContent = content.replace(/routerLink="\/([a-z]+)/g, (match, p1) => {
      if (['dashboard', 'owners', 'patients', 'veterinarians', 'appointments', 'admin'].includes(p1)) {
        return `routerLink="/app/${p1}`;
      }
      return match;
    });
    
    // Also fix router.navigate(['/owners']) in TS files
    newContent = newContent.replace(/navigate\(\[\'\/([a-z]+)\'/g, (match, p1) => {
      if (['dashboard', 'owners', 'patients', 'veterinarians', 'appointments', 'admin'].includes(p1)) {
        return `navigate(['/app/${p1}'`;
      }
      return match;
    });

    // Also fix sidebar.component.ts menuItems: path: '/dashboard'
    newContent = newContent.replace(/path:\s*'\/([a-z]+)'/g, (match, p1) => {
      if (['dashboard', 'owners', 'patients', 'veterinarians', 'appointments', 'admin'].includes(p1)) {
        return `path: '/app/${p1}'`;
      }
      return match;
    });

    if (content !== newContent) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log(`Updated ${filePath}`);
    }
  }
});

const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Colors
content = content.replace(/bg-\[#F9F7F2\]/g, 'bg-white');
content = content.replace(/text-\[#1A1A1A\]/g, 'text-slate-900');
content = content.replace(/bg-\[#1A1A1A\]/g, 'bg-slate-900');
content = content.replace(/border-\[#1A1A1A\]/g, 'border-slate-200');
content = content.replace(/bg-\[#E8E4DF\]/g, 'bg-slate-100');

// Fonts
content = content.replace(/font-serif/g, 'font-display');
content = content.replace(/italic opacity-10/g, 'text-blue-600 opacity-20 font-display font-black');

// H1 Changes
content = content.replace(/Digitale <span className="italic">Präzision\.<\/span><br \/>/g, 'Digitale <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Präzision.</span><br />');
content = content.replace(/<span className="italic opacity-80">Verbindung\.<\/span>/g, '<span className="font-black">Verbindung.</span>');

// Images
content = content.replace(/className="w-full h-full object-cover grayscale"/g, 'className="w-full h-full object-cover rounded-2xl shadow-2xl"');
content = content.replace(/className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 mix-blend-multiply"/g, 'className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"');
content = content.replace(/className="w-full h-full object-cover grayscale mix-blend-multiply opacity-90"/g, 'className="w-full h-full object-cover rounded-2xl shadow-xl"');

fs.writeFileSync('src/App.tsx', content);

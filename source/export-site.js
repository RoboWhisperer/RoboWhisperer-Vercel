// Copies the finished page and only the assets it uses from public/ into ../site, leaving the design drafts behind.
const fs = require('fs')
const path = require('path')
const site = path.join(__dirname, '..', 'site')
const assets = [
  'style.css', 'art.js', 'sans.woff2', 'mono.woff2', 'Geist-LICENSE.txt', 'Mono-LICENSE.txt', 'Lucide-LICENSE.txt',
  ...['site.css', 'layouts.css', 'end.css', 'end.js', 'motion.js', 'gsap.min.js', 'ScrollTrigger.min.js', 'SplitText.min.js', 'serif.woff2', 'Instrument-LICENSE.txt'].map(name => 'eclipse/' + name)
]
fs.mkdirSync(path.join(site, 'eclipse'), { recursive: true })
for (const asset of assets) fs.copyFileSync(path.join(__dirname, 'public', asset), path.join(site, asset))
const page = fs.readFileSync(path.join(__dirname, 'public', '2.html'), 'utf8')
fs.writeFileSync(path.join(site, 'index.html'), page.replace('<title>RoboWhisperer — Eclipse', '<title>RoboWhisperer'))

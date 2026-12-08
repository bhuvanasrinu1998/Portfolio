import fs from 'node:fs';
import path from 'node:path';

// Approximate Helvetica character width helper (in 1/1000 em) for accurate word wrapping
function charWidth(ch, bold = false) {
  if (ch === ' ') return 278;
  if ('ilI.,;:\'|!'.includes(ch)) return bold ? 280 : 240;
  if ('ftjr()[]{}'.includes(ch)) return bold ? 360 : 320;
  if ('mwMW@#%&'.includes(ch)) return bold ? 860 : 780;
  if (ch >= 'A' && ch <= 'Z') return bold ? 720 : 670;
  if (ch >= '0' && ch <= '9') return 556;
  return bold ? 575 : 535;
}

function measureText(str, fontSize, bold = false) {
  let w = 0;
  for (const ch of str) w += charWidth(ch, bold);
  return (w * fontSize) / 1000;
}

function wrapText(text, maxWidth, fontSize, bold = false) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (measureText(test, fontSize, bold) <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// Convert UTF-8 string to PDF WinAnsi literal string bytes
function pdfStr(str) {
  const cleaned = str
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, '\\225')
    .replace(/\u2013/g, '\\226')
    .replace(/\u2014/g, '\\227')
    .replace(/\u00D7/g, 'x');

  let out = '';
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (ch === '\\' && /^\\[0-7]{3}/.test(cleaned.slice(i, i + 4))) {
      out += cleaned.slice(i, i + 4);
      i += 3;
      continue;
    }
    if (ch === '\\' || ch === '(' || ch === ')') {
      out += '\\' + ch;
    } else if (ch.charCodeAt(0) >= 32 && ch.charCodeAt(0) <= 126) {
      out += ch;
    } else {
      out += ' ';
    }
  }
  return `(${out})`;
}

const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN_X = 38;
const MARGIN_TOP = 32;
const MARGIN_BOTTOM = 28;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

const pages = [{ commands: [], links: [] }];
let curPageIdx = 0;
let y = PAGE_H - MARGIN_TOP;

function newPage() {
  pages.push({ commands: [], links: [] });
  curPageIdx = pages.length - 1;
  y = PAGE_H - MARGIN_TOP;
}

function ensureSpace(heightNeeded) {
  if (y - heightNeeded < MARGIN_BOTTOM) {
    newPage();
  }
}

function addCmd(cmd) {
  pages[curPageIdx].commands.push(cmd);
}

function drawText(text, x, yPos, { size = 9, bold = false, color = [0.1, 0.12, 0.16] } = {}) {
  const font = bold ? '/F2' : '/F1';
  addCmd(
    `BT ${color[0]} ${color[1]} ${color[2]} rg ${font} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${yPos.toFixed(2)} Tm ${pdfStr(text)} Tj ET`
  );
}

function drawLine(x1, y1, x2, y2, width = 0.6, color = [0.76, 0.81, 0.87]) {
  addCmd(
    `${width} w ${color[0]} ${color[1]} ${color[2]} RG ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`
  );
}

function addLinkAnnotation(x, yPos, width, height, url) {
  pages[curPageIdx].links.push({
    rect: [x, yPos - 2, x + width, yPos + height],
    url,
  });
}

function addSectionHeader(title) {
  ensureSpace(24);
  y -= 6;
  drawText(title.toUpperCase(), MARGIN_X, y, {
    size: 9.8,
    bold: true,
    color: [0.06, 0.32, 0.52],
  });
  y -= 3.5;
  drawLine(MARGIN_X, y, PAGE_W - MARGIN_X, y, 0.7, [0.74, 0.82, 0.89]);
  y -= 11;
}

function addParagraph(text, { size = 8.9, bold = false, indent = 0, leading = 11.4, color = [0.15, 0.17, 0.22] } = {}) {
  const lines = wrapText(text, CONTENT_W - indent, size, bold);
  for (const line of lines) {
    ensureSpace(leading);
    drawText(line, MARGIN_X + indent, y, { size, bold, color });
    y -= leading;
  }
}

function addBullet(text, { size = 8.8, indent = 6, leading = 11.2 } = {}) {
  const bulletX = MARGIN_X + indent;
  const textX = MARGIN_X + indent + 9;
  const lines = wrapText(text, CONTENT_W - indent - 9, size, false);
  lines.forEach((line, idx) => {
    ensureSpace(leading);
    if (idx === 0) {
      drawText('\u2022', bulletX, y, { size, bold: true, color: [0.06, 0.32, 0.52] });
    }
    drawText(line, textX, y, { size, bold: false, color: [0.15, 0.17, 0.22] });
    y -= leading;
  });
}

function addLabeledLine(label, value, { size = 8.8, leading = 11.3 } = {}) {
  const labelW = measureText(label + ' ', size, true);
  const fullText = `${label} ${value}`;
  const lines = wrapText(fullText, CONTENT_W, size, false);
  lines.forEach((line, idx) => {
    ensureSpace(leading);
    if (idx === 0) {
      drawText(label, MARGIN_X, y, { size, bold: true, color: [0.09, 0.11, 0.15] });
      const rest = line.slice(label.length).trimStart();
      if (rest) {
        drawText(rest, MARGIN_X + labelW, y, { size, bold: false, color: [0.16, 0.18, 0.22] });
      }
    } else {
      drawText(line, MARGIN_X, y, { size, bold: false, color: [0.16, 0.18, 0.22] });
    }
    y -= leading;
  });
}

// ==================================================
// 2. CONTACT INFORMATION
// ==================================================
drawText('BHUVANA KRUTHI BANDARUPALLI', MARGIN_X, y, {
  size: 16,
  bold: true,
  color: [0.06, 0.1, 0.18],
});
y -= 13.5;

drawText('B.Tech CSE (AI/ML) Student | Software Developer | AI/ML Enthusiast', MARGIN_X, y, {
  size: 9.6,
  bold: true,
  color: [0.06, 0.32, 0.52],
});
y -= 12.5;

const contactParts = [
  { text: 'bhuvanasrinu1998@gmail.com', url: 'mailto:bhuvanasrinu1998@gmail.com' },
  { text: '25wh1a6673@bvrithyderabad.edu.in', url: 'mailto:25wh1a6673@bvrithyderabad.edu.in' },
];

let cx = MARGIN_X;
contactParts.forEach((part, idx) => {
  if (idx > 0) {
    const sep = '   |   ';
    drawText(sep, cx, y, { size: 8.6, color: [0.45, 0.48, 0.54] });
    cx += measureText(sep, 8.6, false);
  }
  drawText(part.text, cx, y, { size: 8.6, color: [0.06, 0.32, 0.52] });
  const w = measureText(part.text, 8.6, false);
  addLinkAnnotation(cx, y, w, 9.5, part.url);
  cx += w;
});
y -= 11;

const profileParts = [
  {
    text: 'LinkedIn: linkedin.com/in/bhuvana-kruthi-bandarupalli-861b96377/',
    url: 'https://www.linkedin.com/in/bhuvana-kruthi-bandarupalli-861b96377/',
  },
  {
    text: 'GitHub: github.com/bhuvanasrinu1998',
    url: 'https://github.com/bhuvanasrinu1998',
  },
];

cx = MARGIN_X;
profileParts.forEach((part, idx) => {
  if (idx > 0) {
    const sep = '   |   ';
    drawText(sep, cx, y, { size: 8.6, color: [0.45, 0.48, 0.54] });
    cx += measureText(sep, 8.6, false);
  }
  drawText(part.text, cx, y, { size: 8.6, color: [0.06, 0.32, 0.52] });
  const w = measureText(part.text, 8.6, false);
  addLinkAnnotation(cx, y, w, 9.5, part.url);
  cx += w;
});
y -= 4;

// ==================================================
// 3. PROFESSIONAL SUMMARY
// ==================================================
addSectionHeader('Professional Summary');
addParagraph(
  'Second-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at BVRIT Hyderabad College of Engineering for Women, maintaining a CGPA of 8.34/10. Experienced in collaborative hackathon projects involving AI-powered e-commerce recommendations, food redistribution platforms, and industrial hazard monitoring prototypes. Interested in software development, AI/ML applications, and building practical technology solutions.',
  { size: 8.8, leading: 11 }
);

// ==================================================
// 4. EDUCATION
// ==================================================
addSectionHeader('Education');
ensureSpace(28);
drawText('B.Tech \u2013 Computer Science and Engineering', MARGIN_X, y, {
  size: 9.4,
  bold: true,
  color: [0.08, 0.1, 0.15],
});
const gradText = 'Expected Graduation: 2029';
drawText(gradText, PAGE_W - MARGIN_X - measureText(gradText, 8.8, true), y, {
  size: 8.8,
  bold: true,
  color: [0.06, 0.32, 0.52],
});
y -= 11.2;

drawText('Specialization: Artificial Intelligence and Machine Learning', MARGIN_X, y, {
  size: 8.9,
  bold: true,
  color: [0.18, 0.21, 0.26],
});
const cgpaText = 'CGPA: 8.34/10';
drawText(cgpaText, PAGE_W - MARGIN_X - measureText(cgpaText, 8.8, true), y, {
  size: 8.8,
  bold: true,
  color: [0.1, 0.12, 0.16],
});
y -= 11.2;

addParagraph('BVRIT Hyderabad College of Engineering for Women', {
  size: 8.8,
  color: [0.25, 0.28, 0.33],
  leading: 10.5,
});

// ==================================================
// 5. TECHNICAL SKILLS
// ==================================================
addSectionHeader('Technical Skills');
addLabeledLine('Programming Languages:', 'Python, Java, JavaScript, SQL', { size: 8.7, leading: 10.8 });
addLabeledLine('Frontend:', 'HTML, CSS, React.js, Next.js, Tailwind CSS', { size: 8.7, leading: 10.8 });
addLabeledLine('Backend:', 'Node.js, Express.js, REST APIs', { size: 8.7, leading: 10.8 });
addLabeledLine(
  'AI/ML:',
  'Artificial Intelligence, Machine Learning Fundamentals, Generative AI Concepts, AI-Powered Applications, Recommendation Systems, AI Matching Concepts',
  { size: 8.7, leading: 10.8 }
);
addLabeledLine('Databases:', 'SQL, MySQL', { size: 8.7, leading: 10.8 });
addLabeledLine('Developer Tools:', 'Git, GitHub, Visual Studio Code', { size: 8.7, leading: 10.8 });
addLabeledLine('Geospatial:', 'GIS Data Formats, Location-Based Monitoring Concepts', { size: 8.7, leading: 10.5 });

// ==================================================
// 6. PROJECTS
// ==================================================
addSectionHeader('Projects');

const projects = [
  {
    title: 'SmartBundle AI \u2013 Team Project',
    event: 'DEMUX 3.0 Hackathon',
    tech: 'Next.js, React, Tailwind CSS, Python, REST APIs, Git/GitHub',
    repo: 'https://github.com/sriyukthach/SmartBundle-AI',
    bullets: [
      'Developed an AI-powered e-commerce recommendation and smart bundling solution providing context-aware product suggestions.',
      'Designed cart-aware recommendation flows that analyze active shopping basket items and propose relevant product combinations.',
      'Includes a dashboard for visualizing product bundle affinity and supporting checkout value optimization.',
    ],
  },
  {
    title: 'PyroSentinel-GIS \u2013 Team Project',
    event: 'Smart India Hackathon 2026',
    tech: 'Python, GIS Data Formats, Web Technologies, REST APIs, Git/GitHub',
    repo: 'https://github.com/pvsatvika/pyrosentinel-gis',
    bullets: [
      'Developed an industrial fire monitoring prototype as a team project for Smart India Hackathon 2026.',
      'Focused on identifying potential industrial fire hazards using location-based hazard monitoring workflows.',
      'Involved alert propagation logic and prototype workflows for hazard monitoring.',
    ],
  },
  {
    title: 'FoodLink \u2013 Team Project',
    event: 'Prompt Wars',
    tech: 'React, JavaScript, Node.js, Express.js, Python, REST APIs, Git/GitHub',
    repo: 'https://github.com/sriyukthach/FoodLink-AI',
    bullets: [
      'Developed an AI-powered food redistribution and food-waste management platform connecting surplus food donors, NGOs, and delivery personnel.',
      'Implemented smart matching coordination to streamline pickup routes and reduce perishable food waste.',
      'Selected through Round 1 and advanced to Round 2 of Prompt Wars.',
    ],
  },
  {
    title: 'E-Commerce Interface Challenge \u2013 Individual Project',
    event: 'WEB2CART / ISTE Full-Stack E-Commerce Challenge',
    tech: null,
    repo: null,
    bullets: [
      'Participated as an individual developer.',
      'Applied web development concepts to an e-commerce interface.',
    ],
  },
];

for (const proj of projects) {
  ensureSpace(36);
  drawText(proj.title, MARGIN_X, y, { size: 9.2, bold: true, color: [0.06, 0.1, 0.18] });
  const eventW = measureText(proj.event, 8.6, true);
  drawText(proj.event, PAGE_W - MARGIN_X - eventW, y, {
    size: 8.6,
    bold: true,
    color: [0.06, 0.32, 0.52],
  });
  y -= 10.8;

  if (proj.tech) {
    addLabeledLine('Technologies:', proj.tech, { size: 8.5, leading: 10.6 });
  }
  if (proj.repo) {
    ensureSpace(10.8);
    const label = 'Repository: ';
    const lw = measureText(label, 8.5, true);
    drawText(label, MARGIN_X, y, { size: 8.5, bold: true, color: [0.09, 0.11, 0.15] });
    drawText(proj.repo, MARGIN_X + lw, y, { size: 8.5, color: [0.06, 0.32, 0.52] });
    addLinkAnnotation(MARGIN_X + lw, y, measureText(proj.repo, 8.5, false), 9.5, proj.repo);
    y -= 10.8;
  }
  for (const b of proj.bullets) {
    addBullet(b, { size: 8.6, indent: 6, leading: 10.6 });
  }
  y -= 2.5;
}

// ==================================================
// 7. HACKATHONS & TECHNICAL COMPETITIONS
// ==================================================
addSectionHeader('Hackathons & Technical Competitions');

const hackathonEntries = [
  'Adobe University Hackathon 2026 \u2013 Participant.',
  'Smart India Hackathon 2026 \u2013 Team Member, PyroSentinel-GIS.',
  'HackWithHyderabad 3.0 \u2013 Participant, 8-hour technology hackathon organized at Microsoft Office, Hyderabad.',
  'DEMUX 3.0 \u2013 Team Member, SmartBundle AI.',
  "NRCM's CodeStorm 2K26 \u2013 Participant, 36-hour national-level hackathon.",
  'Prompt Wars \u2013 Team Member, FoodLink; advanced from Round 1 to Round 2.',
  'hackFront India \u2013 Edition 01, 2026 \u2013 Team Member, TETRATECHS.',
  'WEB2CART / ISTE Full-Stack E-Commerce Challenge \u2013 Individual Participant.',
];

for (const entry of hackathonEntries) {
  addBullet(entry, { size: 8.6, indent: 6, leading: 10.6 });
}

// ==================================================
// 8. CERTIFICATIONS & ADDITIONAL PARTICIPATION
// ==================================================
addSectionHeader('Certifications & Additional Participation');

const certifications = [
  'Anthropic AI Fluency: Frameworks and Foundations \u2013 Certificate of Completion.',
  'TEDx BVRIT Hyderabad \u2013 Certificate of Participation.',
];

for (const cert of certifications) {
  addBullet(cert, { size: 8.6, indent: 6, leading: 10.6 });
}

// ==================================================
// 9. LEADERSHIP & EXTRACURRICULAR ACTIVITIES
// ==================================================
addSectionHeader('Leadership & Extracurricular Activities');
ensureSpace(22);
drawText('National Service Scheme (NSS) \u2013 Member', MARGIN_X, y, {
  size: 9,
  bold: true,
  color: [0.08, 0.1, 0.15],
});
const instText = 'BVRIT Hyderabad College of Engineering for Women';
drawText(instText, PAGE_W - MARGIN_X - measureText(instText, 8.6, false), y, {
  size: 8.6,
  color: [0.3, 0.34, 0.39],
});
y -= 10.8;
addParagraph(
  'Participates in institutional community service, social responsibility, civic awareness, and community welfare initiatives.',
  { size: 8.6, leading: 10.6 }
);

// ==================================================
// SERIALIZE PDF 1.4 DOCUMENT
// ==================================================
const objects = [];
const addObject = (body) => {
  objects.push(body);
  return objects.length;
};

const catalogId = addObject('');
const pagesId = addObject('');
const fontRegularId = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
const fontBoldId = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');

const pageIds = [];
for (const page of pages) {
  const streamContent = page.commands.join('\n');
  const streamId = addObject(
    `<< /Length ${Buffer.byteLength(streamContent, 'latin1')} >>\nstream\n${streamContent}\nendstream`
  );

  const annotIds = [];
  for (const link of page.links) {
    const [x1, y1, x2, y2] = link.rect.map((v) => v.toFixed(2));
    const annotId = addObject(
      `<< /Type /Annot /Subtype /Link /Rect [${x1} ${y1} ${x2} ${y2}] /Border [0 0 0] /A << /S /URI /URI ${pdfStr(link.url)} >> >>`
    );
    annotIds.push(annotId);
  }

  const annotsEntry = annotIds.length ? ` /Annots [${annotIds.map((id) => `${id} 0 R`).join(' ')}]` : '';
  const pageId = addObject(
    `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${streamId} 0 R${annotsEntry} >>`
  );
  pageIds.push(pageId);
}

objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

let pdf = '%PDF-1.4\n';
const offsets = [0];
for (let i = 0; i < objects.length; i++) {
  offsets.push(Buffer.byteLength(pdf, 'latin1'));
  pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
}

const xrefOffset = Buffer.byteLength(pdf, 'latin1');
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += '0000000000 65535 f \n';
for (let i = 1; i <= objects.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

fs.mkdirSync(path.resolve('public'), { recursive: true });
const outPath = path.resolve('public/Bhuvana_Kruthi_Bandarupalli_Resume.pdf');
fs.writeFileSync(outPath, pdf, 'latin1');
console.log(`Generated ${outPath} (${pages.length} pages, final y=${y.toFixed(1)}, ${Buffer.byteLength(pdf, 'latin1')} bytes)`);

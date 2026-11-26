/**
 * Verification Script for EV-Cycle Figma Posters
 * Validates file existence, SVG XML structure, dimensions, empirical data tokens,
 * negative checks for removed clutter, and absolute canvas coordinate bounds & collisions.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const poster1Path = path.join(rootDir, 'posters', 'poster-1-business-model.svg');
const poster2Path = path.join(rootDir, 'posters', 'poster-2-building-cycle.svg');
const previewPath = path.join(rootDir, 'posters', 'posters-preview.html');
const figmaGuidePath = path.join(rootDir, 'posters', 'FIGMA_BLUEPRINT_AND_COPY.md');

let totalChecks = 0;
let passedChecks = 0;

function assert(condition, message) {
  totalChecks++;
  if (condition) {
    passedChecks++;
    console.log(`[PASS] ${message}`);
  } else {
    console.error(`[FAIL] ${message}`);
  }
}

console.log('--- Verifying EV-Cycle Posters Deliverables ---');

// 1. Poster 1 Validation
assert(fs.existsSync(poster1Path), 'posters/poster-1-business-model.svg exists');
if (fs.existsSync(poster1Path)) {
  const content = fs.readFileSync(poster1Path, 'utf8');
  assert(content.includes('viewBox="0 0 1920 1080"'), 'Poster 1 has viewBox="0 0 1920 1080"');
  assert(content.startsWith('<svg') && content.trim().endsWith('</svg>'), 'Poster 1 has valid SVG root tags');
  assert(content.includes('128 GWh'), 'Poster 1 includes 128 GWh E-waste token');
  assert(content.includes('1.82 Cr'), 'Poster 1 includes ₹1.82 Cr vendor OPEX savings');
  assert(content.includes('6,500'), 'Poster 1 includes ₹6,500 CapEx unit economics');
  assert(content.includes('7.5 Month'), 'Poster 1 includes 7.5 Month payback period');
  assert(content.includes('SDG 7'), 'Poster 1 includes UN SDG 7 mapping');
  assert(content.includes('BWMR 2022'), 'Poster 1 includes BWMR 2022 regulatory alignment');
  assert(content.includes('#051C2C'), 'Poster 1 uses McKinsey Deep Navy primary color #051C2C');
  
  // Negative checks (Must be absent)
  assert(!content.includes('CONTINUOUS INTERNAL ASSESSMENT'), 'Poster 1 has removed CIA-II reference');
  assert(!content.includes('POSTER 1: BUSINESS MODEL'), 'Poster 1 has removed old footer title');
  assert(!content.includes('SECOND-LIFE EV BATTERY STORAGE'), 'Poster 1 has removed old banner');
  assert(!content.includes('Modular Battery Energy Storage Systems (BESS) • Battery-as-a-Service'), 'Poster 1 has removed old tagline');
  assert(!content.includes('EV-Cycle Sustainability Initiative'), 'Poster 1 has removed old bottom disclaimer');
  assert(!content.includes('Second-life stationary energy storage for off-grid micro-enterprises and circular OEM battery stewardship.'), 'Poster 1 has removed the subtitle');
  assert(!content.includes('Industrial cascading lifecycle from automotive pack intake to high-throughput EIS grading'), 'Poster 1 does not contain Poster 2 subtitle');
}

// 2. Poster 2 Validation
assert(fs.existsSync(poster2Path), 'posters/poster-2-building-cycle.svg exists');
if (fs.existsSync(poster2Path)) {
  const content = fs.readFileSync(poster2Path, 'utf8');
  assert(content.includes('viewBox="0 0 1920 1080"'), 'Poster 2 has viewBox="0 0 1920 1080"');
  assert(content.startsWith('<svg') && content.trim().endsWith('</svg>'), 'Poster 2 has valid SVG root tags');
  assert(content.includes('EIS Diagnostic'), 'Poster 2 includes EIS Diagnostic step');
  assert(content.includes('2 mΩ') || content.includes('2 m&Omega;'), 'Poster 2 includes ΔIR ≤ 2 mΩ tolerance');
  assert(content.includes('IS 16893'), 'Poster 2 includes IS 16893 safety standard');
  assert(content.includes('LFP') || content.includes('LiFePO4'), 'Poster 2 includes LFP / LiFePO4 chemistry');
  assert(content.includes('95%'), 'Poster 2 includes 95%+ metal recovery');
  assert(content.includes('Closed-Loop'), 'Poster 2 includes Closed-Loop cascading');
  assert(content.includes('#051C2C'), 'Poster 2 uses McKinsey Deep Navy primary color #051C2C');

  // Negative checks (Must be absent)
  assert(!content.includes('CONTINUOUS INTERNAL ASSESSMENT'), 'Poster 2 has removed CIA-II reference');
  assert(!content.includes('POSTER 2: BUILDING CYCLE'), 'Poster 2 has removed old footer title');
  assert(!content.includes('SECOND-LIFE EV BATTERY STORAGE'), 'Poster 2 has removed old banner');
  assert(!content.includes('Second-life stationary energy storage for off-grid micro-enterprises and circular OEM battery stewardship.'), 'Poster 2 does not contain Poster 1 subtitle');
  assert(!content.includes('Industrial cascading lifecycle from automotive pack intake to high-throughput EIS grading, modular BESS assembly, and closed-loop metallurgy.'), 'Poster 2 has removed the industrial cascading subtitle');
}

// 3. HTML Preview Validation
assert(fs.existsSync(previewPath), 'posters/posters-preview.html exists');
if (fs.existsSync(previewPath)) {
  const previewContent = fs.readFileSync(previewPath, 'utf8');
  assert(previewContent.includes('poster-1-business-model.svg'), 'Preview references Poster 1');
  assert(previewContent.includes('poster-2-building-cycle.svg'), 'Preview references Poster 2');
}

// 4. Figma Guide Validation
assert(fs.existsSync(figmaGuidePath), 'posters/FIGMA_BLUEPRINT_AND_COPY.md exists');
if (fs.existsSync(figmaGuidePath)) {
  const guideContent = fs.readFileSync(figmaGuidePath, 'utf8');
  assert(guideContent.includes('1920'), 'Figma guide specifies 1920 canvas width');
  assert(guideContent.includes('#051C2C'), 'Figma guide specifies McKinsey Deep Navy #051C2C');
  assert(!guideContent.includes('Second-life stationary energy storage for off-grid micro-enterprises and circular OEM battery stewardship.'), 'Figma guide removed Poster 1 subtitle');
  assert(!guideContent.includes('Industrial cascading lifecycle from automotive pack intake to high-throughput EIS grading, modular BESS assembly, and closed-loop metallurgy.'), 'Figma guide removed Poster 2 subtitle');
}

// 5. Automated Coordinate & Collision Check Function
function testSvgCollisionsAndBounds(filePath, label) {
  const content = fs.readFileSync(filePath, 'utf8');
  const tagRegex = /<(\/?)([\w-]+)([^>]*)>/g;
  let match;
  let transformStack = [{ x: 0, y: 0 }];
  let textNodes = [];

  while ((match = tagRegex.exec(content)) !== null) {
    const isClose = match[1] === '/';
    const tagName = match[2];
    const attrs = match[3];

    if (tagName === 'g') {
      if (isClose) {
        if (transformStack.length > 1) transformStack.pop();
      } else {
        const trMatch = attrs.match(/transform="translate\(([^,]+),\s*([^)]+)\)"/);
        const currentTr = transformStack[transformStack.length - 1];
        if (trMatch) {
          transformStack.push({
            x: currentTr.x + parseFloat(trMatch[1]),
            y: currentTr.y + parseFloat(trMatch[2])
          });
        } else {
          transformStack.push({ ...currentTr });
        }
      }
    } else if (tagName === 'text' && !isClose) {
      const currentTr = transformStack[transformStack.length - 1];
      const xMatch = attrs.match(/x="([^"]+)"/);
      const yMatch = attrs.match(/y="([^"]+)"/);
      const fsMatch = attrs.match(/font-size="([^"]+)"/);

      const localX = xMatch ? parseFloat(xMatch[1]) : 0;
      const localY = yMatch ? parseFloat(yMatch[1]) : 0;
      const fontSize = fsMatch ? parseFloat(fsMatch[1]) : 12;

      const closeIdx = content.indexOf('</text>', tagRegex.lastIndex);
      const rawText = content.substring(tagRegex.lastIndex, closeIdx);
      const cleanText = rawText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

      const absX = currentTr.x + localX;
      const absY = currentTr.y + localY;
      const estWidth = cleanText.length * fontSize * 0.58;
      const absRight = absX + estWidth;

      textNodes.push({ text: cleanText, absX, absY, fontSize, estWidth, absRight });
    }
  }

  let overflows = 0;
  let collisions = 0;

  textNodes.forEach(t => {
    if (t.absRight > 1890 || t.absY > 1050 || t.absX < 30) overflows++;
  });

  for (let i = 0; i < textNodes.length; i++) {
    for (let j = i + 1; j < textNodes.length; j++) {
      const a = textNodes[i];
      const b = textNodes[j];
      if (Math.abs(a.absY - b.absY) < 4) {
        if (a.absX <= b.absX && a.absRight > b.absX + 2) collisions++;
        else if (b.absX <= a.absX && b.absRight > a.absX + 2) collisions++;
      }
    }
  }

  assert(overflows === 0, `${label} has 0 canvas boundary overflows`);
  assert(collisions === 0, `${label} has 0 baseline text collisions / overlaps`);
}

function testRectCollisions(filePath, label) {
  const content = fs.readFileSync(filePath, 'utf8');
  const tagRegex = /<(\/?)([\w-]+)([^>]*)>/g;
  let match;
  let transformStack = [{ x: 0, y: 0 }];
  let rects = [];

  while ((match = tagRegex.exec(content)) !== null) {
    const isClose = match[1] === '/';
    const tagName = match[2];
    const attrs = match[3];

    if (tagName === 'g') {
      if (isClose) {
        if (transformStack.length > 1) transformStack.pop();
      } else {
        const trMatch = attrs.match(/transform="translate\(([^,]+),\s*([^)]+)\)"/);
        const currentTr = transformStack[transformStack.length - 1];
        if (trMatch) {
          transformStack.push({
            x: currentTr.x + parseFloat(trMatch[1]),
            y: currentTr.y + parseFloat(trMatch[2])
          });
        } else {
          transformStack.push({ ...currentTr });
        }
      }
    } else if (tagName === 'rect' && !isClose) {
      const currentTr = transformStack[transformStack.length - 1];
      const x = parseFloat((attrs.match(/x="([^"]+)"/) || [0, 0])[1]);
      const y = parseFloat((attrs.match(/y="([^"]+)"/) || [0, 0])[1]);
      const w = parseFloat((attrs.match(/width="([^"]+)"/) || [0, 0])[1]);
      const h = parseFloat((attrs.match(/height="([^"]+)"/) || [0, 0])[1]);

      if (w > 0 && h > 0 && w < 1920) {
        rects.push({
          absX: currentTr.x + x,
          absY: currentTr.y + y,
          w,
          h,
          absRight: currentTr.x + x + w,
          absBottom: currentTr.y + y + h
        });
      }
    }
  }

  let partialCollisions = 0;
  for (let i = 0; i < rects.length; i++) {
    for (let j = i + 1; j < rects.length; j++) {
      const r1 = rects[i];
      const r2 = rects[j];

      const noOverlap = r1.absRight <= r2.absX || r2.absRight <= r1.absX || r1.absBottom <= r2.absY || r2.absBottom <= r1.absY;
      if (!noOverlap) {
        const r1InsideR2 = r1.absX >= r2.absX && r1.absRight <= r2.absRight && r1.absY >= r2.absY && r1.absBottom <= r2.absBottom;
        const r2InsideR1 = r2.absX >= r1.absX && r2.absRight <= r1.absRight && r2.absY >= r1.absY && r2.absBottom <= r1.absBottom;
        if (!r1InsideR2 && !r2InsideR1) partialCollisions++;
      }
    }
  }

  assert(partialCollisions === 0, `${label} has 0 overlapping/colliding box containers`);
}

testSvgCollisionsAndBounds(poster1Path, 'Poster 1');
testSvgCollisionsAndBounds(poster2Path, 'Poster 2');
testRectCollisions(poster1Path, 'Poster 1');
testRectCollisions(poster2Path, 'Poster 2');

console.log(`\nResults: ${passedChecks}/${totalChecks} checks passed.`);
if (passedChecks === totalChecks) {
  console.log('ALL VERIFICATIONS PASSED WITH ZERO ERRORS!');
  process.exit(0);
} else {
  console.log('Some verifications failed.');
  process.exit(1);
}

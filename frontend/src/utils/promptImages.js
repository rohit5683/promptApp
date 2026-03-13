function hashString(input) {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function pickPalette(seed) {
  const palettes = [
    ['#0f172a', '#1e293b', '#64748b', '#e2e8f0'],
    ['#111827', '#1f2937', '#6b7280', '#e5e7eb'],
    ['#0b1324', '#1b2a4a', '#3a506b', '#cbd5f5'],
    ['#0b0f14', '#1f2937', '#8b5cf6', '#f59e0b'],
    ['#0f0f1a', '#2a1a3f', '#a855f7', '#f97316'],
  ];
  return palettes[seed % palettes.length];
}

function makeSvg({ title, prompt, mode }) {
  const seed = hashString(`${title}-${prompt}-${mode}`);
  const [bg1, bg2, accent, glow] = pickPalette(seed);
  const orbX = 20 + (seed % 60);
  const orbY = 20 + ((seed >> 3) % 60);
  const wave = (seed % 18) + 10;
  const label = mode === 'before' ? 'Before' : 'After';
  const texture = mode === 'before' ? '0.18' : '0.45';
  const titleText = (title || 'Untitled').slice(0, 28);
  const promptText = (prompt || 'Prompt preview').slice(0, 60);

  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="560" height="360" viewBox="0 0 560 360">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <radialGradient id="orb" cx="${orbX}%" cy="${orbY}%" r="45%">
        <stop offset="0%" stop-color="${glow}" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
        <feComponentTransfer>
          <feFuncA type="table" tableValues="0 ${texture}"/>
        </feComponentTransfer>
      </filter>
    </defs>
    <rect width="560" height="360" fill="url(#bg)"/>
    <rect width="560" height="360" fill="url(#orb)"/>
    <path d="M0 ${260 - wave} C120 ${240 + wave} 220 ${300 - wave} 360 ${280 + wave} C470 ${320 - wave} 520 ${300 + wave} 560 ${320 - wave} L560 360 L0 360 Z" fill="${accent}" opacity="0.18"/>
    <rect width="560" height="360" filter="url(#grain)" opacity="0.45"/>
    <g fill="#f8fafc" font-family="Sora, 'Space Grotesk', 'IBM Plex Sans', sans-serif">
      <text x="32" y="52" font-size="18" font-weight="600" opacity="0.85">${label}</text>
      <text x="32" y="86" font-size="22" font-weight="700">${titleText}</text>
      <text x="32" y="116" font-size="12" opacity="0.7">${promptText}</text>
    </g>
    <rect x="32" y="296" width="180" height="34" rx="8" fill="rgba(255,255,255,0.12)"/>
    <text x="48" y="318" fill="#f8fafc" font-size="12" font-family="Sora, 'Space Grotesk', 'IBM Plex Sans', sans-serif">PromptVault Preview</text>
  </svg>
  `.trim();
}

function svgToDataUrl(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function picsumUrl(seed, width = 720, height = 480) {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

export function getPromptImagePair({ title, promptText, exampleImageUrl }) {
  const seedBase = hashString(`${title}-${promptText}`);
  const beforeSeed = `${seedBase}-before`;
  const afterSeed = `${seedBase}-after`;

  const beforeUrl = picsumUrl(beforeSeed);
  const afterUrl = exampleImageUrl || picsumUrl(afterSeed);

  const beforeSvg = makeSvg({ title, prompt: promptText, mode: 'before' });
  const afterSvg = makeSvg({ title, prompt: promptText, mode: 'after' });

  return {
    beforeUrl,
    afterUrl,
    beforeFallback: svgToDataUrl(beforeSvg),
    afterFallback: svgToDataUrl(afterSvg),
  };
}

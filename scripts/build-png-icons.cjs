const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// High-quality PNG generator with 2x2 supersampling anti-aliasing for crisp HD icons
function createPNG(width, height, pixelFn) {
  const rowSize = width * 4 + 1;
  const rawData = Buffer.alloc(height * rowSize);
  const samples = [
    [0.25, 0.25],
    [0.75, 0.25],
    [0.25, 0.75],
    [0.75, 0.75],
  ];

  for (let y = 0; y < height; y++) {
    const rowOffset = y * rowSize;
    rawData[rowOffset] = 0;

    for (let x = 0; x < width; x++) {
      let sumR = 0;
      let sumG = 0;
      let sumB = 0;
      let sumA = 0;

      for (let s = 0; s < samples.length; s++) {
        const [ox, oy] = samples[s];
        const [sr, sg, sb, sa] = pixelFn(x + ox, y + oy, width, height);
        const alphaWeight = sa / 255;
        sumR += sr * alphaWeight;
        sumG += sg * alphaWeight;
        sumB += sb * alphaWeight;
        sumA += sa;
      }

      const avgA = Math.round(sumA / 4);
      const pxOffset = rowOffset + 1 + x * 4;
      if (avgA > 0) {
        const totalWeight = sumA / 255;
        rawData[pxOffset] = Math.min(255, Math.round(sumR / totalWeight));
        rawData[pxOffset + 1] = Math.min(255, Math.round(sumG / totalWeight));
        rawData[pxOffset + 2] = Math.min(255, Math.round(sumB / totalWeight));
        rawData[pxOffset + 3] = avgA;
      } else {
        rawData[pxOffset] = 0;
        rawData[pxOffset + 1] = 0;
        rawData[pxOffset + 2] = 0;
        rawData[pxOffset + 3] = 0;
      }
    }
  }

  const compressed = zlib.deflateSync(rawData);

  const crcTable = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    crcTable[n] = c >>> 0;
  }

  function crc32(buf) {
    let crc = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
      crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function makeChunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeAndData = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(typeAndData), 0);
    return Buffer.concat([len, typeAndData, crc]);
  }

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

function insideTriangle(px, py, ax, ay, bx, by, cx, cy) {
  const v0x = cx - ax;
  const v0y = cy - ay;
  const v1x = bx - ax;
  const v1y = by - ay;
  const v2x = px - ax;
  const v2y = py - ay;

  const dot00 = v0x * v0x + v0y * v0y;
  const dot01 = v0x * v1x + v0y * v1y;
  const dot02 = v0x * v2x + v0y * v2y;
  const dot11 = v1x * v1x + v1y * v1y;
  const dot12 = v1x * v2x + v1y * v2y;

  const invDenom = 1 / (dot00 * dot11 - dot01 * dot01);
  const u = (dot11 * dot02 - dot01 * dot12) * invDenom;
  const v = (dot00 * dot12 - dot01 * dot02) * invDenom;
  return u >= 0 && v >= 0 && u + v <= 1;
}

// Rich Red Christmas Edition Badge with Hanging Ornaments, Snowflakes, Tree, Gifts & Holly
function christmasRedBadgePixel(x, y, w, h, isMaskable = false) {
  const nx = x / w;
  const ny = y / h;
  const dx = nx - 0.5;
  const dy = ny - 0.5;

  // Squircle mask for non-maskable icons
  if (!isMaskable) {
    const rad = 0.22;
    const qx = Math.max(0, Math.abs(dx) - (0.5 - rad));
    const qy = Math.max(0, Math.abs(dy) - (0.5 - rad));
    if (Math.sqrt(qx * qx + qy * qy) > rad) {
      return [0, 0, 0, 0];
    }
  }

  // Rich velvety Christmas RED background gradient (#dc2626 -> #991b1b -> #5c0f0f)
  const diag = Math.min(1, Math.max(0, nx * 0.45 + ny * 0.55));
  let r = Math.round(220 + (92 - 220) * diag);
  let g = Math.round(38 + (15 - 38) * diag);
  let b = Math.round(38 + (15 - 38) * diag);
  const a = 255;

  // Soft candy-cane sheen stripes near top corners
  if ((ny < 0.26) && ((nx + ny) * 14 % 2 < 0.55)) {
    r = Math.min(255, r + 24);
    g = Math.min(255, g + 22);
    b = Math.min(255, b + 22);
  }

  // Outer gold & inner evergreen pine trim border
  const edgeDist = Math.max(Math.abs(dx), Math.abs(dy));
  if (!isMaskable && edgeDist > 0.45) {
    return [245, 158, 11, 255]; // Gold outer frame
  }
  if (!isMaskable && edgeDist > 0.435) {
    return [21, 128, 61, 255]; // Evergreen pine inner ring
  }

  // Hanging bauble threads & baubles (left gold, right evergreen)
  if (Math.abs(nx - 0.155) < 0.004 && ny > 0.05 && ny < 0.25) {
    return [254, 240, 138, 255];
  }
  const leftBauble = Math.hypot(nx - 0.155, ny - 0.29);
  if (leftBauble < 0.04) {
    return leftBauble > 0.034 ? [254, 249, 195, 255] : [245, 158, 11, 255];
  }
  if (Math.abs(nx - 0.845) < 0.004 && ny > 0.05 && ny < 0.22) {
    return [254, 240, 138, 255];
  }
  const rightBauble = Math.hypot(nx - 0.845, ny - 0.265);
  if (rightBauble < 0.042) {
    return rightBauble > 0.036 ? [254, 240, 138, 255] : [21, 128, 61, 255];
  }

  // Central deep ruby velvet medallion
  const mdx = nx - 0.5;
  const mdy = ny - 0.445;
  const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

  if (mdist < 0.308 && mdist > 0.292) {
    return [245, 158, 11, 255]; // Gold medallion ring
  }

  if (mdist < 0.292) {
    r = 92;
    g = 15;
    b = 15;

    // Dashed golden inner ring
    if (Math.abs(mdist - 0.268) < 0.007) {
      const angle = Math.atan2(mdy, mdx);
      if (Math.sin(angle * 14) > 0) {
        return [254, 240, 138, 255];
      }
    }

    // Snowflakes inside medallion
    const snowPoints = [
      [0.32, 0.29, 0.011],
      [0.68, 0.31, 0.012],
      [0.27, 0.46, 0.01],
      [0.73, 0.47, 0.01],
      [0.34, 0.58, 0.008],
      [0.66, 0.56, 0.009],
    ];
    for (const [sx, sy, sr] of snowPoints) {
      if (Math.hypot(nx - sx, ny - sy) < sr) {
        return [255, 255, 255, 255];
      }
    }

    // Golden tree-topper star
    const starD = Math.hypot(nx - 0.5, ny - 0.215);
    if (starD < 0.048) {
      const angle = Math.atan2(ny - 0.215, nx - 0.5);
      const starRad = 0.024 + 0.024 * Math.max(0, Math.cos(angle * 5 - Math.PI / 2));
      if (starD < starRad) {
        return [254, 240, 138, 255];
      }
    }

    // Three-tier decorated evergreen Christmas tree
    const inTop = insideTriangle(nx, ny, 0.5, 0.23, 0.39, 0.38, 0.61, 0.38);
    const inMid = insideTriangle(nx, ny, 0.5, 0.29, 0.33, 0.49, 0.67, 0.49);
    const inBot = insideTriangle(nx, ny, 0.5, 0.37, 0.28, 0.60, 0.72, 0.60);

    if (inTop || inMid || inBot) {
      r = nx < 0.5 ? 28 : 16;
      g = nx < 0.5 ? 156 : 114;
      b = nx < 0.5 ? 72 : 52;

      const ornaments = [
        [0.47, 0.33, 0.015, [239, 68, 68, 255]],
        [0.54, 0.36, 0.014, [254, 240, 138, 255]],
        [0.43, 0.44, 0.017, [245, 158, 11, 255]],
        [0.51, 0.43, 0.018, [239, 68, 68, 255]],
        [0.58, 0.45, 0.016, [255, 255, 255, 255]],
        [0.38, 0.54, 0.019, [239, 68, 68, 255]],
        [0.46, 0.56, 0.017, [254, 240, 138, 255]],
        [0.54, 0.53, 0.019, [220, 38, 38, 255]],
        [0.62, 0.55, 0.017, [245, 158, 11, 255]],
      ];
      for (const [ox, oy, or, col] of ornaments) {
        if (Math.hypot(nx - ox, ny - oy) < or) {
          return col;
        }
      }
    }

    // Tree trunk
    if (nx >= 0.46 && nx <= 0.54 && ny >= 0.60 && ny <= 0.67) {
      return [120, 53, 15, 255];
    }

    // Gift boxes (emerald & gold)
    if (nx >= 0.355 && nx <= 0.42 && ny >= 0.61 && ny <= 0.67) {
      return Math.abs(nx - 0.388) < 0.006 || Math.abs(ny - 0.64) < 0.006
        ? [254, 240, 138, 255]
        : [21, 128, 61, 255];
    }
    if (nx >= 0.58 && nx <= 0.645 && ny >= 0.615 && ny <= 0.67) {
      return Math.abs(nx - 0.612) < 0.006 || Math.abs(ny - 0.642) < 0.006
        ? [220, 38, 38, 255]
        : [245, 158, 11, 255];
    }
  }

  // Evergreen pine & gold ribbon banner (pops boldly on red!)
  if (Math.abs(ny - 0.745) < 0.055 && Math.abs(nx - 0.5) < 0.32) {
    if (Math.abs(ny - 0.745) > 0.047) {
      return [245, 158, 11, 255];
    }
    return [21, 128, 61, 255];
  }

  // Outer falling snowflakes
  const outerSnow = [
    [0.14, 0.56, 0.014],
    [0.86, 0.57, 0.014],
    [0.18, 0.44, 0.01],
    [0.82, 0.45, 0.01],
  ];
  for (const [sx, sy, sr] of outerSnow) {
    if (Math.hypot(nx - sx, ny - sy) < sr) {
      return [255, 255, 255, 245];
    }
  }

  // Holly leaves & gold-accent berries at bottom seal
  if (Math.hypot(nx - 0.49, ny - 0.90) < 0.014 || Math.hypot(nx - 0.51, ny - 0.90) < 0.014) {
    return [254, 240, 138, 255];
  }
  if (Math.hypot(nx - 0.5, ny - 0.912) < 0.014) {
    return [21, 128, 61, 255];
  }

  return [r, g, b, a];
}

const publicDir = path.join(__dirname, '..', 'public');

console.log('Generating decorated RED Christmas Edition icons for Dan anty004...');

fs.writeFileSync(
  path.join(publicDir, 'pwa-192x192.png'),
  createPNG(192, 192, (x, y, w, h) => christmasRedBadgePixel(x, y, w, h, false))
);
fs.writeFileSync(
  path.join(publicDir, 'pwa-512x512.png'),
  createPNG(512, 512, (x, y, w, h) => christmasRedBadgePixel(x, y, w, h, false))
);
fs.writeFileSync(
  path.join(publicDir, 'pwa-maskable-512x512.png'),
  createPNG(512, 512, (x, y, w, h) => christmasRedBadgePixel(x, y, w, h, true))
);
fs.writeFileSync(
  path.join(publicDir, 'apple-touch-icon.png'),
  createPNG(180, 180, (x, y, w, h) => christmasRedBadgePixel(x, y, w, h, true))
);
fs.writeFileSync(
  path.join(publicDir, 'icon-1080x1080.png'),
  createPNG(1080, 1080, (x, y, w, h) => christmasRedBadgePixel(x, y, w, h, false))
);

console.log('All RED decorated Christmas Edition icons (up to 1080x1080) generated successfully!');

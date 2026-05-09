(() => {
  // boden-viewer-exact.ts
  var colorMap = {
    1: "#64748B",
    2: "#475569",
    3: "#0F766E",
    4: "#4C1D95",
    5: "#86198F",
    6: "#1E293B",
    7: "#374151",
    8: "#9D174D",
    9: "#B45309",
    0: "#09090B"
  };
  var colorMap2 = {
    1: "#10B981",
    2: "#8B5CF6",
    3: "#F59E0B",
    4: "#3B82F6",
    5: "#EF4444",
    6: "#38BDF8",
    7: "#34D399",
    8: "#F43F5E",
    9: "#FFFFFF",
    0: "#FBBF24"
  };
  var CATALAN_SET = /* @__PURE__ */ new Set([1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012]);
  var BELL_SET = /* @__PURE__ */ new Set([1, 2, 5, 15, 52, 203, 877, 4140, 21147, 115975, 678570]);
  var LUCKY_SET = /* @__PURE__ */ new Set([
    1,
    3,
    7,
    9,
    13,
    15,
    21,
    25,
    31,
    33,
    37,
    43,
    49,
    51,
    63,
    67,
    69,
    73,
    75,
    79,
    87,
    93,
    99
  ]);
  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y !== 0) [x, y] = [y, x % y];
    return x;
  }
  function sumDigits(n) {
    return Math.abs(n).toString().split("").reduce((acc, d) => acc + Number.parseInt(d, 10), 0);
  }
  function isPrime(n) {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    if (n % 3 === 0) return n === 3;
    for (let i = 5; i * i <= n; i += 6) {
      if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
  }
  function isPerfectSquare(n) {
    if (n < 0) return false;
    const r = Math.floor(Math.sqrt(n));
    return r * r === n;
  }
  function isPerfectCube(n) {
    if (n < 0) return false;
    const r = Math.round(Math.cbrt(n));
    return r * r * r === n;
  }
  function isTriangular(n) {
    return isPerfectSquare(8 * n + 1);
  }
  function isFibonacci(n) {
    return isPerfectSquare(5 * n * n + 4) || isPerfectSquare(5 * n * n - 4);
  }
  function lucasNumbers(limit) {
    const s = /* @__PURE__ */ new Set();
    let a = 2;
    let b = 1;
    while (a <= limit) {
      s.add(a);
      [a, b] = [b, a + b];
    }
    return s;
  }
  function isHappyNumber(n) {
    let x = n;
    const seen = /* @__PURE__ */ new Set();
    while (x !== 1 && !seen.has(x)) {
      seen.add(x);
      x = x.toString().split("").reduce((acc, d) => acc + Number.parseInt(d, 10) ** 2, 0);
    }
    return x === 1;
  }
  function isNarcissistic(n) {
    const ds = n.toString().split("").map((d) => Number.parseInt(d, 10));
    const p = ds.length;
    return ds.reduce((acc, d) => acc + d ** p, 0) === n;
  }
  function isAutomorphic(n) {
    const s = n.toString();
    return (n * n).toString().endsWith(s);
  }
  function isKaprekar(n) {
    if (n === 1) return true;
    const sq = (n * n).toString();
    for (let i = 1; i < sq.length; i += 1) {
      const left = Number.parseInt(sq.slice(0, i), 10);
      const right = Number.parseInt(sq.slice(i), 10);
      if (right > 0 && left + right === n) return true;
    }
    return false;
  }
  function primeFactorization(n) {
    const factors = [];
    let x = n;
    let p = 2;
    while (p * p <= x) {
      while (x % p === 0) {
        factors.push(p);
        x = Math.floor(x / p);
      }
      p += p === 2 ? 1 : 2;
    }
    if (x > 1) factors.push(x);
    return factors;
  }
  function isSmithNumber(n) {
    if (n < 4 || isPrime(n)) return false;
    const digitSum = sumDigits(n);
    const factorDigitSum = primeFactorization(n).reduce((acc, p) => acc + sumDigits(p), 0);
    return digitSum === factorDigitSum;
  }
  function divisorSums(n) {
    if (n <= 1) return { proper: 0, count: 0 };
    let sum = 1;
    let count = 1;
    for (let i = 2; i * i <= n; i += 1) {
      if (n % i === 0) {
        const j = n / i;
        sum += i;
        count += 1;
        if (j !== i) {
          sum += j;
          count += 1;
        }
      }
    }
    return { proper: sum, count };
  }
  function isPowerful(n) {
    if (n < 1) return false;
    const f = primeFactorization(n);
    if (f.length === 0) return false;
    const cnt = /* @__PURE__ */ new Map();
    for (const p of f) cnt.set(p, (cnt.get(p) || 0) + 1);
    for (const v of cnt.values()) if (v < 2) return false;
    return true;
  }
  function isPerfectPower(n) {
    if (n < 4) return false;
    for (let b = 2; b <= Math.log2(n); b += 1) {
      const a = Math.round(n ** (1 / b));
      if (a > 1 && a ** b === n) return true;
    }
    return false;
  }
  function isSmooth(n, maxPrime) {
    if (n < 2) return false;
    let x = n;
    for (const p of [2, 3, 5, 7, 11, 13]) {
      if (p > maxPrime) continue;
      while (x % p === 0) x = Math.floor(x / p);
    }
    return x === 1;
  }
  function isRough(n, minPrime) {
    if (n < 2) return false;
    for (let p = 2; p < minPrime; p += 1) {
      if (isPrime(p) && n % p === 0) return false;
    }
    return true;
  }
  function inPell(n) {
    let a = 0;
    let b = 1;
    while (a <= n) {
      if (a === n) return true;
      [a, b] = [b, 2 * b + a];
    }
    return false;
  }
  function isMersenne(n) {
    if (!isPrime(n)) return false;
    const k = n + 1;
    return (k & k - 1) === 0 && isPrime(Math.log2(k));
  }
  function isFermatNumber(n) {
    const known = /* @__PURE__ */ new Set([3, 5, 17, 257, 65537]);
    return known.has(n);
  }
  function isCullen(n) {
    for (let m = 1; m <= 32; m += 1) if (m * 2 ** m + 1 === n) return true;
    return false;
  }
  function isWoodall(n) {
    for (let m = 1; m <= 32; m += 1) if (m * 2 ** m - 1 === n) return true;
    return false;
  }
  function isQuadraticResidueModPrime(n, p) {
    const r = (n % p + p) % p;
    for (let x = 0; x < p; x += 1) if (x * x % p === r) return true;
    return false;
  }
  function hashString(input) {
    let h = 2166136261;
    for (let i = 0; i < input.length; i += 1) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function pickIndex(seed, slot, count) {
    if (count <= 0) return 0;
    return hashString(`${seed}:${slot}`) % count;
  }
  function ensureHeadContrast(color) {
    const tooDark = /* @__PURE__ */ new Set(["#09090B", "#1E293B", "#374151", "#0F172A", "#020617"]);
    return tooDark.has(color.toUpperCase()) ? "#64748B" : color;
  }
  function buildDnaTraitNames() {
    const required = [
      "Prime",
      "Fractal",
      "Elliptic Curve",
      "Imaginary",
      "Golden Ratio",
      "Quaternion",
      "Octonion",
      "Binary",
      "Hexadecimal",
      "Laser Eyes",
      "Antenna",
      "Warlord Jaw",
      "Titan Shoulder",
      "Neural Halo"
    ];
    const prefixes = [
      "Astral",
      "Void",
      "Quantum",
      "Nova",
      "Aether",
      "Rune",
      "Cipher",
      "Oracle",
      "Titan",
      "Obsidian",
      "Solar",
      "Lunar",
      "Plasma",
      "Mythic",
      "Echo",
      "Nebula",
      "Arc",
      "Phantom",
      "Ion",
      "Zenith",
      "Apex",
      "Delta",
      "Sigma",
      "Gamma",
      "Hyper",
      "Chrono",
      "Spectral",
      "Helix",
      "Vertex",
      "Pulse"
    ];
    const suffixes = [
      "Antenna",
      "Visor",
      "Circuit",
      "Core",
      "Armor",
      "Halo",
      "Glyph",
      "Crown",
      "Jaw",
      "Sigil",
      "Beacon",
      "Pulse",
      "Node",
      "Field",
      "Matrix",
      "Drive",
      "Engine",
      "Shield",
      "Spine",
      "Blade",
      "Orb",
      "Emitter",
      "Lens",
      "Array",
      "Catalyst",
      "Forge",
      "Ring",
      "Frame",
      "Protocol",
      "Relic"
    ];
    const out = [...required];
    const infixes = ["Alpha", "Beta", "Prime", "Ultra", "Omega", "X", "Zeta", "Vanta", "Core", "Flux"];
    for (const p of prefixes) for (const s of suffixes) {
      const base = `${p} ${s}`;
      if (!out.includes(base)) out.push(base);
      for (const inf of infixes) {
        const rich = `${p} ${inf} ${s}`;
        if (!out.includes(rich)) out.push(rich);
        if (out.length >= 1e3) break;
      }
      if (out.length >= 1e3) break;
    }
    return out.slice(0, 1e3);
  }
  function deriveCryptoFamilies(n) {
    const absN = Math.abs(n);
    const sum = sumDigits(absN);
    const digitRoot = (sum - 1 + 9) % 9 + 1;
    const baseSeed = `${absN}|${sum}|${digitRoot}|${absN.toString(16)}|${absN.toString(2).slice(-16)}`;
    const names = buildDnaTraitNames();
    const tones = ["neutral", "info", "warning", "success"];
    const primeLadder = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
    return names.map((name, idx) => {
      const mod = 5 + idx % 23;
      const a = hashString(`${baseSeed}:A:${idx}`) % mod;
      const b = (hashString(`${baseSeed}:B:${idx}`) + absN % (primeLadder[idx % primeLadder.length] * 7 + 1)) % mod;
      const c = (sum % (idx % 9 + 2) + digitRoot * (idx % 5 + 1)) % mod;
      const target = (idx * 7 + digitRoot + sum % mod) % mod;
      const active = (a + b + c) % mod === target;
      return { name, tone: tones[idx % tones.length], active };
    }).filter((r) => r.active).map((r) => ({ name: r.name, tone: r.tone }));
  }
  function collectTraits(n) {
    const traits = [];
    const absN = Math.abs(n);
    const s = absN.toString();
    traits.push({ name: "Whole", tone: "info" });
    traits.push({ name: "Integer", tone: "info" });
    traits.push({ name: "Rational", tone: "info" });
    traits.push({ name: "Real", tone: "info" });
    traits.push({ name: "Computable", tone: "info" });
    if (isPrime(absN)) traits.push({ name: "Prime", tone: "success" });
    if (absN > 1 && !isPrime(absN)) traits.push({ name: "Composite", tone: "warning" });
    if (isPrime(absN) && (isPrime(absN - 2) || isPrime(absN + 2))) traits.push({ name: "Twin Prime", tone: "success" });
    if (isMersenne(absN)) traits.push({ name: "Mersenne Prime", tone: "success" });
    if (isPrime(absN) && isPrime((absN - 1) / 2)) traits.push({ name: "Safe Prime", tone: "success" });
    if (isPrime(absN) && isPrime(2 * absN + 1)) traits.push({ name: "Sophie Germain", tone: "success" });
    if (isFibonacci(absN)) traits.push({ name: "Fibonacci", tone: "info" });
    if (lucasNumbers(1e9).has(absN)) traits.push({ name: "Lucas", tone: "info" });
    if (isTriangular(absN)) traits.push({ name: "Triangular", tone: "info" });
    if (isPerfectSquare(absN)) traits.push({ name: "Square", tone: "info" });
    if (isPerfectCube(absN)) traits.push({ name: "Cube", tone: "info" });
    if (CATALAN_SET.has(absN)) traits.push({ name: "Catalan", tone: "info" });
    if (BELL_SET.has(absN)) traits.push({ name: "Bell", tone: "info" });
    if (inPell(absN)) traits.push({ name: "Pell", tone: "info" });
    if (s === s.split("").reverse().join("")) traits.push({ name: "Palindromic", tone: "warning" });
    if (absN > 0 && absN % sumDigits(absN) === 0) traits.push({ name: "Harshad", tone: "warning" });
    if (isHappyNumber(absN)) traits.push({ name: "Happy", tone: "success" });
    if (isNarcissistic(absN)) traits.push({ name: "Narcissistic", tone: "warning" });
    if (isAutomorphic(absN)) traits.push({ name: "Automorphic", tone: "warning" });
    if (isKaprekar(absN)) traits.push({ name: "Kaprekar", tone: "warning" });
    if (isSmithNumber(absN)) traits.push({ name: "Smith", tone: "warning" });
    if (LUCKY_SET.has(absN)) traits.push({ name: "Lucky", tone: "success" });
    const div = divisorSums(absN);
    if (absN > 1 && div.proper === absN) traits.push({ name: "Perfect", tone: "success" });
    if (absN > 1 && div.proper > absN) traits.push({ name: "Abundant", tone: "warning" });
    if (absN > 1 && div.proper < absN) traits.push({ name: "Deficient", tone: "info" });
    if (isPerfectPower(absN)) traits.push({ name: "Perfect Power", tone: "info" });
    if (isPowerful(absN)) traits.push({ name: "Powerful", tone: "info" });
    if (isSmooth(absN, 7)) traits.push({ name: "Smooth-7", tone: "info" });
    if (isRough(absN, 11)) traits.push({ name: "Rough-11", tone: "warning" });
    if (Number.isInteger(Math.sqrt(absN + 0.25) - 0.5)) traits.push({ name: "Pronic", tone: "info" });
    if (isFermatNumber(absN)) traits.push({ name: "Fermat", tone: "success" });
    if (isCullen(absN)) traits.push({ name: "Cullen", tone: "warning" });
    if (isWoodall(absN)) traits.push({ name: "Woodall", tone: "warning" });
    if (isQuadraticResidueModPrime(absN, 97)) traits.push({ name: "Quadratic Residue (mod 97)", tone: "info" });
    if (gcd(absN, sumDigits(absN) || 1) === 1) traits.push({ name: "Digit-Coprime", tone: "info" });
    traits.push({ name: `Hex ${absN.toString(16).toUpperCase()}`, tone: "neutral" });
    traits.push({ name: `Bin ${absN.toString(2).slice(-16)}`, tone: "neutral" });
    return traits;
  }
  function generateHtmlBasedOnBlockNumber(bn, scale = 1) {
    const str = (bn || "0").toString();
    const digits = str.padStart(7, "0").split("").map(Number).reverse();
    const alienSkinColor = ensureHeadContrast(colorMap[digits[0]] || "#475569");
    const energyColor = colorMap2[digits[1]] || "#10B981";
    const suitColor = colorMap[digits[3]] || "#0F172A";
    const num = Number.parseInt(bn || "0", 10) || 0;
    const traits = collectTraits(num);
    const familyTraits = deriveCryptoFamilies(num);
    const dnaSeed = `${num}|${[...traits, ...familyTraits].map((t) => t.name).sort().join("|")}`;
    const rarityBaseExclusions = /* @__PURE__ */ new Set(["Whole", "Integer", "Rational", "Real", "Computable"]);
    const rarityCollectPool = /* @__PURE__ */ new Set([
      "Prime",
      "Twin Prime",
      "Mersenne Prime",
      "Safe Prime",
      "Sophie Germain",
      "Fibonacci",
      "Lucas",
      "Triangular",
      "Square",
      "Cube",
      "Catalan",
      "Bell",
      "Pell",
      "Palindromic",
      "Harshad",
      "Happy",
      "Narcissistic",
      "Automorphic",
      "Kaprekar",
      "Smith",
      "Lucky",
      "Perfect",
      "Abundant",
      "Perfect Power",
      "Powerful",
      "Smooth-7",
      "Rough-11",
      "Pronic",
      "Fermat",
      "Cullen",
      "Woodall",
      "Quadratic Residue (mod 97)",
      "Digit-Coprime"
    ]);
    const rarityFamilyPool = /* @__PURE__ */ new Set([
      "Prime",
      "Fractal",
      "Elliptic Curve",
      "Imaginary",
      "Golden Ratio",
      "Quaternion",
      "Octonion",
      "Binary",
      "Hexadecimal",
      "Laser Eyes",
      "Antenna",
      "Warlord Jaw",
      "Titan Shoulder",
      "Neural Halo"
    ]);
    const rarityTraits = [
      ...traits.filter((t) => !rarityBaseExclusions.has(t.name)).filter((t) => !t.name.startsWith("Hex ")).filter((t) => !t.name.startsWith("Bin ")).filter((t) => rarityCollectPool.has(t.name)),
      ...familyTraits.filter((t) => rarityFamilyPool.has(t.name))
    ].filter((t, idx, arr) => arr.findIndex((x) => x.name === t.name) === idx);
    const rarityCount = rarityTraits.length;
    const rarityTier = rarityCount > 15 ? "epic" : rarityCount >= 11 ? "legendary" : rarityCount >= 8 ? "rare" : rarityCount >= 5 ? "uncommon" : "common";
    const entropy = sumDigits(num) + num % 97;
    const headVariants = [
      "M 212.5 280 C 120 270, 80 130, 140 70 C 180 30, 245 30, 285 70 C 345 130, 305 270, 212.5 280 Z",
      "M 212.5 282 C 132 270, 88 140, 146 78 C 183 40, 242 38, 280 78 C 336 140, 292 270, 212.5 282 Z",
      "M 212.5 286 C 146 276, 98 158, 145 88 C 178 50, 248 48, 279 88 C 326 158, 278 276, 212.5 286 Z"
    ];
    const headPath = headVariants[pickIndex(dnaSeed, "head", headVariants.length)];
    const defs = `<defs>
    <filter id="ds" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#000" flood-opacity="0.9"/></filter>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" result="blur" /><feComposite in="SourceGraphic" in2="blur" operator="over"/></filter>
    <filter id="heavyGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="15" result="blur" /><feComposite in="SourceGraphic" in2="blur" operator="over"/></filter>
    <filter id="innerShadow" x="-30%" y="-30%" width="160%" height="160%">
      <feOffset dx="0" dy="3"/>
      <feGaussianBlur stdDeviation="4" result="offsetBlur"/>
      <feComposite in="SourceGraphic" in2="offsetBlur" operator="arithmetic" k2="-1" k3="1" result="innerCut"/>
      <feFlood flood-color="#000000" flood-opacity="0.55"/>
      <feComposite in2="innerCut" operator="in"/>
      <feComposite in="SourceGraphic" operator="over"/>
    </filter>
    <radialGradient id="voidGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${energyColor}"/><stop offset="100%" stop-color="#000000"/></radialGradient>
    <radialGradient id="skinGrad" cx="40%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#94A3B8"/>
      <stop offset="40%" stop-color="${alienSkinColor}"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </radialGradient>
    <linearGradient id="suitGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#475569"/>
      <stop offset="45%" stop-color="${suitColor}"/>
      <stop offset="100%" stop-color="#0B1020"/>
    </linearGradient>
    <linearGradient id="suitSpec" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.32"/>
      <stop offset="30%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.24"/>
    </linearGradient>
    <radialGradient id="bodyAO" cx="50%" cy="62%" r="56%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="70%" stop-color="#000000" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.38"/>
    </radialGradient>
    <linearGradient id="headSpec" x1="20%" y1="20%" x2="80%" y2="85%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.3"/>
      <stop offset="35%" stop-color="#FFFFFF" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.22"/>
    </linearGradient>
    <linearGradient id="clothFoldShade" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.08"/>
      <stop offset="50%" stop-color="#000000" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.28"/>
    </linearGradient>
    <linearGradient id="jawMetal" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E2E8F0" stop-opacity="0.55"/>
      <stop offset="45%" stop-color="#334155" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="traitSteel" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#0B1220" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="rimLight" cx="35%" cy="20%" r="70%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <pattern id="noiseTex" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="4" r="0.8" fill="#FFFFFF" opacity="0.08"/>
      <circle cx="11" cy="6" r="0.6" fill="#FFFFFF" opacity="0.06"/>
      <circle cx="16" cy="16" r="0.9" fill="#FFFFFF" opacity="0.07"/>
      <circle cx="21" cy="8" r="0.7" fill="#FFFFFF" opacity="0.05"/>
      <circle cx="8" cy="18" r="0.7" fill="#FFFFFF" opacity="0.05"/>
    </pattern>
    <pattern id="armorHatch" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
      <path d="M0 10 L10 0 M-2 6 L4 0 M6 10 L10 6" stroke="#E2E8F0" stroke-width="0.8" opacity="0.12"/>
    </pattern>
    <pattern id="armorGrain" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="0.7" fill="#FFFFFF" opacity="0.09"/>
      <circle cx="9" cy="4" r="0.6" fill="#FFFFFF" opacity="0.08"/>
      <circle cx="6" cy="10" r="0.7" fill="#FFFFFF" opacity="0.08"/>
      <circle cx="12" cy="12" r="0.6" fill="#FFFFFF" opacity="0.07"/>
    </pattern>
    <pattern id="circuit" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 10 10 L 20 10 L 20 20 M 30 30 L 30 20 L 40 20 M 15 35 L 25 35 L 25 25" fill="none" stroke="${energyColor}" stroke-width="1.5" opacity="0.2"/>
      <circle cx="10" cy="10" r="2" fill="${energyColor}" opacity="0.3"/><circle cx="30" cy="30" r="2" fill="${energyColor}" opacity="0.3"/><circle cx="15" cy="35" r="2" fill="${energyColor}" opacity="0.3"/>
    </pattern>
    <pattern id="scanLines" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
      <rect x="0" y="0" width="8" height="1" fill="#FFFFFF" opacity="0.06"/>
    </pattern>
    <clipPath id="torsoClip">
      <path d="M 128 236 L 297 236 L 318 414 L 212.5 448 L 107 414 Z"/>
    </clipPath>
  </defs>`;
    const floatingData = ``;
    const cryptoWords = [
      "BITCOIN",
      "ETHEREUM",
      "BLOCK",
      "HASH",
      "WALLET",
      "LEDGER",
      "MINING",
      "STAKING",
      "VALIDATOR",
      "NODE",
      "SMART CONTRACT",
      "ROLLUP",
      "LAYER 2",
      "BRIDGE",
      "ORACLE",
      "LIQUIDITY",
      "MARKET MAKER",
      "MEMPOOL",
      "DAO",
      "TVL",
      "CONSENSUS",
      "FINALITY",
      "MERKLE",
      "KECCAK",
      "ECDSA",
      "SATOSHI",
      "HALVING",
      "GAS",
      "DEX",
      "DEFI"
    ];
    const cryptoWordCloud = Array.from({ length: 1 }).map((_, i) => {
      const word = cryptoWords[pickIndex(dnaSeed, `word:${i}`, cryptoWords.length)];
      const slots = [{ x: 212.5, y: 32, anchor: "middle" }];
      const slot = slots[i];
      const opacity = (0.14 + hashString(`${dnaSeed}:wo:${i}`) % 6 / 100).toFixed(2);
      return `<text x="${slot.x}" y="${slot.y}" text-anchor="${slot.anchor}" fill="${energyColor}" font-family="monospace" font-size="10" font-weight="700" letter-spacing="1.1" opacity="${opacity}">${word}</text>`;
    }).join("");
    const has = (name) => familyTraits.some((t) => t.name === name) || traits.some((t) => t.name === name);
    const dnaAura = [
      `<circle cx="212.5" cy="212.5" r="180" fill="none" stroke="${energyColor}" stroke-width="4" stroke-dasharray="2 10" opacity="0.5" filter="url(#glow)"/>`,
      `<circle cx="212.5" cy="212.5" r="175" fill="none" stroke="${energyColor}" stroke-width="2" stroke-dasharray="12 8" opacity="0.6"/><circle cx="212.5" cy="212.5" r="190" fill="none" stroke="${energyColor}" stroke-width="1.5" stroke-dasharray="1 8" opacity="0.45"/>`,
      `<path d="M 35 212.5 L 390 212.5 M 212.5 35 L 212.5 390" stroke="${energyColor}" stroke-width="1.5" opacity="0.4"/><circle cx="212.5" cy="212.5" r="168" fill="none" stroke="${energyColor}" stroke-width="2" opacity="0.5"/>`
    ];
    let aura = dnaAura[pickIndex(dnaSeed, "aura", dnaAura.length)];
    if (num % 53 === 0) {
      let candles = "";
      for (let i = 0; i < 12; i += 1) candles += `<rect x="210" y="30" width="5" height="40" fill="#10B981" transform="rotate(${i * 30} 212.5 212.5)" />`;
      aura = candles + `<circle cx="212.5" cy="212.5" r="160" fill="none" stroke="#10B981" stroke-width="2" stroke-dasharray="10 20" opacity="0.6"/>`;
    } else if (num % 31 === 0) {
      aura = `<text x="50" y="212" fill="${energyColor}" font-family="serif" font-size="28" filter="url(#glow)" opacity="0.6">\u2211</text><text x="350" y="150" fill="${energyColor}" font-family="serif" font-size="28" filter="url(#glow)" opacity="0.6">\u221E</text><text x="100" y="80" fill="${energyColor}" font-family="serif" font-size="28" filter="url(#glow)" opacity="0.6">\u0394</text><text x="280" y="350" fill="${energyColor}" font-family="serif" font-size="28" filter="url(#glow)" opacity="0.6">\u03A9</text>`;
    }
    if (has("Prime")) {
      aura += `<circle cx="212.5" cy="212.5" r="196" fill="none" stroke="${energyColor}" stroke-width="1.5" stroke-dasharray="3 7" opacity="0.55"/>`;
    }
    if (has("Fractal")) {
      aura += `<path d="M 45 212.5 L 80 212.5 M 345 212.5 L 380 212.5 M 212.5 45 L 212.5 80 M 212.5 345 L 212.5 380" stroke="${energyColor}" stroke-width="2" opacity="0.55"/>`;
    }
    const dnaBackground = [
      `<rect width="425" height="425" fill="#09090B"/><circle cx="50" cy="80" r="1.5" fill="#FFF" opacity="0.8"/><circle cx="120" cy="200" r="2" fill="#FFF" opacity="0.5"/><circle cx="350" cy="150" r="1" fill="#FFF" opacity="0.9"/><circle cx="380" cy="50" r="2.5" fill="#FFF" opacity="0.4"/><circle cx="280" cy="300" r="1.5" fill="#FFF" opacity="0.7"/>`,
      `<rect width="425" height="425" fill="#020617"/><path d="M 0 90 Q 110 35, 212 90 T 425 90 M 0 330 Q 110 385, 212 330 T 425 330" stroke="${energyColor}" stroke-width="1.5" opacity="0.3"/><circle cx="212.5" cy="212.5" r="160" fill="none" stroke="${energyColor}" opacity="0.15"/>`,
      `<rect width="425" height="425" fill="#030712"/><path d="M 20 20 L 405 20 L 405 405 L 20 405 Z M 70 70 L 355 70 L 355 355 L 70 355 Z" fill="none" stroke="${energyColor}" stroke-width="1.5" opacity="0.2"/>`
    ];
    let background = dnaBackground[pickIndex(dnaSeed, "background", dnaBackground.length)];
    if (str.includes("0000")) {
      background = `<rect width="425" height="425" fill="#000000"/><path d="M 0 350 L 50 350 L 50 300 L 80 300 L 80 370 L 120 370 L 120 250 L 150 250 L 150 330 L 180 330 L 180 200 L 210 200 L 210 380 L 425 380 L 425 425 L 0 425 Z" fill="#1E293B" opacity="0.8"/><path d="M 0 350 Q 100 300, 212 340 T 425 320 L 425 425 L 0 425 Z" fill="#334155"/>`;
    } else if (num % 10 === 0) {
      background = `<rect width="425" height="425" fill="#020617"/><path d="M 50 0 L 50 425 M 100 0 L 100 425 M 150 0 L 150 425 M 275 0 L 275 425 M 325 0 L 325 425 M 375 0 L 375 425" stroke="${energyColor}" stroke-width="2" stroke-dasharray="10 30" opacity="0.3" filter="url(#glow)"/><ellipse cx="212.5" cy="212.5" rx="150" ry="150" fill="url(#voidGrad)" opacity="0.3"/>`;
    }
    if (has("Binary")) {
      background += `<text x="18" y="100" fill="${energyColor}" font-family="monospace" font-size="9" opacity="0.25">0101010101</text><text x="300" y="330" fill="${energyColor}" font-family="monospace" font-size="9" opacity="0.25">1100110011</text>`;
    }
    if (has("Hexadecimal")) {
      background += `<text x="24" y="28" fill="${energyColor}" font-family="monospace" font-size="10" opacity="0.35">0x${num.toString(16).toUpperCase()}</text>`;
    }
    if (has("Elliptic Curve")) {
      background += `<path d="M 75 255 C 125 110, 305 110, 350 255" stroke="${energyColor}" stroke-width="1.5" fill="none" opacity="0.35"/><path d="M 75 255 C 125 365, 305 365, 350 255" stroke="${energyColor}" stroke-width="1.5" fill="none" opacity="0.35"/>`;
    }
    const dnaBody = [
      `<path d="M 128 236 L 297 236 L 318 414 L 212.5 448 L 107 414 Z" fill="url(#suitGrad)" filter="url(#ds)"/><path d="M 128 236 L 104 274 L 107 414 M 297 236 L 321 274 L 318 414" stroke="${energyColor}" stroke-width="3.2" opacity="0.82"/><path d="M 160 246 L 160 410 M 265 246 L 265 410 M 212.5 254 L 212.5 426" stroke="#000" stroke-width="9" opacity="0.5"/>`,
      `<path d="M 120 236 L 305 236 L 330 414 L 212.5 452 L 95 414 Z" fill="url(#suitGrad)" filter="url(#ds)"/><polygon points="212.5,252 248,305 212.5,362 177,305" fill="#020617" stroke="${energyColor}" stroke-width="3"/><rect x="132" y="258" width="34" height="148" fill="none" stroke="${energyColor}" stroke-width="2.8"/><rect x="259" y="258" width="34" height="148" fill="none" stroke="${energyColor}" stroke-width="2.8"/>`,
      `<path d="M 136 236 L 289 236 L 308 412 L 212.5 444 L 117 412 Z" fill="url(#suitGrad)" filter="url(#ds)"/><path d="M 148 256 L 277 256 L 260 318 L 165 318 Z" fill="#020617" stroke="${energyColor}" stroke-width="2.8"/><path d="M 165 330 L 260 330 L 246 402 L 179 402 Z" fill="#020617" stroke="${energyColor}" stroke-width="2.8"/>`
    ];
    const body = dnaBody[pickIndex(dnaSeed, "body", dnaBody.length)];
    const chestLogo = `<g transform="translate(212.5,312) scale(0.805) translate(-32,-32)"><path fill="#F7931A" d="M63.033 39.744c-4.274 17.143-21.637 27.576-38.782 23.301-17.138-4.274-27.571-21.638-23.295-38.78 4.272-17.145 21.635-27.579 38.775-23.305 17.144 4.274 27.576 21.64 23.302 38.784z"/><path fill="#FFFFFF" d="M46.103 27.444c.637-4.258-2.605-6.547-7.038-8.074l1.438-5.768-3.511-.875-1.4 5.616c-.923-.23-1.871-.447-2.813-.662l1.41-5.653-3.509-.875-1.439 5.766c-.764-.174-1.514-.346-2.242-.527l.004-.018-4.842-1.209-.934 3.75s2.605.597 2.55.634c1.422.355 1.679 1.296 1.636 2.042l-1.638 6.571c.098.025.225.061.365.117-.117-.029-.242-.061-.371-.092l-2.296 9.205c-.174.432-.615 1.08-1.609.834.035.051-2.552-.637-2.552-.637l-1.743 4.019 4.569 1.139c.85.213 1.683.436 2.503.646l-1.453 5.834 3.507.875 1.439-5.772c.958.26 1.888.5 2.798.726l-1.434 5.745 3.511.875 1.453-5.823c5.987 1.133 10.489.676 12.384-4.739 1.527-4.36-.076-6.875-3.226-8.515 2.294-.529 4.022-2.038 4.483-5.155zm-8.022 11.249c-1.085 4.36-8.426 2.003-10.806 1.412l1.928-7.729c2.38.594 10.012 1.77 8.878 6.317zm1.086-11.312c-.99 3.966-7.1 1.951-9.082 1.457l1.748-7.01c1.982.494 8.365 1.416 7.334 5.553z"/></g>`;
    const chestCrest = `<g clip-path="url(#torsoClip)"><ellipse cx="212.5" cy="306" rx="34" ry="26" fill="#000000" opacity="0.2"/><ellipse cx="212.5" cy="304" rx="29" ry="21" fill="none" stroke="#E2E8F0" stroke-width="1.4" opacity="0.18"/></g>`;
    const chest3DOverlay = `<g clip-path="url(#torsoClip)"><ellipse cx="212.5" cy="304" rx="26" ry="17" fill="#FFFFFF" opacity="0.08"/><ellipse cx="212.5" cy="312" rx="28" ry="19" fill="none" stroke="#000000" stroke-width="2.6" opacity="0.22"/></g>`;
    const numberGlyphs = traits.filter((t) => t.name.includes("Prime") || t.name.includes("Fibonacci") || t.name.includes("Square") || t.name.includes("Perfect")).slice(0, 1).map((t) => `<text x="212.5" y="52" text-anchor="middle" fill="${energyColor}" font-family="monospace" opacity="0.42" font-size="9">${t.name}</text>`).join("");
    const starCount = 8 + entropy % 10;
    let dynamicStars = "";
    const starPoints = [];
    for (let i = 0; i < starCount; i += 1) {
      const x = 20 + hashString(`${dnaSeed}:starx:${i}`) % 380;
      const y = 20 + hashString(`${dnaSeed}:stary:${i}`) % 380;
      const r = 0.6 + hashString(`${dnaSeed}:starr:${i}`) % 20 / 20;
      const o = 0.25 + hashString(`${dnaSeed}:staro:${i}`) % 60 / 100;
      dynamicStars += `<circle cx="${x}" cy="${y}" r="${r.toFixed(2)}" fill="#FFFFFF" opacity="${o.toFixed(2)}"/>`;
      starPoints.push({ x, y });
    }
    let constellation = "";
    for (let i = 0; i < Math.min(4, starPoints.length - 1); i += 1) {
      const a = starPoints[i];
      const b = starPoints[i + 1];
      constellation += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${energyColor}" stroke-width="0.8" opacity="0.18"/>`;
    }
    const parallaxRings = ``;
    const hasPrimeFamily = familyTraits.some((t) => t.name.includes("Prime"));
    const hasFractalFamily = familyTraits.some((t) => t.name === "Fractal");
    const hasEllipticFamily = familyTraits.some((t) => t.name === "Elliptic Curve");
    const hasImaginaryFamily = familyTraits.some((t) => t.name === "Imaginary");
    const hasGoldenFamily = familyTraits.some((t) => t.name === "Golden Ratio");
    const hasQuaternionFamily = familyTraits.some((t) => t.name === "Quaternion");
    const structuralLayer = `
    ${hasPrimeFamily ? `<path d="M 165 70 Q 155 35, 175 20 M 260 70 Q 270 35, 250 20" fill="none" stroke="${energyColor}" stroke-width="4" filter="url(#glow)"/>` : ""}
    ${hasFractalFamily ? `<path d="M 212.5 70 L 212.5 45 M 212.5 52 L 198 36 M 212.5 52 L 227 36 M 198 36 L 190 25 M 227 36 L 235 25" fill="none" stroke="${energyColor}" stroke-width="2" opacity="0.9" filter="url(#glow)"/>` : ""}
    ${hasEllipticFamily ? `<ellipse cx="212.5" cy="210" rx="120" ry="48" fill="none" stroke="${energyColor}" stroke-width="2" stroke-dasharray="5 7" opacity="0.65"/>` : ""}
    ${hasImaginaryFamily ? `<path d="M 95 220 Q 70 180, 95 140 M 330 220 Q 355 180, 330 140" fill="none" stroke="${energyColor}" stroke-width="5" opacity="0.6"/>` : ""}
    ${hasGoldenFamily ? `<path d="M 112.5 312.5 A 200 200 0 0 0 312.5 112.5" fill="none" stroke="${energyColor}" stroke-width="2" opacity="0.55"/>` : ""}
    ${hasQuaternionFamily ? `<rect x="180" y="255" width="10" height="150" fill="${energyColor}" opacity="0.15"/><rect x="205" y="255" width="10" height="150" fill="${energyColor}" opacity="0.15"/><rect x="230" y="255" width="10" height="150" fill="${energyColor}" opacity="0.15"/><rect x="255" y="255" width="10" height="150" fill="${energyColor}" opacity="0.15"/>` : ""}
  `;
    const asymmetricMutation = ``;
    const appendages = `
    ${has("Quaternion") ? `<rect x="105" y="210" width="18" height="140" rx="6" fill="#0B1220" stroke="${energyColor}" stroke-width="2"/><rect x="302" y="210" width="18" height="140" rx="6" fill="#0B1220" stroke="${energyColor}" stroke-width="2"/>` : `<path d="M 120 255 Q 80 320, 130 365" fill="none" stroke="${energyColor}" stroke-width="8" opacity="0.35"/><path d="M 305 255 Q 345 320, 295 365" fill="none" stroke="${energyColor}" stroke-width="8" opacity="0.35"/>`}
    ${has("Octonion") ? `<circle cx="114" cy="332" r="11" fill="${energyColor}" opacity="0.55"/><circle cx="311" cy="332" r="11" fill="${energyColor}" opacity="0.55"/>` : ""}
  `;
    const skinOverlay = has("Fractal") ? `<clipPath id="headClip"><path d="${headPath}"/></clipPath><path d="M 212.5 45 L 212.5 80 M 212.5 80 L 190 110 M 212.5 80 L 235 110 M 190 110 L 175 135 M 235 110 L 250 135" fill="none" stroke="${energyColor}" stroke-width="2" opacity="0.5" clip-path="url(#headClip)"/>` : num % 3 === 0 ? `<clipPath id="headClip"><path d="${headPath}"/></clipPath><rect x="80" y="30" width="265" height="250" fill="url(#circuit)" clip-path="url(#headClip)"/>` : "";
    const dnaEyes = [
      `<path d="M 136 158 Q 166 136, 196 158 Q 166 173, 136 158 Z" fill="url(#traitSteel)" stroke="${energyColor}" stroke-width="2.2"/><path d="M 229 158 Q 259 136, 289 158 Q 259 173, 229 158 Z" fill="url(#traitSteel)" stroke="${energyColor}" stroke-width="2.2"/><path d="M 147 152 Q 166 142, 185 152" fill="none" stroke="#FFFFFF" stroke-width="1" opacity="0.28"/><path d="M 240 152 Q 259 142, 278 152" fill="none" stroke="#FFFFFF" stroke-width="1" opacity="0.26"/><path d="M 162 149 L 170 149 L 170 165 L 162 165 Z" fill="${energyColor}" opacity="0.9"/><path d="M 255 149 L 263 149 L 263 165 L 255 165 Z" fill="${energyColor}" opacity="0.9"/>`,
      `<path d="M 142 156 L 166 136 L 190 156 L 166 174 Z" fill="url(#traitSteel)" stroke="${energyColor}" stroke-width="2.2"/><path d="M 235 156 L 259 136 L 283 156 L 259 174 Z" fill="url(#traitSteel)" stroke="${energyColor}" stroke-width="2.2"/><path d="M 150 148 L 166 139 L 182 148 M 243 148 L 259 139 L 275 148" fill="none" stroke="#FFFFFF" stroke-width="1" opacity="0.24"/><circle cx="166" cy="156" r="4.5" fill="${energyColor}" opacity="0.85"/><circle cx="259" cy="156" r="4.5" fill="${energyColor}" opacity="0.85"/>`,
      `<path d="M 140 158 Q 168 140, 194 158 Q 168 176, 140 158 Z" fill="url(#traitSteel)"/><path d="M 231 158 Q 257 140, 285 158 Q 257 176, 231 158 Z" fill="url(#traitSteel)"/><path d="M 154 158 L 168 146 L 182 158 L 168 170 Z" fill="${energyColor}" opacity="0.84"/><path d="M 245 158 L 259 146 L 273 158 L 259 170 Z" fill="${energyColor}" opacity="0.84"/><path d="M 147 154 Q 168 142, 189 154 M 238 154 Q 259 142, 280 154" fill="none" stroke="#FFFFFF" stroke-width="0.95" opacity="0.22"/>`,
      `<path d="M 130 160 Q 168 126, 206 160 Q 168 178, 130 160 Z" fill="url(#traitSteel)" stroke="${energyColor}" stroke-width="2.2"/><path d="M 219 160 Q 257 126, 295 160 Q 257 178, 219 160 Z" fill="url(#traitSteel)" stroke="${energyColor}" stroke-width="2.2"/><path d="M 140 152 Q 168 136, 196 152 M 229 152 Q 257 136, 285 152" fill="none" stroke="#FFFFFF" stroke-width="1" opacity="0.2"/><path d="M 168 145 L 168 170 M 257 145 L 257 170" stroke="${energyColor}" stroke-width="2.2" opacity="0.85"/>`
    ];
    const eyes = dnaEyes[pickIndex(dnaSeed, "eyes", dnaEyes.length)];
    const eyeBase = `<path d="M 130 154 C 148 120, 196 136, 209 170 C 179 191, 124 184, 130 154 Z" fill="#020617"/><path d="M 295 154 C 277 120, 229 136, 216 170 C 246 191, 301 184, 295 154 Z" fill="#020617"/>`;
    const hasRareLaser = str.includes("00000") || num % 97 === 0;
    const laserEyes = hasRareLaser ? `<path d="M 168 169 L 0 260 M 253 169 L 425 260" stroke="${energyColor}" stroke-width="18" filter="url(#heavyGlow)" opacity="0.92"/><path d="M 168 169 L 0 260 M 253 169 L 425 260" stroke="#FFFFFF" stroke-width="5" opacity="0.35"/>` : ``;
    const dnaJaw = [
      `<path d="M 182 220 Q 212.5 248, 243 220 L 237 243 Q 212.5 256, 188 243 Z" fill="url(#jawMetal)" stroke="${energyColor}" stroke-width="2.2"/><path d="M 190 227 Q 212.5 242, 235 227" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity="0.28"/><path d="M 188 243 Q 212.5 250, 237 243" fill="none" stroke="#020617" stroke-width="2.2" opacity="0.5"/>`,
      `<polygon points="186,222 239,222 232,250 193,250" fill="url(#jawMetal)" stroke="${energyColor}" stroke-width="2.2"/><path d="M 194 233 L 203 244 L 212.5 231 L 222 244 L 231 233" fill="none" stroke="${energyColor}" stroke-width="1.3" opacity="0.88"/><path d="M 191 227 L 234 227" stroke="#FFFFFF" stroke-width="1" opacity="0.24"/>`,
      `<rect x="186" y="223" width="53" height="16" rx="3" fill="url(#jawMetal)" stroke="${energyColor}" stroke-width="2.2"/><line x1="212.5" y1="223" x2="212.5" y2="239" stroke="${energyColor}" stroke-width="1.8"/><path d="M 191 239 L 234 239" stroke="#0F172A" stroke-width="2" opacity="0.58"/><path d="M 191 227 L 234 227" stroke="#FFFFFF" stroke-width="1" opacity="0.22"/>`,
      `<path d="M 190 225 Q 212.5 236, 235 225 L 231 243 Q 212.5 250, 194 243 Z" fill="url(#jawMetal)" stroke="${energyColor}" stroke-width="2.1"/><path d="M 196 228 Q 212.5 236, 229 228" fill="none" stroke="#FFFFFF" stroke-width="1.1" opacity="0.24"/><path d="M 194 243 Q 212.5 247, 231 243" fill="none" stroke="#020617" stroke-width="2" opacity="0.5"/>`
    ];
    const jaw = dnaJaw[pickIndex(dnaSeed, "jaw", dnaJaw.length)];
    const traitBadges = ``;
    const dnaHeadwear = [
      "",
      `<path d="M 124 110 L 155 64 L 174 110 Z M 301 110 L 270 64 L 251 110 Z" fill="url(#traitSteel)" stroke="${energyColor}" stroke-width="2.4"/><path d="M 174 110 L 251 110" stroke="${energyColor}" stroke-width="2.2"/><path d="M 162 106 L 212.5 84 L 263 106" fill="none" stroke="#E2E8F0" stroke-width="1.2" opacity="0.24"/>`,
      `<path d="M 132 100 L 294 100 L 274 86 L 152 86 Z" fill="url(#traitSteel)" stroke="${energyColor}" stroke-width="2.4"/><path d="M 212.5 86 L 212.5 64" stroke="${energyColor}" stroke-width="2.2"/><path d="M 145 95 L 280 95" stroke="#E2E8F0" stroke-width="1.1" opacity="0.22"/>`,
      ``
    ];
    const headwear = dnaHeadwear[pickIndex(dnaSeed, "headwear", dnaHeadwear.length)];
    const dnaAccessory = [
      "",
      `<g transform="translate(314, 98)"><polygon points="20,0 39,10 39,30 20,40 1,30 1,10" fill="url(#traitSteel)" stroke="${energyColor}" stroke-width="2"/><path d="M 7 12 L 20 5 L 33 12" stroke="#FFFFFF" stroke-width="1" opacity="0.24"/><circle cx="20" cy="20" r="5" fill="${energyColor}" opacity="0.88"/></g>`,
      `<g transform="translate(306, 94)"><circle cx="22" cy="22" r="20" fill="url(#traitSteel)" stroke="${energyColor}" stroke-width="2"/><path d="M 10 14 Q 22 6, 34 14" stroke="#FFFFFF" stroke-width="1" opacity="0.2"/><circle cx="22" cy="22" r="3" fill="${energyColor}"/><path d="M 7 28 C 15 12, 29 12, 37 28" stroke="${energyColor}" stroke-width="1.5" fill="none"/></g>`,
      `<g transform="translate(300, 96)"><rect x="0" y="0" width="46" height="26" rx="5" fill="url(#traitSteel)" stroke="${energyColor}" stroke-width="2"/><path d="M 4 5 L 42 5" stroke="#FFFFFF" stroke-width="1" opacity="0.22"/><text x="23" y="17" fill="${energyColor}" text-anchor="middle" font-family="monospace" font-size="8">#${hashString(dnaSeed).toString(16).slice(0, 4).toUpperCase()}</text></g>`
    ];
    const accessory = dnaAccessory[pickIndex(dnaSeed, "accessory", dnaAccessory.length)];
    const motionPulse = `<circle cx="212.5" cy="212.5" r="${166 + entropy % 12}" fill="none" stroke="${energyColor}" stroke-width="1.1" opacity="0.12"/>`;
    const vignette = `<rect x="0" y="0" width="425" height="425" fill="#000000" opacity="0.14"/><ellipse cx="212.5" cy="212.5" rx="170" ry="170" fill="#000000" opacity="0"/>`;
    const foregroundParticles = `
    <circle cx="${75 + entropy % 40}" cy="${330 + entropy % 25}" r="2.2" fill="${energyColor}" opacity="0.35"/>
    <circle cx="${330 - entropy % 44}" cy="${340 + entropy % 22}" r="1.8" fill="${energyColor}" opacity="0.3"/>
    <circle cx="${200 + entropy % 20}" cy="${380 - entropy % 18}" r="1.6" fill="${energyColor}" opacity="0.25"/>
  `;
    const tierColor = rarityTier === "epic" ? "#F43F5E" : rarityTier === "legendary" ? "#F59E0B" : rarityTier === "rare" ? "#3B82F6" : rarityTier === "uncommon" ? "#14B8A6" : "#475569";
    const glowBoost = rarityTier === "epic" ? 1 : rarityTier === "legendary" ? 0.8 : rarityTier === "rare" ? 0.65 : rarityTier === "uncommon" ? 0.5 : 0.35;
    const rarityFrame = ``;
    const rarityBadge = `<text x="34" y="44" fill="${tierColor}" font-family="monospace" font-size="12" opacity="0.5">${rarityTier.toUpperCase()}</text>`;
    const twinkleStars = dynamicStars;
    const dnaSigil = ``;
    const edgeRim = ``;
    const cornerTicks = ``;
    const orbiters = ``;
    const reflection = ``;
    const hologramSweep = ``;
    const glitchBars = ``;
    const hud = ``;
    const animatedAuraRing = ``;
    const atmosphereFog = `<ellipse cx="212.5" cy="338" rx="170" ry="74" fill="#000000" opacity="0.12"/>`;
    const shoulderPlates = `<path d="M 108 262 L 171 234 L 188 282 L 124 304 Z" fill="#020617" stroke="${energyColor}" stroke-width="3" opacity="0.9" filter="url(#innerShadow)"/><path d="M 317 262 L 254 234 L 237 282 L 301 304 Z" fill="#020617" stroke="${energyColor}" stroke-width="3" opacity="0.9" filter="url(#innerShadow)"/><path d="M 114 266 L 167 242 L 181 280 L 127 299 Z" fill="url(#armorHatch)" opacity="0.45"/><path d="M 311 266 L 258 242 L 244 280 L 298 299 Z" fill="url(#armorHatch)" opacity="0.45"/><path d="M 113 263 L 170 238" stroke="#FFFFFF" stroke-width="1.3" opacity="0.24"/><path d="M 312 263 L 255 238" stroke="#FFFFFF" stroke-width="1.3" opacity="0.2"/>`;
    const bodyDefinition = `
    <path d="M 128 236 L 297 236 L 318 414 L 212.5 448 L 107 414 Z" fill="url(#armorGrain)" opacity="0.32"/>
    <path d="M 128 236 L 297 236 L 318 414 L 212.5 448 L 107 414 Z" fill="url(#suitSpec)" opacity="0.42"/>
    <path d="M 128 236 L 297 236 L 318 414 L 212.5 448 L 107 414 Z" fill="url(#bodyAO)" opacity="0.62"/>
    <path d="M 132 244 L 292 244 L 308 410 L 212.5 440 L 117 410 Z" fill="url(#clothFoldShade)" opacity="0.42"/>
    <path d="M 141 248 L 284 248 L 300 406 L 212.5 434 L 125 406 Z" fill="none" stroke="#F8FAFC" stroke-width="1.8" opacity="0.28"/>
    <path d="M 152 264 L 273 264 M 146 292 L 279 292 M 150 322 L 275 322 M 154 354 L 271 354 M 160 386 L 265 386" stroke="#CBD5E1" stroke-width="1.2" opacity="0.24"/>
    <path d="M 170 246 L 170 412 M 255 246 L 255 412 M 212.5 252 L 212.5 426" stroke="#FFFFFF" stroke-width="1.1" opacity="0.22"/>
    <path d="M 130 234 L 297 234 L 318 414" stroke="#020617" stroke-width="4.2" opacity="0.44" fill="none" stroke-linejoin="round"/>
    <path d="M 126 236 L 108 414 L 212.5 448 L 318 414" stroke="#0F172A" stroke-width="3.4" opacity="0.34" fill="none" stroke-linecap="round"/>
    <path d="M 136 242 L 184 242 L 166 426 L 126 406 Z" fill="#FFFFFF" opacity="0.08"/>
    <path d="M 289 246 L 241 246 L 258 424 L 299 406 Z" fill="#000000" opacity="0.18"/>
  `;
    const warlordCape = `<path d="M 106 250 L 78 408 L 140 408 L 162 280 Z" fill="#0B1020" opacity="0.65"/><path d="M 319 250 L 347 408 L 285 408 L 263 280 Z" fill="#0B1020" opacity="0.65"/>`;
    const gauntlets = `<path d="M 94 322 L 124 312 L 132 336 L 100 348 Z" fill="#020617" stroke="${energyColor}" stroke-width="1.8"/><path d="M 331 322 L 301 312 L 293 336 L 325 348 Z" fill="#020617" stroke="${energyColor}" stroke-width="1.8"/><path d="M 105 318 L 113 300 M 320 318 L 312 300" stroke="${energyColor}" stroke-width="1.5" opacity="0.65"/>`;
    const warlordCrown = ``;
    const dominanceMark = `<path d="M 156 214 L 212.5 186 L 269 214 L 212.5 242 Z" fill="none" stroke="${energyColor}" stroke-width="1.8" opacity="0.55"/>`;
    const eyeSlashes = `<path d="M 144 138 L 186 133" stroke="${energyColor}" stroke-width="1.6" opacity="0.4"/><path d="M 239 133 L 281 138" stroke="${energyColor}" stroke-width="1.6" opacity="0.4"/>`;
    const jawGlow = `<ellipse cx="212.5" cy="241" rx="24" ry="7" fill="${energyColor}" opacity="0.04"/>`;
    const borderDash = ``;
    const orbitPathHints = ``;
    const topNotch = ``;
    const scarMarks = ``;
    const smokeWisps = ``;
    return `<svg width="425" height="425" viewBox="0 0 425 425" fill="none" xmlns="http://www.w3.org/2000/svg" style="transform: scale(${scale}); transform-origin: center center; shape-rendering: geometricPrecision; text-rendering: geometricPrecision;">
    ${defs}
    ${aura}
    ${background}
    ${twinkleStars}
    ${dnaSigil}
    ${constellation}
    ${parallaxRings}
    ${animatedAuraRing}
    ${orbitPathHints}
    ${motionPulse}
    ${orbiters}
    <g transform="translate(16,18) scale(0.92)">
      ${floatingData}
      ${numberGlyphs}
      ${structuralLayer}
      ${asymmetricMutation}
      <ellipse cx="212.5" cy="405" rx="152" ry="18" fill="#000" opacity="0.9" filter="url(#glow)"/>
      <ellipse cx="212.5" cy="408" rx="118" ry="12" fill="#000" opacity="0.45"/>
      <polygon points="80,180 90,240 60,260" fill="url(#suitGrad)" stroke="${energyColor}" stroke-width="2" filter="url(#ds)"/>
      <polygon points="345,180 335,240 365,260" fill="url(#suitGrad)" stroke="${energyColor}" stroke-width="2" filter="url(#ds)"/>
      ${appendages}
      ${warlordCape}
      ${gauntlets}
      ${body}
      ${bodyDefinition}
      <path d="M 160 250 Q 212.5 240, 265 250 L 290 410 Q 212.5 440, 135 410 Z" fill="none" stroke="#E2E8F0" stroke-width="2.8" opacity="0.58"/>
      <path d="M 166 258 Q 212.5 250, 259 258 L 274 400 Q 212.5 424, 151 400 Z" fill="none" stroke="#CBD5E1" stroke-width="1.2" opacity="0.35"/>
      ${shoulderPlates}
      <path d="${headPath}" fill="url(#rimLight)" opacity="0.3"/>
      <path d="${headPath}" fill="url(#headSpec)" opacity="0.5"/>
      ${chestCrest}
      ${chest3DOverlay}
      <g transform="translate(38.25,48) scale(0.82)" clip-path="url(#torsoClip)">
        ${chestLogo}
      </g>
      <path d="${headPath}" fill="url(#skinGrad)" filter="url(#ds)"/>
      <path d="${headPath}" fill="url(#noiseTex)" opacity="0.25"/>
      <path d="${headPath}" fill="none" stroke="#020617" stroke-width="4.2" opacity="0.82" stroke-linejoin="round"/>
      <path d="M 150 112 Q 212.5 90, 275 112" fill="none" stroke="#E2E8F0" stroke-width="1.1" opacity="0.18" stroke-linecap="round"/>
      ${skinOverlay}
      ${headwear}
      ${eyeSlashes}
      ${eyeBase}
      ${eyes}
      ${laserEyes}
      ${dominanceMark}
      ${scarMarks}
      ${jaw}
      ${jawGlow}
      ${traitBadges}
      ${accessory}
      ${foregroundParticles}
      ${reflection}
      ${hologramSweep}
      ${glitchBars}
      ${atmosphereFog}
      ${smokeWisps}
      ${hud}
    </g>
    <rect x="0" y="0" width="425" height="425" fill="url(#scanLines)" opacity="0.3"/>
    ${vignette}
    ${cryptoWordCloud}
    ${rarityFrame}
    ${rarityBadge}
    ${borderDash}
    ${topNotch}
    ${edgeRim}
    ${cornerTicks}
  </svg>`;
  }
  var BODEN_MATH_TRAIT_CATALOG = [
    { name: "Whole", rule: "Always: block is treated as a whole number." },
    { name: "Integer", rule: "Always." },
    { name: "Rational", rule: "Always." },
    { name: "Real", rule: "Always." },
    { name: "Computable", rule: "Always." },
    { name: "Prime", rule: "|n| is prime." },
    { name: "Composite", rule: "|n| > 1 and not prime." },
    { name: "Twin Prime", rule: "Prime and |n|\xB12 is prime." },
    { name: "Mersenne Prime", rule: "|n| is a Mersenne prime." },
    { name: "Safe Prime", rule: "Prime and (|n|\u22121)/2 is prime." },
    { name: "Sophie Germain", rule: "Prime and 2|n|+1 is prime." },
    { name: "Fibonacci", rule: "|n| appears in Fibonacci sequence." },
    { name: "Lucas", rule: "|n| appears in Lucas sequence (\u226410\u2079)." },
    { name: "Triangular", rule: "|n| is triangular." },
    { name: "Square", rule: "|n| is a perfect square." },
    { name: "Cube", rule: "|n| is a perfect cube." },
    { name: "Catalan", rule: "|n| is in the Catalan-number subset." },
    { name: "Bell", rule: "|n| is in the Bell-number subset." },
    { name: "Pell", rule: "|n| appears in Pell sequence." },
    { name: "Palindromic", rule: "Decimal digits read same forwards/backwards." },
    { name: "Harshad", rule: "|n| divisible by its digit sum." },
    { name: "Happy", rule: "Happy number iteration reaches 1." },
    { name: "Narcissistic", rule: "Sum of digits^length equals |n|." },
    { name: "Automorphic", rule: "n\xB2 ends with n in base 10." },
    { name: "Kaprekar", rule: "Kaprekar split property on n\xB2." },
    { name: "Smith", rule: "Composite; digit sum equals digit sum of prime factors." },
    { name: "Lucky", rule: "|n| is in the lucky-number sieve set." },
    { name: "Perfect", rule: "Proper divisors sum to |n|." },
    { name: "Abundant", rule: "Proper divisors sum exceeds |n|." },
    { name: "Deficient", rule: "Proper divisors sum below |n|." },
    { name: "Perfect Power", rule: "|n| = a\u1D4F for integers a>1, k>1." },
    { name: "Powerful", rule: "Every prime factor appears with exponent \u22652." },
    { name: "Smooth-7", rule: "Prime factors \u2286 {2,3,5,7}." },
    { name: "Rough-11", rule: "No prime factor below 11." },
    { name: "Pronic", rule: "|n| = k(k+1) for integer k." },
    { name: "Fermat", rule: "|n| is a known Fermat prime." },
    { name: "Cullen", rule: "|n| = m\xB72\u1D50+1 for some m." },
    { name: "Woodall", rule: "|n| = m\xB72\u1D50\u22121 for some m." },
    { name: "Quadratic Residue (mod 97)", rule: "|n| is a quadratic residue mod 97." },
    { name: "Digit-Coprime", rule: "gcd(|n|, digitSum(|n|)) = 1." },
    { name: "Hex encoding", rule: "Displayed as Hex \u2026 from |n| upper-case hex." },
    { name: "Bin suffix", rule: "Displayed as Bin \u2026 last 16 bits of |n|." }
  ];
  globalThis.BodenGenerate = generateHtmlBasedOnBlockNumber;
  globalThis.BodenCollectTraits = collectTraits;
  globalThis.BodenDeriveFamilies = deriveCryptoFamilies;
  globalThis.BodenMathTraitCatalog = BODEN_MATH_TRAIT_CATALOG;
  globalThis.BodenFamilyTraitNames = buildDnaTraitNames();
})();

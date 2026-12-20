/* ==========================================================================
   ROYAL RAJPUTANA PALACE WEDDING INVITATION
   1. Editable Wedding Configuration (WEDDING_CONFIG)
   2. Procedural Three.js 3D Carved Palace Doors, Courtyard & Gold Frame
   3. GSAP Scroll-Triggered 3D Scene Transitions & CSS 3D Depth Parallax
   4. Interactive Sections: Story, 5 Ceremonies (.ics), Countdown, Gallery, RSVP
   5. Built-in Web Audio Royal Raag Yaman Santoor & Tanpura Synthesizer
   ========================================================================== */

/**
 * EDITABLE WEDDING CONFIGURATION
 * Update names, dates, venues, story milestones, events, gallery photos,
 * or audio track here — the entire site and 3D intro update automatically.
 */
window.WEDDING_CONFIG = {
  // Couple & Royal Titles
  brideFirst: 'Ananya',
  groomFirst: 'Devraj',
  brideFullTitle: 'Rajkumari Ananya Rathore',
  groomFullTitle: 'Kunwar Devraj Sisodia',
  monogramInitials: 'A & D',

  // Auspicious Header & Dates
  invocation: '|| श्री गणेशाय नमः ||',
  royalHeaderLine: 'HOUSE OF MARWAR & HOUSE OF MEWAR',
  weddingDateRange: '18 – 20 February 2027',
  weddingCity: 'Udaipur, Rajasthan',
  muhuratTargetISO: '2027-02-20T20:15:00+05:30',
  muhuratLabel: 'Saturday, 20 February 2027 · 8:15 PM IST · City Palace Promenade, Udaipur',

  // Hero Section
  heroVenueLabel: 'City Palace & Lake Pichola, Udaipur',
  heroSubtitle:
    'Beneath lantern-lit sandstone arches and shimmering lake waters, two heritage houses unite in celebration, sacred vows, and timeless grace.',
  heroPortraitCaption: 'Udaipur · Shahi Vivah',
  heroPhoto: 'assets/couple-hero.jpg',

  // Traditional Family Invitation (Patrika)
  ancestralBlessings:
    'In loving memory & eternal blessings of Late Maharana Suryapratap Singh Sisodia & Rajmata Gayatri Devi',
  brideParents: 'Maharaj Vikramaditya Singh Rathore & Maharani Padmavati Devi',
  brideGrandparents:
    'of Umaid Heritage Enclave, Jodhpur — joyfully solicit your gracious presence on the auspicious wedding of their beloved daughter',
  groomParents: 'Thakur Mahendra Pratap Singh Sisodia & Thakurani Devika Kumari',
  groomGrandparents:
    'of Lakeview Haveli, Udaipur — warmly welcome your family and blessings on the sacred union of their cherished son',
  invitationMessage:
    '“Padharo Mhare Des — As sacred fire, folk melodies, and ancestral warmth illuminate the courtyards of Udaipur, your presence will be our greatest blessing and most treasured honour.”',
  invitationSignoff: 'Cordially awaiting your grace — The Rathore & Sisodia Families',

  // Couple Love Story Chapters
  storyChapters: [
    {
      era: 'WINTER 2023 · JAIPUR',
      title: 'When Two Heritage Houses Crossed Paths',
      text: 'At an architectural conservation evening inside Jaipur’s City Palace, Ananya was restoring archival miniature manuscripts while Devraj presented plans for heritage water stepwells. A brief exchange over saffron kahwa turned into three hours of laughter beneath painted arches.',
      image: 'assets/couple-gallery-2.jpg',
      caption: 'Walking beneath lantern-lit colonnades where our first long conversation began.'
    },
    {
      era: 'MONSOON 2024 · JODHPUR & UDAIPUR',
      title: 'Letters Across the Aravallis',
      text: 'Months of weekend drives across winding desert highways, handwritten letters pressed with jasmine petals, and shared playlists of classical sitar and indie acoustic ballads wove their distinct worlds into one shared rhythm.',
      image: 'assets/couple-gallery-3.jpg',
      caption: 'Quiet twilight evenings overlooking Lake Pichola as monsoon clouds drifted past.'
    },
    {
      era: 'AUTUMN 2025 · LAKE PICHOLA',
      title: 'The Proposal at Sunset Terrace',
      text: 'On a hushed marble terrace above shimmering waters, surrounded by floating brass diyas and heirloom marigolds, Devraj knelt with his grandmother’s kundan-set ring—asking for every sunrise and every season ahead.',
      image: 'assets/couple-gallery-4.jpg',
      caption: 'Golden sunset above Lake Pichola on the evening she said yes.'
    },
    {
      era: 'FEBRUARY 2027 · UDAIPUR',
      title: 'A Royal Union Forever',
      text: 'With ancestral blessings from Marwar and Mewar, we now invite our dearest family and friends to gather beside the lakes of Udaipur for three unforgettable days of colour, music, sacred fire, and celebration.',
      image: 'assets/couple-hero.jpg',
      caption: 'Stepping together through the carved Mehrab arch toward our sacred vows.'
    }
  ],

  // Five Royal Ceremonies (Haldi, Mehendi, Sangeet, Wedding, Reception)
  events: [
    {
      id: 'haldi',
      dayGroup: 'day1',
      dayBadge: 'Day I · 18 Feb 2027',
      name: 'Shahi Haldi & Phoolon Ki Holi',
      sanskrit: 'Mangal Ubtan · Sacred Turmeric Blessing',
      description:
        'A sunlit morning of sacred sandalwood-turmeric ubtan, traditional dholak folk songs, rosewater showers, and joyous showers of saffron marigold petals in the palace courtyard.',
      dateStr: 'Thursday, 18 February 2027',
      timeStr: '10:30 AM – 1:30 PM',
      venue: 'Mor Chowk Courtyard, The City Palace, Udaipur',
      dressCode: 'Marigold Yellow, Saffron & Ivory Chanderi',
      image: 'assets/event-mehendi.jpg',
      isGrand: false,
      icsStart: '20270218T103000',
      icsEnd: '20270218T133000'
    },
    {
      id: 'mehendi',
      dayGroup: 'day1',
      dayBadge: 'Day I · 18 Feb 2027',
      name: 'Mehendi & Rajasthani High Tea',
      sanskrit: 'Shagun Henna · Garden Soirée',
      description:
        'Master henna artisans, lac-bangle makers, Kalbeliya folk melodies, and chilled thandai & Mewari delicacies served amidst jasmine-draped terrace pavilions.',
      dateStr: 'Thursday, 18 February 2027',
      timeStr: '4:30 PM – 7:30 PM',
      venue: 'Zenana Mahal Terrace Gardens, Udaipur',
      dressCode: 'Emerald Green, Leheriya & Heritage Bandhani',
      image: 'assets/couple-gallery-1.jpg',
      isGrand: false,
      icsStart: '20270218T163000',
      icsEnd: '20270218T193000'
    },
    {
      id: 'sangeet',
      dayGroup: 'day2',
      dayBadge: 'Day II · 19 Feb 2027',
      name: 'Royal Sangeet Gala',
      sanskrit: 'Sangeet Sandhya · Island Palace Night',
      description:
        'Arrive by heritage boat across dark mirrored waters to a candle-lit island palace of live Sufi strings, family choreographies, and celebratory champagne toasts under the stars.',
      dateStr: 'Friday, 19 February 2027',
      timeStr: '7:30 PM Onwards',
      venue: 'Jagmandir Island Palace, Lake Pichola',
      dressCode: 'Royal Burgundy, Midnight Velvet & Zardozi Couture',
      image: 'assets/palace-courtyard.jpg',
      isGrand: false,
      icsStart: '20270219T193000',
      icsEnd: '20270220T003000'
    },
    {
      id: 'wedding',
      dayGroup: 'day3',
      dayBadge: 'Day III · 20 Feb 2027',
      name: 'Shahi Baraat & Sacred Pheras',
      sanskrit: 'Shubh Vivah · Varmala & Saptapadi',
      description:
        'A ceremonial procession of caparisoned horses, brass bands, and marigold canopies leads to twilight Varmala garlands and the seven sacred vows around the havan fire.',
      dateStr: 'Saturday, 20 February 2027',
      timeStr: 'Baraat 5:00 PM · Sacred Muhurat 8:15 PM',
      venue: 'The Grand Courtyard, City Palace Promenade, Udaipur',
      dressCode: 'Heritage Rajputana Poshak, Sherwani & Safa',
      image: 'assets/couple-hero.jpg',
      isGrand: true,
      icsStart: '20270220T170000',
      icsEnd: '20270220T213000'
    },
    {
      id: 'reception',
      dayGroup: 'day3',
      dayBadge: 'Day III · 20 Feb 2027',
      name: 'Shahi Dawat Reception',
      sanskrit: 'Aashirwad & Royal Banquet',
      description:
        'Following the sacred Pheras, join the newlyweds in the chandeliered Durbar Hall for a curated multi-course Mewari & Marwari royal banquet accompanied by classical santoor recitals.',
      dateStr: 'Saturday, 20 February 2027',
      timeStr: '9:30 PM Onwards',
      venue: 'Durbar Hall & Sabhagaar, Fateh Prakash Palace',
      dressCode: 'Regal Ivory, Antique Gold & Kundan Elegance',
      image: 'assets/couple-gallery-2.jpg',
      isGrand: true,
      icsStart: '20270220T213000',
      icsEnd: '20270221T010000'
    }
  ],

  // Premium Photo Gallery
  gallery: [
    {
      src: 'assets/couple-gallery-3.jpg',
      tag: 'Jharokha Twilight',
      caption: 'Rajkumari Ananya overlooking Lake Pichola at dusk',
      wide: false
    },
    {
      src: 'assets/couple-hero.jpg',
      tag: 'Mehrab Portrait',
      caption: 'Beneath carved sandstone arches in crimson & ivory',
      wide: true
    },
    {
      src: 'assets/couple-gallery-1.jpg',
      tag: 'Sacred Mehendi',
      caption: 'Intricate bridal henna, kundan bangles & gentle promises',
      wide: false
    },
    {
      src: 'assets/couple-gallery-4.jpg',
      tag: 'Lakeside Sunset',
      caption: 'Golden hour on the marble pavilion above Pichola',
      wide: false
    },
    {
      src: 'assets/couple-gallery-2.jpg',
      tag: 'Lantern Colonnade',
      caption: 'Stepping together down the marigold-strewn palace corridor',
      wide: false
    },
    {
      src: 'assets/palace-courtyard.jpg',
      tag: 'The Citadel',
      caption: 'Mashal torches illuminating the royal courtyard before dusk',
      wide: true
    }
  ],

  // Venue & Travel Info
  venue: {
    primaryVenueName: 'The City Palace Complex & Jagmandir Island',
    primaryVenueAddress: 'Old City, Udaipur, Rajasthan 313001, India',
    venueScheduleSummary: '18 – 20 February 2027 · Sacred Muhurat 8:15 PM IST',
    coordinates: '24.5764° N, 73.6835° E',
    coordinatesPlain: '24.5764, 73.6835',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=24.5764,73.6835',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=City%20Palace%20Udaipur%20Rajasthan&t=&z=15&ie=UTF8&iwloc=&output=embed',
    conciergeContact: 'Royal Hospitality Desk · +91 294 241 9021 · concierge@ananyadevraj.in',
    palacePhoto: 'assets/palace-courtyard.jpg'
  },

  // Closing Signature
  closingMessage:
    '“May the sacred fire bless this union with eternal companionship, wisdom, and joy — and may your footsteps illuminate our palace threshold.”',
  closingFamilies: 'With Warmest Regards · The Rathore Family of Jodhpur & The Sisodia Family of Udaipur',

  // Music Configuration (audioUrl: null triggers built-in lush Web Audio Raag Yaman Santoor & Tanpura)
  music: {
    trackName: 'Raag Yaman · Palace Strings',
    audioUrl: null
  }
};

/* ==========================================================================
   GLOBAL STATE
   ========================================================================== */
const appState = {
  doorsOpened: false,
  enteredInvitation: false,
  autoOpenTimer: null,
  autoOpenProgressTween: null,
  activeStoryIndex: 0,
  activeLightboxIndex: 0,
  lastLightboxTrigger: null,
  pointer: { x: 0, y: 0, targetX: 0, targetY: 0 },
  scrollProgress: 0,
  lastInteractionAt: Date.now()
};

/* ==========================================================================
   RESPONSIVE WEBP IMAGE MAPPER (Preserves editable custom image URLs)
   ========================================================================== */
const OPTIMIZED_IMAGE_MAP = {
  'assets/couple-hero.jpg': {
    w: 1344,
    h: 756,
    smW: 720,
    smWebp: 'assets/couple-hero-sm.webp',
    fullWebp: 'assets/couple-hero.webp'
  },
  'assets/palace-courtyard.jpg': {
    w: 1344,
    h: 756,
    smW: 720,
    smWebp: 'assets/palace-courtyard-sm.webp',
    fullWebp: 'assets/palace-courtyard.webp'
  },
  'assets/event-mehendi.jpg': {
    w: 1344,
    h: 756,
    smW: 720,
    smWebp: 'assets/event-mehendi-sm.webp',
    fullWebp: 'assets/event-mehendi.webp'
  },
  'assets/couple-gallery-1.jpg': {
    w: 864,
    h: 1152,
    smW: 540,
    smWebp: 'assets/couple-gallery-1-sm.webp',
    fullWebp: 'assets/couple-gallery-1.webp'
  },
  'assets/couple-gallery-2.jpg': {
    w: 864,
    h: 1152,
    smW: 540,
    smWebp: 'assets/couple-gallery-2-sm.webp',
    fullWebp: 'assets/couple-gallery-2.webp'
  },
  'assets/couple-gallery-3.jpg': {
    w: 864,
    h: 1152,
    smW: 540,
    smWebp: 'assets/couple-gallery-3-sm.webp',
    fullWebp: 'assets/couple-gallery-3.webp'
  },
  'assets/couple-gallery-4.jpg': {
    w: 864,
    h: 1152,
    smW: 540,
    smWebp: 'assets/couple-gallery-4-sm.webp',
    fullWebp: 'assets/couple-gallery-4.webp'
  }
};

function buildResponsivePictureHTML(src, alt, sizes, extraImgAttrs = '') {
  const meta = OPTIMIZED_IMAGE_MAP[src];
  if (!meta) {
    return `<img src="${src}" alt="${alt}" ${extraImgAttrs} />`;
  }
  return `
    <picture>
      <source type="image/webp" srcset="${meta.smWebp} ${meta.smW}w, ${meta.fullWebp} ${meta.w}w" sizes="${sizes}" />
      <img src="${src}" width="${meta.w}" height="${meta.h}" alt="${alt}" ${extraImgAttrs} />
    </picture>
  `;
}

function updatePictureElements(imgId, sourceId, src, altText) {
  const imgEl = document.getElementById(imgId);
  const sourceEl = document.getElementById(sourceId);
  const meta = OPTIMIZED_IMAGE_MAP[src];
  if (sourceEl) {
    if (meta) {
      sourceEl.srcset = `${meta.smWebp} ${meta.smW}w, ${meta.fullWebp} ${meta.w}w`;
    } else {
      sourceEl.removeAttribute('srcset');
    }
  }
  if (imgEl && src) {
    imgEl.src = src;
    if (altText) imgEl.alt = altText;
  }
}

/* ==========================================================================
   DOM HYDRATION FROM WEDDING_CONFIG
   ========================================================================== */
function hydrateConfigContent() {
  const cfg = window.WEDDING_CONFIG;

  // Bind all simple text tokens with [data-config]
  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.getAttribute('data-config');
    if (cfg[key]) {
      el.textContent = cfg[key];
    } else if (cfg.venue && cfg.venue[key]) {
      el.textContent = cfg.venue[key];
    }
  });

  // Update responsive hero & venue pictures cleanly
  if (cfg.heroPhoto) {
    updatePictureElements('hero-couple-img', 'hero-couple-webp', cfg.heroPhoto);
  }
  if (cfg.venue && cfg.venue.palacePhoto) {
    updatePictureElements('venue-palace-img', 'venue-palace-webp', cfg.venue.palacePhoto);
  }

  const mapIframe = document.getElementById('google-map-iframe');
  if (mapIframe && cfg.venue.googleMapsEmbedUrl) mapIframe.src = cfg.venue.googleMapsEmbedUrl;

  const gmapsLink = document.getElementById('open-gmaps-link');
  if (gmapsLink && cfg.venue.googleMapsUrl) gmapsLink.href = cfg.venue.googleMapsUrl;

  const trackLabel = document.querySelector('.music-track-name');
  if (trackLabel && cfg.music.trackName) trackLabel.textContent = cfg.music.trackName;
}

/* ==========================================================================
   THREE.JS 3D PALACE DOORS, COURTYARD, ORNATE GOLD FRAME & SCROLL WORLD
   ========================================================================== */
const Palace3D = (() => {
  let renderer, scene, camera;
  let leftDoorPivot, rightDoorPivot;
  let ornateFrameGroup, outerMandalaRing, innerMandalaRing;
  let goldenParticles, particlePositions, particleVelocities;
  let torchLights = [];
  let keyMoonLight, courtyardGlowLight, ambientLight;
  let isInitialized = false;
  let isPaused = false;
  let rafId = null;
  let lastRenderStamp = 0;
  let clock;
  let isMobileTier = false;
  let prefersReducedMotion = false;

  // Procedural Canvas2D Carved Teak Wood Albedo + Bump Textures
  function createCarvedWoodTextures() {
    const texScale = isMobileTier ? 0.5 : 1;
    const w = 512;
    const h = 1024;
    const albedoCanvas = document.createElement('canvas');
    albedoCanvas.width = w * texScale;
    albedoCanvas.height = h * texScale;
    const ctx = albedoCanvas.getContext('2d');
    ctx.scale(texScale, texScale);

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = w * texScale;
    bumpCanvas.height = h * texScale;
    const btx = bumpCanvas.getContext('2d');
    btx.scale(texScale, texScale);

    // Deep teak base
    ctx.fillStyle = '#38231F';
    ctx.fillRect(0, 0, w, h);
    btx.fillStyle = '#707070';
    btx.fillRect(0, 0, w, h);

    // Subtle vertical wood grain streaks
    for (let i = 0; i < 180; i++) {
      const x = Math.random() * w;
      const alpha = 0.04 + Math.random() * 0.09;
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(24,11,9,${alpha})` : `rgba(88,52,42,${alpha})`;
      ctx.fillRect(x, 0, 1 + Math.random() * 3, h);
      btx.fillStyle = `rgba(145,145,145,${alpha})`;
      btx.fillRect(x, 0, 1.5, h);
    }

    // Outer raised border frame
    ctx.strokeStyle = '#4B2F29';
    ctx.lineWidth = 36;
    ctx.strokeRect(26, 26, w - 52, h - 52);
    btx.strokeStyle = '#D8D8D8';
    btx.lineWidth = 36;
    btx.strokeRect(26, 26, w - 52, h - 52);

    // Coffered Rajputana Mehrab arch panels (3 vertical bays)
    const panels = [
      { y: 80, ph: 260 },
      { y: 375, ph: 300 },
      { y: 710, ph: 235 }
    ];

    panels.forEach((p, idx) => {
      const px = 66;
      const pw = w - 132;

      // Recessed inner background
      ctx.fillStyle = '#2A1714';
      ctx.fillRect(px, p.y, pw, p.ph);
      btx.fillStyle = '#383838';
      btx.fillRect(px, p.y, pw, p.ph);

      // Gold & carved wood molding border
      ctx.strokeStyle = '#C5A15B';
      ctx.lineWidth = 4;
      ctx.strokeRect(px + 6, p.y + 6, pw - 12, p.ph - 12);

      btx.strokeStyle = '#FFFFFF';
      btx.lineWidth = 8;
      btx.strokeRect(px + 4, p.y + 4, pw - 8, p.ph - 8);

      // Draw central lotus mandala inside each recessed panel
      const cx = w / 2;
      const cy = p.y + p.ph / 2;
      const radius = Math.min(pw, p.ph) * 0.3;

      ctx.save();
      btx.save();
      ctx.translate(cx, cy);
      btx.translate(cx, cy);

      const petals = idx === 1 ? 16 : 12;
      for (let a = 0; a < petals; a++) {
        ctx.rotate((Math.PI * 2) / petals);
        btx.rotate((Math.PI * 2) / petals);

        ctx.beginPath();
        ctx.ellipse(0, -radius * 0.56, radius * 0.16, radius * 0.42, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#4B2F29';
        ctx.fill();
        ctx.strokeStyle = '#A88242';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        btx.beginPath();
        btx.ellipse(0, -radius * 0.56, radius * 0.16, radius * 0.42, 0, 0, Math.PI * 2);
        btx.fillStyle = '#E0E0E0';
        btx.fill();
      }

      // Center rosette boss
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.24, 0, Math.PI * 2);
      ctx.fillStyle = '#C5A15B';
      ctx.fill();

      btx.beginPath();
      btx.arc(0, 0, radius * 0.24, 0, Math.PI * 2);
      btx.fillStyle = '#FFFFFF';
      btx.fill();

      ctx.restore();
      btx.restore();
    });

    const map = new THREE.CanvasTexture(albedoCanvas);
    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    const maxAniso = isMobileTier ? 2 : 4;
    map.anisotropy = maxAniso;
    bumpMap.anisotropy = maxAniso;
    return { map, bumpMap };
  }

  // Procedural Sandstone Masonry Texture
  function createSandstoneTexture() {
    const texScale = isMobileTier ? 0.5 : 1;
    const c = document.createElement('canvas');
    c.width = 512 * texScale;
    c.height = 512 * texScale;
    const ctx = c.getContext('2d');
    ctx.scale(texScale, texScale);

    ctx.fillStyle = '#C9AD8D';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle organic stone speckles
    const speckCount = isMobileTier ? 900 : 2500;
    for (let i = 0; i < speckCount; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const shade = Math.random() > 0.5 ? 'rgba(90,62,45,0.08)' : 'rgba(244,233,213,0.12)';
      ctx.fillStyle = shade;
      ctx.fillRect(x, y, 2 + Math.random() * 4, 2);
    }

    // Subtle ashlar stone seams
    ctx.strokeStyle = 'rgba(72, 47, 36, 0.22)';
    ctx.lineWidth = 2;
    for (let y = 0; y < 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();

      const offset = (y / 64) % 2 === 0 ? 0 : 64;
      for (let x = offset; x < 512; x += 128) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 64);
        ctx.stroke();
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    return tex;
  }

  // Procedural Inlaid Marble Courtyard Floor Texture
  function createMarbleFloorTexture() {
    const texScale = isMobileTier ? 0.5 : 1;
    const c = document.createElement('canvas');
    c.width = 512 * texScale;
    c.height = 512 * texScale;
    const ctx = c.getContext('2d');
    ctx.scale(texScale, texScale);

    ctx.fillStyle = '#E8D8BE';
    ctx.fillRect(0, 0, 512, 512);

    const tile = 128;
    for (let y = 0; y < 512; y += tile) {
      for (let x = 0; x < 512; x += tile) {
        const alt = ((x / tile) + (y / tile)) % 2 === 0;
        ctx.fillStyle = alt ? '#DFCBB0' : '#B99874';
        ctx.fillRect(x, y, tile, tile);

        ctx.strokeStyle = 'rgba(100, 29, 45, 0.22)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 4, y + 4, tile - 8, tile - 8);
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(10, 14);
    return tex;
  }

  // Twilight Sky Gradient Dome Texture
  function createSkyTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0.0, '#13050A');
    grad.addColorStop(0.38, '#2F0C16');
    grad.addColorStop(0.62, '#641D2D');
    grad.addColorStop(0.78, '#9C6B43');
    grad.addColorStop(1.0, '#240E12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle starry zenith
    for (let i = 0; i < 240; i++) {
      const sx = Math.random() * 512;
      const sy = Math.random() * 230;
      const r = 0.4 + Math.random() * 1.1;
      ctx.fillStyle = `rgba(244, 233, 213, ${0.3 + Math.random() * 0.6})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    return new THREE.CanvasTexture(c);
  }

  // Soft Glowing Bokeh Gold Particle Texture
  function createParticleSprite() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 244, 214, 1)');
    grad.addColorStop(0.3, 'rgba(232, 207, 150, 0.85)');
    grad.addColorStop(0.7, 'rgba(197, 161, 91, 0.25)');
    grad.addColorStop(1, 'rgba(197, 161, 91, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  // Build Cusped Mehrab Archway Extrude Geometry
  function createCuspedArchMesh(width, height, depth, material) {
    const halfW = width / 2;
    const archStart = height * 0.56;
    const outer = new THREE.Shape();
    outer.moveTo(-halfW - 0.55, 0);
    outer.lineTo(-halfW - 0.55, height + 0.55);
    outer.lineTo(halfW + 0.55, height + 0.55);
    outer.lineTo(halfW + 0.55, 0);
    outer.lineTo(halfW, 0);
    outer.lineTo(halfW, archStart);

    // Multi-foil Rajputana arch opening cutout (traced right-to-left)
    outer.bezierCurveTo(halfW * 0.88, height * 0.72, halfW * 0.55, height * 0.84, halfW * 0.34, height * 0.88);
    outer.quadraticCurveTo(halfW * 0.14, height * 0.94, 0, height);
    outer.quadraticCurveTo(-halfW * 0.14, height * 0.94, -halfW * 0.34, height * 0.88);
    outer.bezierCurveTo(-halfW * 0.55, height * 0.84, -halfW * 0.88, height * 0.72, -halfW, archStart);
    outer.lineTo(-halfW, 0);
    outer.closePath();

    const geom = new THREE.ExtrudeGeometry(outer, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 2
    });
    const mesh = new THREE.Mesh(geom, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  // Build Single Monumental Carved Palace Door Leaf
  function buildDoorLeaf(isRight, woodMat, goldMat) {
    const pivot = new THREE.Group();
    const doorW = 2.52;
    const doorH = 6.2;
    const doorDepth = 0.24;
    const sign = isRight ? -1 : 1;

    // Pivot sits at outer edge so rotation swings cleanly around jamb hinges
    const leafGroup = new THREE.Group();
    leafGroup.position.x = sign * (doorW / 2);
    pivot.add(leafGroup);

    // Main carved timber slab
    const slabGeom = new THREE.BoxGeometry(doorW, doorH, doorDepth);
    const slab = new THREE.Mesh(slabGeom, woodMat);
    slab.position.y = doorH / 2;
    slab.castShadow = true;
    slab.receiveShadow = true;
    leafGroup.add(slab);

    // Raised horizontal carved cross-rails
    [-1.9, 0.2, 2.35].forEach((offsetY) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(doorW * 0.96, 0.28, doorDepth + 0.07), woodMat);
      rail.position.y = doorH / 2 + offsetY;
      rail.castShadow = true;
      leafGroup.add(rail);
    });

    // Raised outer vertical stiles
    [-doorW * 0.43, doorW * 0.43].forEach((offsetX) => {
      const stile = new THREE.Mesh(new THREE.BoxGeometry(0.26, doorH, doorDepth + 0.07), woodMat);
      stile.position.set(offsetX, doorH / 2, 0);
      stile.castShadow = true;
      leafGroup.add(stile);
    });

    // Gold vertical meeting astragal molding on inner edge
    const astragal = new THREE.Mesh(new THREE.BoxGeometry(0.11, doorH, doorDepth + 0.1), goldMat);
    astragal.position.set(sign * (doorW / 2 - 0.04), doorH / 2, 0.02);
    astragal.castShadow = true;
    leafGroup.add(astragal);

    // Array of 3D Metallic Antique Gold Brass Studs
    const studGeom = new THREE.SphereGeometry(0.065, 14, 10);
    const studRowsY = [0.65, 1.35, 3.25, 4.95, 5.58];
    const studColsX = [-0.88, -0.3, 0.3, 0.88];
    studRowsY.forEach((sy) => {
      studColsX.forEach((sx) => {
        const stud = new THREE.Mesh(studGeom, goldMat);
        stud.position.set(sx, sy, doorDepth / 2 + 0.03);
        stud.scale.set(1, 1, 0.65);
        stud.castShadow = true;
        leafGroup.add(stud);
      });
    });

    // Ornate 3D Metallic Gold Ring Knocker & Lotus Backplate
    const knockerGroup = new THREE.Group();
    const handleX = sign * (doorW * 0.34);
    knockerGroup.position.set(handleX, 2.38, doorDepth / 2 + 0.04);

    // Sculpted backplate rosette
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.06, 12), goldMat);
    plate.rotation.x = Math.PI / 2;
    plate.castShadow = true;
    knockerGroup.add(plate);

    // Outer scalloped brass halo
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.03, 12, 24), goldMat);
    bezel.position.z = 0.02;
    knockerGroup.add(bezel);

    // Boss pivot mount
    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), goldMat);
    boss.position.set(0, 0.04, 0.07);
    knockerGroup.add(boss);

    // Heavy hanging brass torus ring handle
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.038, 16, 36), goldMat);
    ring.position.set(0, -0.17, 0.08);
    ring.rotation.x = -0.16;
    ring.castShadow = true;
    knockerGroup.add(ring);

    leafGroup.add(knockerGroup);

    // Gold decorative arch plate crowning each upper leaf
    const crownMedallion = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.032, 12, 32), goldMat);
    crownMedallion.position.set(0, 4.35, doorDepth / 2 + 0.04);
    crownMedallion.castShadow = true;
    leafGroup.add(crownMedallion);

    return pivot;
  }

  // Build Ornate Rotating 3D Gold Frame in Courtyard Center
  function buildOrnate3DGoldFrame(goldMat, burgundyVelvetMat) {
    const group = new THREE.Group();
    group.position.set(0, 2.75, -5.8);

    // Outer octagonal gilded arch torus
    const outerFrame = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.075, 16, 8), goldMat);
    outerFrame.rotation.z = Math.PI / 8;
    outerFrame.castShadow = true;
    group.add(outerFrame);

    // Rotating outer lotus sunburst mandala ring
    outerMandalaRing = new THREE.Group();
    const petalCount = 16;
    const petalGeom = new THREE.ConeGeometry(0.11, 0.42, 6);
    for (let i = 0; i < petalCount; i++) {
      const angle = (i / petalCount) * Math.PI * 2;
      const petal = new THREE.Mesh(petalGeom, goldMat);
      petal.position.set(Math.cos(angle) * 2.52, Math.sin(angle) * 2.52, -0.12);
      petal.rotation.z = angle - Math.PI / 2;
      outerMandalaRing.add(petal);
    }
    group.add(outerMandalaRing);

    // Counter-rotating inner filigree ring with jewel spheres
    innerMandalaRing = new THREE.Group();
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.96, 0.036, 12, 48), goldMat);
    innerMandalaRing.add(innerRing);

    const gemGeom = new THREE.OctahedronGeometry(0.085, 0);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const gem = new THREE.Mesh(gemGeom, i % 2 === 0 ? burgundyVelvetMat : goldMat);
      gem.position.set(Math.cos(angle) * 1.96, Math.sin(angle) * 1.96, 0.04);
      innerMandalaRing.add(gem);
    }
    group.add(innerMandalaRing);

    return group;
  }

  // Build Palace Courtyard Colonnade & Back Chhatri Pavilion
  function buildRoyalCourtyard(sandstoneMat, marbleMat, goldMat, burgundyMat) {
    const courtyard = new THREE.Group();

    // Marble courtyard floor
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(46, 62), marbleMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -14);
    floor.receiveShadow = true;
    courtyard.add(floor);

    // Reflective dark central courtyard water pool
    const poolMat = new THREE.MeshStandardMaterial({
      color: 0x1c0b12,
      roughness: 0.08,
      metalness: 0.88
    });
    const pool = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.06, 14), poolMat);
    pool.position.set(0, 0.02, -9.5);
    pool.receiveShadow = true;
    courtyard.add(pool);

    // Sandstone pool rim
    const rim = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.14, 14.4), sandstoneMat);
    rim.position.set(0, 0.01, -9.5);
    courtyard.add(rim);

    // Left & Right Multi-Bay Colonnades
    const colGeom = new THREE.CylinderGeometry(0.24, 0.3, 4.4, 12);
    const lanternGlassMat = new THREE.MeshBasicMaterial({ color: 0xffd584 });

    [-6.6, 6.6].forEach((sideX) => {
      for (let bay = 0; bay < 4; bay++) {
        const zPos = -1.5 - bay * 5.2;

        // Fluted sandstone pillar
        const col = new THREE.Mesh(colGeom, sandstoneMat);
        col.position.set(sideX, 2.2, zPos);
        col.castShadow = true;
        col.receiveShadow = true;
        courtyard.add(col);

        // Side Mehrab arch spanning along colonnade
        const arch = createCuspedArchMesh(3.8, 4.6, 0.45, sandstoneMat);
        arch.rotation.y = Math.PI / 2;
        arch.position.set(sideX - 0.22, 0, zPos - 2.6);
        courtyard.add(arch);

        // Brass diya lantern pedestal beside inner edge
        const lanternX = sideX > 0 ? sideX - 1.3 : sideX + 1.3;
        const lampStand = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.18, 0.9, 8), goldMat);
        lampStand.position.set(lanternX, 0.45, zPos - 1.4);
        courtyard.add(lampStand);

        const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 1), lanternGlassMat);
        flame.position.set(lanternX, 1.02, zPos - 1.4);
        courtyard.add(flame);
      }

      // Upper balcony parapet along colonnade
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.55, 22), sandstoneMat);
      cornice.position.set(sideX, 5.1, -9.5);
      cornice.castShadow = true;
      courtyard.add(cornice);
    });

    // Back Grand Palace Durbar Pavilion & Chhatri Domes (z = -24)
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(24, 7.6, 1.2), sandstoneMat);
    backWall.position.set(0, 3.8, -24.5);
    backWall.receiveShadow = true;
    courtyard.add(backWall);

    // Three Back Palace Arches
    [-5.4, 0, 5.4].forEach((ax) => {
      const facadeArch = createCuspedArchMesh(3.9, 5.2, 0.8, sandstoneMat);
      facadeArch.position.set(ax, 0, -24);
      courtyard.add(facadeArch);

      // Warm backlit archway glow interior
      const glowPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(3.2, 4.2),
        new THREE.MeshBasicMaterial({ color: 0x8f3a24 })
      );
      glowPanel.position.set(ax, 2.2, -23.82);
      courtyard.add(glowPanel);
    });

    // Three Crowned Rajasthani Chhatri Domes with Gold Kalash Finials
    [-5.8, 0, 5.8].forEach((dx, idx) => {
      const chhatri = new THREE.Group();
      const scale = idx === 1 ? 1.28 : 0.94;
      chhatri.position.set(dx, 7.6, -24);
      chhatri.scale.setScalar(scale);

      // 4 mini pillars supporting chhatri canopy
      [
        [-0.75, -0.75],
        [0.75, -0.75],
        [-0.75, 0.75],
        [0.75, 0.75]
      ].forEach(([px, pz]) => {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.8, 8), sandstoneMat);
        p.position.set(px, 0.9, pz);
        chhatri.add(p);
      });

      // Onion-curve lotus dome
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(1.18, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.62),
        burgundyMat
      );
      dome.position.y = 1.95;
      chhatri.add(dome);

      // Gilded Kalash spire
      const kalash = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.85, 8), goldMat);
      kalash.position.y = 3.45;
      chhatri.add(kalash);

      courtyard.add(chhatri);
    });

    return courtyard;
  }

  function init() {
    const canvas = document.getElementById('palace-canvas');
    if (!canvas || typeof THREE === 'undefined') {
      revealCourtyardHUD();
      return;
    }

    prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isNarrow = window.innerWidth <= 768;
    const lowCores = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    const lowMem = navigator.deviceMemory && navigator.deviceMemory <= 4;
    isMobileTier = isNarrow || lowCores || lowMem;

    clock = new THREE.Clock();
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x1e070d, 0.025);

    const isPortrait = window.innerWidth < window.innerHeight;
    camera = new THREE.PerspectiveCamera(isPortrait ? 62 : 48, window.innerWidth / window.innerHeight, 0.1, 140);
    camera.position.set(0, 2.25, isPortrait ? 10.4 : 8.9);

    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobileTier,
      alpha: true,
      powerPreference: isMobileTier ? 'default' : 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileTier ? 1.35 : 2));
    renderer.shadowMap.enabled = !prefersReducedMotion;
    renderer.shadowMap.type = isMobileTier ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    // Sky Dome
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(85, isMobileTier ? 20 : 32, isMobileTier ? 14 : 24),
      new THREE.MeshBasicMaterial({ map: createSkyTexture(), side: THREE.BackSide })
    );
    scene.add(skyDome);

    // Lighting
    ambientLight = new THREE.HemisphereLight(0xf4e9d5, 0x2b1215, 0.58);
    scene.add(ambientLight);

    keyMoonLight = new THREE.DirectionalLight(0xffe1ae, 1.25);
    keyMoonLight.position.set(5, 11, 10);
    if (!prefersReducedMotion) {
      const shadowRes = isMobileTier ? 1024 : 2048;
      keyMoonLight.castShadow = true;
      keyMoonLight.shadow.mapSize.set(shadowRes, shadowRes);
      keyMoonLight.shadow.camera.near = 1;
      keyMoonLight.shadow.camera.far = 36;
      keyMoonLight.shadow.camera.left = -10;
      keyMoonLight.shadow.camera.right = 10;
      keyMoonLight.shadow.camera.top = 10;
      keyMoonLight.shadow.camera.bottom = -4;
    }
    scene.add(keyMoonLight);

    courtyardGlowLight = new THREE.PointLight(0xffb559, 2.4, 34);
    courtyardGlowLight.position.set(0, 4.8, -8);
    scene.add(courtyardGlowLight);

    // Materials
    const woodTextures = createCarvedWoodTextures();
    const woodMat = new THREE.MeshStandardMaterial({
      map: woodTextures.map,
      bumpMap: woodTextures.bumpMap,
      bumpScale: 0.085,
      roughness: 0.56,
      metalness: 0.08
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc5a15b,
      roughness: 0.2,
      metalness: 0.92,
      emissive: 0x3b2608,
      emissiveIntensity: 0.25
    });

    const sandstoneMat = new THREE.MeshStandardMaterial({
      map: createSandstoneTexture(),
      roughness: 0.78,
      metalness: 0.05
    });

    const marbleMat = new THREE.MeshStandardMaterial({
      map: createMarbleFloorTexture(),
      roughness: 0.28,
      metalness: 0.14
    });

    const burgundyMat = new THREE.MeshStandardMaterial({
      color: 0x641d2d,
      roughness: 0.45,
      metalness: 0.18
    });

    // 1. Stone Torana Arch Portal Framing the Doors (z = 2.68 front recess)
    const portalArch = createCuspedArchMesh(5.04, 6.25, 0.68, sandstoneMat);
    portalArch.position.set(0, 0, 2.62);
    scene.add(portalArch);

    // Side wing walls flanking the portal so closed doors seal the whole viewport
    [-7.6, 7.6].forEach((wx) => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(10, 11, 0.85), sandstoneMat);
      wing.position.set(wx, 5.5, 2.88);
      wing.receiveShadow = true;
      scene.add(wing);
    });

    // Twin Mashal Torch Sconces & Flickering Point Lights on Portal Pillars
    [-3.15, 3.15].forEach((tx) => {
      const torchHolder = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.75, 10), goldMat);
      torchHolder.position.set(tx, 3.3, 3.55);
      scene.add(torchHolder);

      const flameOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 12, 10),
        new THREE.MeshBasicMaterial({ color: 0xffc66d })
      );
      flameOrb.position.set(tx, 3.78, 3.55);
      scene.add(flameOrb);

      const torchLight = new THREE.PointLight(0xff9b3d, 2.1, 14);
      torchLight.position.set(tx, 3.9, 4.0);
      scene.add(torchLight);
      torchLights.push({ light: torchLight, flame: flameOrb, baseIntensity: 2.1, phase: Math.random() * 6 });
    });

    // 2. Two Enormous 3D Carved Palace Doors (Hinged at x = -2.52 and +2.52, recessed at z = 2.48)
    leftDoorPivot = buildDoorLeaf(false, woodMat, goldMat);
    leftDoorPivot.position.set(-2.52, 0, 2.48);
    scene.add(leftDoorPivot);

    rightDoorPivot = buildDoorLeaf(true, woodMat, goldMat);
    rightDoorPivot.position.set(2.52, 0, 2.48);
    scene.add(rightDoorPivot);

    // 3. Royal Courtyard Behind the Doors
    const courtyard = buildRoyalCourtyard(sandstoneMat, marbleMat, goldMat, burgundyMat);
    scene.add(courtyard);

    // 4. Ornate 3D Rotating Gold Frame
    ornateFrameGroup = buildOrnate3DGoldFrame(goldMat, burgundyMat);
    scene.add(ornateFrameGroup);

    // 5. Floating 3D Golden Decorative Particles (adaptive count for mobile performance)
    const particleCount = prefersReducedMotion ? 80 : isMobileTier ? 220 : 650;
    const pGeom = new THREE.BufferGeometry();
    particlePositions = new Float32Array(particleCount * 3);
    particleVelocities = [];

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 24;
      particlePositions[i * 3 + 1] = Math.random() * 11;
      particlePositions[i * 3 + 2] = 6 - Math.random() * 34;
      particleVelocities.push({
        vy: 0.004 + Math.random() * 0.011,
        vx: (Math.random() - 0.5) * 0.004,
        phase: Math.random() * Math.PI * 2
      });
    }
    pGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const pMat = new THREE.PointsMaterial({
      size: isMobileTier ? 0.28 : 0.24,
      map: createParticleSprite(),
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    goldenParticles = new THREE.Points(pGeom, pMat);
    scene.add(goldenParticles);

    isInitialized = true;
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      startLoop();
    }
  }

  function handleVisibilityChange() {
    if (!isInitialized) return;
    if (document.hidden) {
      isPaused = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      clock.stop();
    } else {
      isPaused = false;
      clock.start();
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      } else if (!rafId) {
        startLoop();
      }
    }
  }

  function renderSingleFrame() {
    if (isInitialized && renderer && scene && camera) {
      renderer.render(scene, camera);
    }
  }

  function startLoop() {
    if (rafId || isPaused || prefersReducedMotion) return;
    rafId = requestAnimationFrame(animate);
  }

  function onResize() {
    if (!isInitialized) return;
    const isPortrait = window.innerWidth < window.innerHeight;
    isMobileTier = window.innerWidth <= 768 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    camera.fov = isPortrait ? 62 : 48;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileTier ? 1.35 : 2));
    if (prefersReducedMotion) renderSingleFrame();
  }

  function animate(nowStamp) {
    if (isPaused || prefersReducedMotion) {
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(animate);

    // On mobile after entering main invitation, throttle idle background GPU rendering to ~24fps to preserve battery
    const isIdleMobile = isMobileTier && appState.enteredInvitation && (Date.now() - appState.lastInteractionAt > 2000);
    if (isIdleMobile && nowStamp - lastRenderStamp < 42) {
      return;
    }
    lastRenderStamp = nowStamp;

    const t = clock.getElapsedTime();

    // Smooth pointer interpolation
    appState.pointer.x += (appState.pointer.targetX - appState.pointer.x) * 0.06;
    appState.pointer.y += (appState.pointer.targetY - appState.pointer.y) * 0.06;

    // Flicker torch sconces organically
    torchLights.forEach((item) => {
      const flicker = Math.sin(t * 7.5 + item.phase) * 0.22 + Math.cos(t * 13 + item.phase) * 0.14;
      item.light.intensity = item.baseIntensity + flicker;
      const scale = 1 + flicker * 0.15;
      item.flame.scale.set(scale, scale * 1.25, scale);
    });

    // Rotate 3D Ornate Gold Mandala Frame
    if (ornateFrameGroup) {
      if (outerMandalaRing) outerMandalaRing.rotation.z = t * 0.12;
      if (innerMandalaRing) innerMandalaRing.rotation.z = -t * 0.18;
      ornateFrameGroup.rotation.y = Math.sin(t * 0.45) * 0.14 + appState.pointer.x * 0.22;
      ornateFrameGroup.rotation.x = appState.pointer.y * -0.1;
    }

    // Float & drift 3D golden particles
    if (goldenParticles && particlePositions) {
      const count = particleVelocities.length;
      for (let i = 0; i < count; i++) {
        const vel = particleVelocities[i];
        particlePositions[i * 3] += vel.vx + Math.sin(t * 0.8 + vel.phase) * 0.002;
        particlePositions[i * 3 + 1] += vel.vy;
        if (particlePositions[i * 3 + 1] > 11.5) {
          particlePositions[i * 3 + 1] = 0.2;
        }
      }
      goldenParticles.geometry.attributes.position.needsUpdate = true;
    }

    // Subtle pointer camera parallax (additive to GSAP camera coords)
    if (!appState.enteredInvitation) {
      camera.rotation.y = appState.pointer.x * -0.06;
      camera.rotation.x = appState.pointer.y * 0.04;
    } else {
      camera.rotation.y = appState.pointer.x * -0.04;
      camera.rotation.x = appState.pointer.y * 0.025 - appState.scrollProgress * 0.08;
    }

    renderer.render(scene, camera);
  }

  function animateDoorsOpen(onComplete) {
    if (!isInitialized || typeof gsap === 'undefined') {
      if (onComplete) onComplete();
      return;
    }

    const dur = prefersReducedMotion ? 0.35 : isMobileTier ? 2.1 : 2.5;
    const targetZ = window.innerWidth < window.innerHeight ? 2.6 : 1.2;
    const tl = gsap.timeline({
      onUpdate: prefersReducedMotion ? renderSingleFrame : undefined,
      onComplete
    });

    tl.to(leftDoorPivot.rotation, { y: 1.72, duration: dur, ease: 'power3.inOut' }, 0);
    tl.to(rightDoorPivot.rotation, { y: -1.72, duration: dur, ease: 'power3.inOut' }, 0);
    tl.to(
      camera.position,
      { x: 0, y: 2.6, z: targetZ, duration: dur + 0.15, ease: 'power2.inOut' },
      0.1
    );
    tl.to(courtyardGlowLight, { intensity: 3.1, duration: Math.max(0.3, dur - 0.3) }, 0.2);
  }

  function transitionIntoMainExperience(onComplete) {
    if (!isInitialized || typeof gsap === 'undefined') {
      if (onComplete) onComplete();
      return;
    }

    const dur = prefersReducedMotion ? 0.25 : 1.35;
    const tl = gsap.timeline({
      onUpdate: prefersReducedMotion ? renderSingleFrame : undefined,
      onComplete
    });
    tl.to(camera.position, { z: -2.4, y: 3.1, duration: dur, ease: 'power3.inOut' }, 0);
    tl.to(ornateFrameGroup.position, { y: 4.5, z: -12.5, duration: dur, ease: 'power3.inOut' }, 0);
    tl.to(ornateFrameGroup.scale, { x: 1.35, y: 1.35, z: 1.35, duration: dur, ease: 'power2.out' }, 0);
  }

  function setupScrollTransitions() {
    if (!isInitialized || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.create({
      trigger: '#invitation-main',
      start: 'top top',
      end: 'bottom bottom',
      scrub: isMobileTier ? 0.6 : 1.2,
      onUpdate: (self) => {
        const p = self.progress;
        appState.scrollProgress = p;
        appState.lastInteractionAt = Date.now();

        camera.position.z = -2.4 - p * 12.2;
        camera.position.y = 3.1 + Math.sin(p * Math.PI) * 1.65;
        camera.position.x = Math.sin(p * Math.PI * 2) * 0.95;

        if (ornateFrameGroup) {
          ornateFrameGroup.position.z = -12.5 - p * 6.5;
        }
        if (courtyardGlowLight) {
          courtyardGlowLight.intensity = 2.6 + Math.sin(p * Math.PI * 2) * 0.7;
        }
        if (prefersReducedMotion) renderSingleFrame();
      }
    });
  }

  function resetToClosedDoors() {
    if (!isInitialized) return;
    if (typeof gsap !== 'undefined') {
      gsap.killTweensOf(camera.position);
      gsap.killTweensOf(leftDoorPivot.rotation);
      gsap.killTweensOf(rightDoorPivot.rotation);
      gsap.killTweensOf(ornateFrameGroup.position);
      gsap.killTweensOf(ornateFrameGroup.scale);
    }
    const isPortrait = window.innerWidth < window.innerHeight;
    leftDoorPivot.rotation.y = 0;
    rightDoorPivot.rotation.y = 0;
    camera.position.set(0, 2.25, isPortrait ? 10.4 : 8.9);
    ornateFrameGroup.position.set(0, 2.75, -5.8);
    ornateFrameGroup.scale.set(1, 1, 1);
    if (prefersReducedMotion) renderSingleFrame();
  }

  return {
    init,
    animateDoorsOpen,
    transitionIntoMainExperience,
    setupScrollTransitions,
    resetToClosedDoors
  };
})();

/* ==========================================================================
   CINEMATIC INTRO FLOW CONTROLLERS
   ========================================================================== */
function startDoorAutoCountdown() {
  clearTimeout(appState.autoOpenTimer);
  const progressRing = document.getElementById('seal-progress-ring');

  if (progressRing && typeof gsap !== 'undefined') {
    gsap.set(progressRing, { strokeDashoffset: 515.22 });
    appState.autoOpenProgressTween = gsap.to(progressRing, {
      strokeDashoffset: 0,
      duration: 3.8,
      ease: 'linear'
    });
  }

  appState.autoOpenTimer = setTimeout(() => {
    if (!appState.doorsOpened) {
      triggerDoorOpening();
    }
  }, 3800);
}

function triggerDoorOpening() {
  if (appState.doorsOpened) return;
  appState.doorsOpened = true;
  clearTimeout(appState.autoOpenTimer);
  if (appState.autoOpenProgressTween) appState.autoOpenProgressTween.kill();

  const triggerHud = document.getElementById('door-trigger-hud');
  if (triggerHud) triggerHud.classList.add('is-dismissed');

  Palace3D.animateDoorsOpen(() => {
    revealCourtyardHUD();
  });

  // Reveal the framed couple badge slightly before door swing finishes
  setTimeout(revealCourtyardHUD, 1350);
}

function revealCourtyardHUD() {
  const courtyardHud = document.getElementById('courtyard-reveal-hud');
  if (courtyardHud) {
    courtyardHud.classList.add('is-visible');
    courtyardHud.setAttribute('aria-hidden', 'false');
  }
}

function enterWeddingInvitation() {
  if (appState.enteredInvitation) return;
  appState.enteredInvitation = true;
  clearTimeout(appState.autoOpenTimer);

  const introSection = document.getElementById('royal-intro');
  const mainEl = document.getElementById('invitation-main');

  // Start gentle Royal Strings music on guest interaction
  RoyalAudio.startOnEnter();

  Palace3D.transitionIntoMainExperience(() => {
    Palace3D.setupScrollTransitions();
  });

  if (introSection) introSection.classList.add('is-hidden');
  document.body.classList.remove('intro-active');
  document.body.classList.add('invitation-entered');
  if (mainEl) mainEl.setAttribute('aria-hidden', 'false');

  // Staggered GSAP entrance animations for scroll sections
  initSectionScrollAnimations();
}

function replayPalaceIntro() {
  appState.doorsOpened = false;
  appState.enteredInvitation = false;
  window.scrollTo({ top: 0, behavior: 'instant' });

  const introSection = document.getElementById('royal-intro');
  const triggerHud = document.getElementById('door-trigger-hud');
  const courtyardHud = document.getElementById('courtyard-reveal-hud');
  const mainEl = document.getElementById('invitation-main');

  Palace3D.resetToClosedDoors();

  document.body.classList.remove('invitation-entered');
  document.body.classList.add('intro-active');
  if (mainEl) mainEl.setAttribute('aria-hidden', 'true');
  if (introSection) introSection.classList.remove('is-hidden');
  if (triggerHud) triggerHud.classList.remove('is-dismissed');
  if (courtyardHud) {
    courtyardHud.classList.remove('is-visible');
    courtyardHud.setAttribute('aria-hidden', 'true');
  }

  startDoorAutoCountdown();
}

/* ==========================================================================
   GSAP SCROLL ANIMATIONS & 3D CARD TILT
   ========================================================================== */
function initSectionScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('.hero-copy > *', {
    y: 28,
    opacity: 0,
    duration: 0.9,
    stagger: 0.1,
    ease: 'power3.out',
    clearProps: 'transform'
  });

  gsap.from('.hero-portrait-wrap', {
    y: 36,
    scale: 0.95,
    opacity: 0,
    duration: 1.1,
    delay: 0.25,
    ease: 'power3.out',
    clearProps: 'transform'
  });

  document.querySelectorAll('.reveal-up').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 84%',
        once: true
      },
      y: 34,
      opacity: 0,
      duration: 0.85,
      ease: 'power2.out',
      clearProps: 'transform'
    });
  });
}

function attach3DCardTilt(el, maxTilt = 7) {
  if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${cx * maxTilt * 2}deg) rotateX(${-cy * maxTilt * 2}deg) translateZ(6px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = '';
  });
}

/* ==========================================================================
   COUPLE LOVE STORY INTERACTIVITY
   ========================================================================== */
function renderLoveStory() {
  const container = document.getElementById('story-chapters-list');
  const imgEl = document.getElementById('story-main-img');
  const eraEl = document.getElementById('story-active-era');
  const captionEl = document.getElementById('story-active-caption');
  const chapters = window.WEDDING_CONFIG.storyChapters;
  if (!container || !chapters.length) return;

  updatePictureElements('story-main-img', 'story-main-webp', chapters[0].image, chapters[0].title);
  if (eraEl) eraEl.textContent = chapters[0].era;
  if (captionEl) captionEl.textContent = chapters[0].caption;

  container.innerHTML = chapters
    .map(
      (ch, idx) => `
      <article class="story-chapter-card ${idx === 0 ? 'is-active' : ''}" data-story-idx="${idx}" tabindex="0" role="button">
        <span class="chapter-era">${ch.era}</span>
        <h3 class="chapter-title">${ch.title}</h3>
        <p class="chapter-text">${ch.text}</p>
      </article>
    `
    )
    .join('');

  function activateChapter(idx) {
    const item = chapters[idx];
    if (!item || appState.activeStoryIndex === idx) return;
    appState.activeStoryIndex = idx;

    container.querySelectorAll('.story-chapter-card').forEach((card, cIdx) => {
      card.classList.toggle('is-active', cIdx === idx);
    });

    if (imgEl) {
      imgEl.style.opacity = '0.3';
      setTimeout(() => {
        updatePictureElements('story-main-img', 'story-main-webp', item.image, item.title);
        imgEl.style.opacity = '1';
      }, 180);
    }
    if (eraEl) eraEl.textContent = item.era;
    if (captionEl) captionEl.textContent = item.caption;
  }

  container.querySelectorAll('.story-chapter-card').forEach((card) => {
    const idx = Number(card.getAttribute('data-story-idx'));
    card.addEventListener('click', () => activateChapter(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateChapter(idx);
      }
    });
  });

  // Auto-sync active story chapter as guest scrolls past cards
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activateChapter(Number(entry.target.getAttribute('data-story-idx')));
          }
        });
      },
      { rootMargin: '-42% 0px -42% 0px', threshold: 0.1 }
    );
    container.querySelectorAll('.story-chapter-card').forEach((card) => io.observe(card));
  }
}

/* ==========================================================================
   WEDDING CEREMONIES (HALDI, MEHENDI, SANGEET, WEDDING, RECEPTION) & .ICS
   ========================================================================== */
function renderEvents(dayFilter = 'all') {
  const grid = document.getElementById('events-grid');
  if (!grid) return;

  const events = window.WEDDING_CONFIG.events;
  const visibleEvents = dayFilter === 'all' ? events : events.filter((ev) => ev.dayGroup === dayFilter);
  grid.classList.toggle('is-filtered', dayFilter !== 'all');

  grid.innerHTML = visibleEvents
    .map(
      (ev) => `
      <article class="event-card ${ev.isGrand ? 'is-grand' : ''}" data-tilt="true">
        <div class="event-media-wrap">
          ${buildResponsivePictureHTML(
            ev.image,
            `${ev.name} at ${ev.venue}`,
            '(max-width: 600px) 92vw, (max-width: 1024px) 46vw, 420px',
            'loading="lazy" decoding="async"'
          )}
          <div class="event-media-shade"></div>
          <span class="event-day-badge">${ev.dayBadge}</span>
        </div>
        <div class="event-body">
          <div class="event-title-row">
            <h3 class="event-name">${ev.name}</h3>
          </div>
          <p class="event-sanskrit-tag">${ev.sanskrit}</p>
          <p class="event-desc">${ev.description}</p>
          <div class="event-meta-list">
            <div class="event-meta-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>${ev.dateStr} · <strong>${ev.timeStr}</strong></span>
            </div>
            <div class="event-meta-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>${ev.venue}</span>
            </div>
          </div>
          <div class="event-dress-pill">Attire: ${ev.dressCode}</div>
          <button class="btn-ics-download" type="button" data-event-id="${ev.id}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>Add to Calendar (.ics)</span>
          </button>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('.event-card').forEach((card) => attach3DCardTilt(card, 4));
  grid.querySelectorAll('.btn-ics-download').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ev = events.find((item) => item.id === btn.getAttribute('data-event-id'));
      if (ev) downloadCalendarInvite(ev);
    });
  });
}

function downloadCalendarInvite(ev) {
  const cfg = window.WEDDING_CONFIG;
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Rajputana Wedding//Ananya & Devraj//EN',
    'BEGIN:VEVENT',
    `UID:${ev.id}-${cfg.brideFirst.toLowerCase()}-${cfg.groomFirst.toLowerCase()}@royalwedding.in`,
    `DTSTAMP:20261219T090000Z`,
    `DTSTART;TZID=Asia/Kolkata:${ev.icsStart}`,
    `DTEND;TZID=Asia/Kolkata:${ev.icsEnd}`,
    `SUMMARY:${cfg.brideFirst} & ${cfg.groomFirst} — ${ev.name}`,
    `LOCATION:${ev.venue}`,
    `DESCRIPTION:${ev.description} Attire: ${ev.dressCode}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${cfg.brideFirst}-${cfg.groomFirst}-${ev.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function initEventFilters() {
  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderEvents(pill.getAttribute('data-day'));
    });
  });
}

/* ==========================================================================
   ANIMATED WEDDING COUNTDOWN
   ========================================================================== */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');
  const statusEl = document.getElementById('countdown-celebration-status');
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetTime = new Date(window.WEDDING_CONFIG.muhuratTargetISO).getTime();

  function updateDigit(el, value) {
    const formatted = String(value).padStart(2, '0');
    if (el.textContent !== formatted) {
      el.textContent = formatted;
      el.classList.add('is-ticking');
      setTimeout(() => el.classList.remove('is-ticking'), 240);
    }
  }

  function tick() {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
      updateDigit(daysEl, 0);
      updateDigit(hoursEl, 0);
      updateDigit(minsEl, 0);
      updateDigit(secsEl, 0);
      if (statusEl) {
        statusEl.textContent = 'The Auspicious Muhurat Has Arrived — Shubh Vivah Celebrations Underway in Udaipur!';
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    updateDigit(daysEl, days);
    updateDigit(hoursEl, hours);
    updateDigit(minsEl, minutes);
    updateDigit(secsEl, seconds);
  }

  tick();
  setInterval(tick, 1000);
}

/* ==========================================================================
   GALLERY & LIGHTBOX
   ========================================================================== */
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  const photos = window.WEDDING_CONFIG.gallery;

  grid.innerHTML = photos
    .map(
      (item, idx) => `
      <figure class="gallery-item ${item.wide ? 'is-wide' : ''}" data-gallery-idx="${idx}" tabindex="0" role="button" aria-label="View portrait: ${item.caption}">
        ${buildResponsivePictureHTML(
          item.src,
          item.caption,
          item.wide ? '(max-width: 600px) 92vw, 560px' : '(max-width: 600px) 92vw, (max-width: 820px) 46vw, 380px',
          'loading="lazy" decoding="async"'
        )}
        <figcaption class="gallery-overlay">
          <span class="gallery-tag">${item.tag}</span>
          <p class="gallery-caption">${item.caption}</p>
        </figcaption>
      </figure>
    `
    )
    .join('');

  grid.querySelectorAll('.gallery-item').forEach((card) => {
    attach3DCardTilt(card, 4);
    const idx = Number(card.getAttribute('data-gallery-idx'));
    card.addEventListener('click', () => openLightbox(idx, card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx, card);
      }
    });
  });
}

function openLightbox(idx, triggerEl = null) {
  const modal = document.getElementById('gallery-lightbox');
  const photos = window.WEDDING_CONFIG.gallery;
  if (!modal || !photos.length) return;

  if (triggerEl) appState.lastLightboxTrigger = triggerEl;
  appState.activeLightboxIndex = (idx + photos.length) % photos.length;
  updateLightboxContent();
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lightbox-open');
  document.getElementById('lightbox-close')?.focus({ preventScroll: true });
}

function closeLightbox() {
  const modal = document.getElementById('gallery-lightbox');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lightbox-open');
  if (appState.lastLightboxTrigger) {
    appState.lastLightboxTrigger.focus({ preventScroll: true });
    appState.lastLightboxTrigger = null;
  }
}

function updateLightboxContent() {
  const photos = window.WEDDING_CONFIG.gallery;
  const current = photos[appState.activeLightboxIndex];
  const imgEl = document.getElementById('lightbox-img');
  const capEl = document.getElementById('lightbox-caption');
  const countEl = document.getElementById('lightbox-counter');

  if (imgEl && current) {
    const meta = OPTIMIZED_IMAGE_MAP[current.src];
    imgEl.src = meta ? meta.fullWebp : current.src;
    imgEl.alt = current.caption;
  }
  if (capEl && current) capEl.textContent = current.caption;
  if (countEl) countEl.textContent = `${appState.activeLightboxIndex + 1} / ${photos.length}`;
}

function initLightboxControls() {
  const modal = document.getElementById('gallery-lightbox');
  const swipeStage = document.getElementById('lightbox-swipe-stage');

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => openLightbox(appState.activeLightboxIndex - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => openLightbox(appState.activeLightboxIndex + 1));

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });

  // Touch swipe navigation for mobile photo gallery lightbox
  if (swipeStage) {
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let isSwiping = false;

    swipeStage.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        deltaX = 0;
        isSwiping = true;
        swipeStage.style.transition = 'none';
      },
      { passive: true }
    );

    swipeStage.addEventListener(
      'touchmove',
      (e) => {
        if (!isSwiping || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        if (Math.abs(dx) > Math.abs(dy) * 1.15) {
          deltaX = dx;
          swipeStage.style.transform = `translateX(${Math.max(-90, Math.min(90, dx * 0.45))}px)`;
        }
      },
      { passive: true }
    );

    swipeStage.addEventListener(
      'touchend',
      () => {
        if (!isSwiping) return;
        isSwiping = false;
        swipeStage.style.transition = 'transform 0.22s ease';
        swipeStage.style.transform = '';
        if (Math.abs(deltaX) > 42) {
          if (deltaX < 0) openLightbox(appState.activeLightboxIndex + 1);
          else openLightbox(appState.activeLightboxIndex - 1);
        }
      },
      { passive: true }
    );
  }

  document.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(appState.activeLightboxIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(appState.activeLightboxIndex + 1);
  });
}

/* ==========================================================================
   VENUE DIRECTIONS & COORDINATES COPY
   ========================================================================== */
function initVenueHelpers() {
  const copyBtn = document.getElementById('copy-coords-btn');
  const feedbackEl = document.getElementById('copy-coords-feedback');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const coords = window.WEDDING_CONFIG.venue.coordinatesPlain;
    try {
      await navigator.clipboard.writeText(coords);
      if (feedbackEl) feedbackEl.textContent = `Copied GPS coordinates (${coords}) for The City Palace, Udaipur.`;
    } catch {
      if (feedbackEl) feedbackEl.textContent = `Coordinates: ${coords} (The City Palace, Udaipur)`;
    }
    setTimeout(() => {
      if (feedbackEl) feedbackEl.textContent = '';
    }, 4500);
  });
}

/* ==========================================================================
   FUNCTIONAL RSVP FORM WITH LOCAL PERSISTENCE & ROYAL E-PASS
   ========================================================================== */
function initRSVP() {
  const form = document.getElementById('rsvp-form');
  const confirmation = document.getElementById('rsvp-confirmation');
  const guestsInput = document.getElementById('rsvp-guests');
  const guestCountField = document.getElementById('guest-count-field');
  const ceremoniesBlock = document.getElementById('rsvp-ceremonies-block');
  const dietArrivalBlock = document.getElementById('rsvp-diet-arrival-block');
  const STORAGE_KEY = 'royal_wedding_rsvp_v1';

  if (!form || !confirmation) return;

  // Stepper controls
  document.getElementById('guests-dec')?.addEventListener('click', () => {
    const val = Math.max(1, Number(guestsInput.value) - 1);
    guestsInput.value = val;
  });
  document.getElementById('guests-inc')?.addEventListener('click', () => {
    const val = Math.min(8, Number(guestsInput.value) + 1);
    guestsInput.value = val;
  });

  // Toggle ceremony/diet blocks when declining
  function syncAttendanceFields() {
    const attendance = form.querySelector('input[name="attendance"]:checked')?.value;
    const isAccepting = attendance === 'accept';
    [guestCountField, ceremoniesBlock, dietArrivalBlock].forEach((el) => {
      if (el) el.style.display = isAccepting ? '' : 'none';
    });
  }

  form.querySelectorAll('input[name="attendance"]').forEach((radio) => {
    radio.addEventListener('change', syncAttendanceFields);
  });

  function showConfirmationCard(data) {
    form.hidden = true;
    confirmation.hidden = false;

    document.getElementById('epass-greeting').textContent = `Dhanyavaad, ${data.guestName}`;
    document.getElementById('epass-submessage').textContent =
      data.attendance === 'accept'
        ? `Our royal hospitality team in Udaipur awaits your gracious arrival for ${window.WEDDING_CONFIG.brideFirst} & ${window.WEDDING_CONFIG.groomFirst}'s wedding celebrations.`
        : `We deeply appreciate your warm wishes and blessings from afar for ${window.WEDDING_CONFIG.brideFirst} & ${window.WEDDING_CONFIG.groomFirst}.`;
    document.getElementById('epass-code').textContent = data.passCode;
    document.getElementById('epass-status').textContent =
      data.attendance === 'accept' ? 'Joyfully Attending' : 'Sending Blessings (Unable to Attend)';
    document.getElementById('epass-count').textContent =
      data.attendance === 'accept' ? `${data.guestCount} ${Number(data.guestCount) === 1 ? 'Guest' : 'Guests'}` : 'N/A';
    document.getElementById('epass-diet').textContent = data.attendance === 'accept' ? data.dietary : 'N/A';
    document.getElementById('epass-ceremonies').textContent =
      data.attendance === 'accept'
        ? data.ceremonies.length
          ? data.ceremonies.join(' · ')
          : 'No specific ceremonies ticked'
        : 'Blessings Received';

    const waBtn = document.getElementById('epass-whatsapp-btn');
    if (waBtn) {
      const cfg = window.WEDDING_CONFIG;
      const summaryLines = [
        `Royal Wedding RSVP — ${cfg.brideFirst} & ${cfg.groomFirst}`,
        `Pass Ref: ${data.passCode}`,
        `Guest: ${data.guestName}`,
        `Status: ${data.attendance === 'accept' ? `Joyfully Attending (${data.guestCount})` : 'Sending Blessings'}`,
        data.attendance === 'accept' ? `Ceremonies: ${data.ceremonies.join(', ') || 'TBD'}` : '',
        data.attendance === 'accept' ? `Cuisine: ${data.dietary}` : '',
        data.arrivalNote ? `Arrival: ${data.arrivalNote}` : '',
        data.blessings ? `Blessings: ${data.blessings}` : ''
      ]
        .filter(Boolean)
        .join('\n');
      waBtn.href = `https://wa.me/?text=${encodeURIComponent(summaryLines)}`;
    }
  }

  // Restore saved RSVP if returning guest
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      showConfirmationCard(JSON.parse(saved));
    }
  } catch {
    // Ignore storage access errors
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('rsvp-name');
    const contactInput = document.getElementById('rsvp-contact');
    const errName = document.getElementById('err-name');
    const errContact = document.getElementById('err-contact');
    const submitBtn = document.getElementById('rsvp-submit-btn');
    const submitLabel = document.getElementById('rsvp-submit-label');

    let valid = true;
    errName.textContent = '';
    errContact.textContent = '';

    const guestName = nameInput.value.trim();
    const guestContact = contactInput.value.trim();

    if (guestName.length < 2) {
      errName.textContent = 'Please enter your honoured name(s).';
      nameInput.focus();
      valid = false;
    } else if (guestContact.length < 5) {
      errContact.textContent = 'Please provide a valid email address or mobile number.';
      contactInput.focus();
      valid = false;
    }

    if (!valid) return;

    const attendance = form.querySelector('input[name="attendance"]:checked')?.value || 'accept';
    const selectedCeremonies = Array.from(form.querySelectorAll('input[name="ceremonies"]:checked')).map(
      (cb) => cb.value
    );

    const payload = {
      passCode: `RAJ-2027-${Math.floor(1000 + Math.random() * 9000)}`,
      guestName,
      guestContact,
      attendance,
      guestCount: guestsInput.value,
      ceremonies: selectedCeremonies,
      dietary: document.getElementById('rsvp-diet').value,
      arrivalNote: document.getElementById('rsvp-arrival').value.trim(),
      blessings: document.getElementById('rsvp-blessings').value.trim(),
      submittedAt: new Date().toISOString()
    };

    if (submitBtn && submitLabel) {
      submitBtn.disabled = true;
      submitLabel.textContent = 'SEALING ROYAL E-PASS...';
    }

    setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage quota errors
      }

      if (submitBtn && submitLabel) {
        submitBtn.disabled = false;
        submitLabel.textContent = 'SEAL & CREATE ROYAL E-PASS';
      }
      showConfirmationCard(payload);
      confirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 280);
  });

  document.getElementById('epass-edit-btn')?.addEventListener('click', () => {
    confirmation.hidden = true;
    form.hidden = false;
  });

  document.getElementById('epass-print-btn')?.addEventListener('click', () => {
    window.print();
  });
}

/* ==========================================================================
   ROYAL AMBIENT AUDIO ENGINE (Web Audio Raag Yaman Santoor & Tanpura)
   ========================================================================== */
const RoyalAudio = (() => {
  let ctx = null;
  let masterGain = null;
  let isPlaying = false;
  let isMuted = false;
  let volume = 0.65;
  let melodyTimer = null;
  let droneNodes = [];
  let htmlAudio = null;

  // Raag Yaman Pentatonic/Kalyan scale frequencies around D4 (293.66 Hz)
  const scaleHz = [293.66, 329.63, 369.99, 415.30, 440.0, 493.88, 554.37, 587.33, 659.25];
  const phrasePattern = [0, 2, 4, 6, 7, 6, 4, 2, 1, 2, 4, 3, 2, 0];
  let stepIndex = 0;

  function updateUI() {
    const widget = document.getElementById('music-widget');
    const toggleBtn = document.getElementById('music-toggle-btn');
    const statusText = document.getElementById('music-status-text');
    if (!widget) return;

    widget.classList.toggle('is-playing', isPlaying);
    widget.classList.toggle('is-muted', isMuted);
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(isPlaying));
    if (statusText) {
      statusText.textContent = isPlaying ? (isMuted ? 'Muted' : 'Playing Royal Strings') : 'Paused · Tap to Play';
    }
  }

  function applyVolume() {
    const effectiveVol = isMuted ? 0 : volume;
    if (htmlAudio) {
      htmlAudio.volume = effectiveVol;
    }
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(effectiveVol * 0.42, ctx.currentTime, 0.08);
    }
  }

  function triggerPluck(freq) {
    if (!ctx || !masterGain || !isPlaying) return;
    const now = ctx.currentTime;

    // Warm dual-harmonic santoor string pluck
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(680, now + 2.2);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.14, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0005, now + 2.6);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(env);
    env.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.7);
    osc2.stop(now + 2.7);
  }

  function startSynth() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.001;

      // Subtle palace courtyard stereo-style delay echo
      const delay = ctx.createDelay();
      delay.delayTime.value = 0.36;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.32;
      delay.connect(feedback);
      feedback.connect(delay);

      masterGain.connect(ctx.destination);
      masterGain.connect(delay);
      delay.connect(ctx.destination);
    }

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    // Gentle Tanpura Drone (Sa D3 + Pa A3)
    if (!droneNodes.length) {
      [146.83, 220.0].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const droneGain = ctx.createGain();
        const lpf = ctx.createBiquadFilter();

        osc.type = 'sine';
        osc.frequency.value = freq;
        lpf.type = 'lowpass';
        lpf.frequency.value = 420;
        droneGain.gain.value = idx === 0 ? 0.09 : 0.06;

        osc.connect(lpf);
        lpf.connect(droneGain);
        droneGain.connect(masterGain);
        osc.start();
        droneNodes.push({ osc, droneGain });
      });
    }

    isPlaying = true;
    applyVolume();
    updateUI();

    clearInterval(melodyTimer);
    triggerPluck(scaleHz[phrasePattern[stepIndex]]);
    melodyTimer = setInterval(() => {
      stepIndex = (stepIndex + 1) % phrasePattern.length;
      const jitterNote = Math.random() > 0.78 ? scaleHz[Math.floor(Math.random() * scaleHz.length)] : scaleHz[phrasePattern[stepIndex]];
      triggerPluck(jitterNote);
    }, 950);
  }

  function play() {
    const customUrl = window.WEDDING_CONFIG.music.audioUrl;
    if (customUrl) {
      if (!htmlAudio) {
        htmlAudio = new Audio(customUrl);
        htmlAudio.loop = true;
      }
      htmlAudio.play().then(() => {
        isPlaying = true;
        applyVolume();
        updateUI();
      }).catch(() => {
        startSynth();
      });
      return;
    }
    startSynth();
  }

  function pause() {
    isPlaying = false;
    clearInterval(melodyTimer);
    if (htmlAudio) htmlAudio.pause();
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
    }
    updateUI();
  }

  function toggle() {
    if (isPlaying) pause();
    else play();
  }

  function startOnEnter() {
    if (!isPlaying) play();
  }

  function initControls() {
    document.getElementById('music-toggle-btn')?.addEventListener('click', toggle);
    document.getElementById('music-mute-btn')?.addEventListener('click', () => {
      isMuted = !isMuted;
      applyVolume();
      updateUI();
    });
    document.getElementById('music-volume-slider')?.addEventListener('input', (e) => {
      volume = Number(e.target.value) / 100;
      if (volume > 0 && isMuted) isMuted = false;
      applyVolume();
      updateUI();
    });
    updateUI();
  }

  return { initControls, startOnEnter, toggle };
})();

/* ==========================================================================
   HEADER NAVIGATION, MOBILE SLIDE DRAWER & NATIVE INVITATION SHARING
   ========================================================================== */
function showShareToast(message) {
  const toast = document.getElementById('share-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showShareToast._timer);
  showShareToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 3400);
}

async function shareWeddingInvitation() {
  const cfg = window.WEDDING_CONFIG;
  const shareUrl = window.location.href.split('#')[0];
  const shareTitle = `${cfg.brideFirst} & ${cfg.groomFirst} — Royal Rajputana Wedding Invitation`;
  const shareText = `You are cordially invited to celebrate the royal wedding of ${cfg.brideFullTitle} & ${cfg.groomFullTitle} (${cfg.weddingDateRange} · ${cfg.weddingCity}).`;

  if (navigator.share) {
    try {
      await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }

  try {
    await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
    showShareToast('Invitation link copied for WhatsApp & family sharing');
  } catch {
    showShareToast('Copy the page link from your browser bar to share');
  }
}

function initNavigation() {
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('mobile-nav-backdrop');

  function setDrawerOpen(open) {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle('is-open', open);
    backdrop?.classList.toggle('is-open', open);
    document.body.classList.toggle('drawer-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
  }

  menuBtn?.addEventListener('click', () => {
    const currentlyOpen = drawer.classList.contains('is-open');
    setDrawerOpen(!currentlyOpen);
  });

  backdrop?.addEventListener('click', () => setDrawerOpen(false));

  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.getElementById('drawer-share-btn')?.addEventListener('click', () => {
    setDrawerOpen(false);
    shareWeddingInvitation();
  });

  document.getElementById('drawer-replay-btn')?.addEventListener('click', () => {
    setDrawerOpen(false);
    replayPalaceIntro();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('is-open')) {
      setDrawerOpen(false);
      menuBtn?.focus();
    }
  });

  // Share buttons
  document.getElementById('share-invite-btn')?.addEventListener('click', shareWeddingInvitation);
  document.getElementById('closing-share-btn')?.addEventListener('click', shareWeddingInvitation);

  // Active nav highlight on scroll
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['invitation', 'story', 'events', 'countdown', 'gallery', 'venue', 'rsvp'];

  window.addEventListener(
    'scroll',
    () => {
      appState.lastInteractionAt = Date.now();
      const y = window.scrollY + 140;
      let currentId = '';
      sections.forEach((id) => {
        const sec = document.getElementById(id);
        if (sec && sec.offsetTop <= y) currentId = id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
      });
    },
    { passive: true }
  );
}

/* ==========================================================================
   BOOTSTRAPPING
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Populate all dynamic content from WEDDING_CONFIG
  hydrateConfigContent();
  renderLoveStory();
  renderEvents('all');
  initEventFilters();
  initCountdown();
  renderGallery();
  initLightboxControls();
  initVenueHelpers();
  initRSVP();
  RoyalAudio.initControls();
  initNavigation();

  // 2. Initialize 3D Palace Scene & Door Intro
  Palace3D.init();
  startDoorAutoCountdown();

  // 3. Pointer & Touch Parallax (wakes adaptive mobile 3D frame rate on interaction)
  const ornateCard = document.getElementById('ornate-gold-card');
  window.addEventListener(
    'pointermove',
    (e) => {
      appState.lastInteractionAt = Date.now();
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      appState.pointer.targetX = nx;
      appState.pointer.targetY = ny;

      if (ornateCard && !appState.enteredInvitation && appState.doorsOpened) {
        ornateCard.style.transform = `rotateY(${nx * 8}deg) rotateX(${-ny * 6}deg)`;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'touchstart',
    () => {
      appState.lastInteractionAt = Date.now();
    },
    { passive: true }
  );

  // Subtle touch drag 3D parallax during the palace intro experience
  const introOverlay = document.getElementById('royal-intro');
  introOverlay?.addEventListener(
    'touchmove',
    (e) => {
      if (appState.enteredInvitation || e.touches.length !== 1) return;
      appState.lastInteractionAt = Date.now();
      const nx = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
      const ny = (e.touches[0].clientY / window.innerHeight) * 2 - 1;
      appState.pointer.targetX = nx * 0.7;
      appState.pointer.targetY = ny * 0.7;
      if (ornateCard && appState.doorsOpened) {
        ornateCard.style.transform = `rotateY(${nx * 6}deg) rotateX(${-ny * 4}deg)`;
      }
    },
    { passive: true }
  );

  // Allow tapping anywhere on the closed palace gate backdrop (outside buttons) to open doors on mobile
  introOverlay?.addEventListener('click', (e) => {
    if (!appState.doorsOpened && !e.target.closest('button')) {
      triggerDoorOpening();
    }
  });

  // Hero & Story sticky 3D tilt elements (desktop fine pointer only)
  document.querySelectorAll('[data-tilt="true"]').forEach((el) => attach3DCardTilt(el, 5));

  // 4. Intro Buttons
  document.getElementById('open-doors-btn')?.addEventListener('click', triggerDoorOpening);
  document.getElementById('enter-invitation-btn')?.addEventListener('click', enterWeddingInvitation);
  document.getElementById('intro-skip-btn')?.addEventListener('click', enterWeddingInvitation);
  document.getElementById('replay-intro-btn')?.addEventListener('click', replayPalaceIntro);
  document.getElementById('closing-replay-btn')?.addEventListener('click', replayPalaceIntro);
});

/* =========================================================================
   Códice de Kamura — aplicación
   Monster Hunter Rise: Sunbreak · datos del códice + iconos de Kiranico
   ========================================================================= */
(() => {
  "use strict";

  const D = window.CODEX;
  if (!D) { document.body.innerHTML = "<p style='padding:40px'>Faltan los datos del códice.</p>"; return; }

  /* ------------------------------------------------------------ helpers */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const norm = (s) => (s || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PART = ["Cabeza", "Torso", "Brazos", "Cintura", "Piernas"];
  const EL = ["fuego", "agua", "rayo", "hielo", "dragón"];
  const EL_CAP = { fuego: "Fuego", agua: "Agua", rayo: "Rayo", hielo: "Hielo", "dragón": "Dragón" };
  const pad = (n) => String(n).padStart(2, "0");
  const store = {
    get(k, f) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch { return f; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  /* --------------------------------------------------- arte de respaldo */
  const ART = {
    "Wyvern pájaro": "M9 33C14 16 27 12 33 16L43 19 33 22C35 32 25 37 17 34L8 41M28 18h1",
    "Wyvern volador": "M24 40V22M24 24C18 9 10 8 4 14Q11 16 11 23Q17 20 18 29Q22 26 24 32M24 24C30 9 38 8 44 14Q37 16 37 23Q31 20 30 29Q26 26 24 32",
    "Wyvern bruto": "M6 22Q18 8 42 17L36 23 32 20 28 26 24 21 20 26 15 23M15 23Q17 35 40 32L33 39Q14 42 6 22M17 16h2",
    "Wyvern con colmillos": "M8 14Q24 6 40 14M12 15Q13 30 18 40Q22 28 20 14M36 15Q35 30 30 40Q26 28 28 14",
    "Bestia de colmillos": "M14 38C8 30 14 24 24 24S40 30 34 38Q29 34 24 38Q19 34 14 38M9 22l3-9M19 17l1-10M29 17l-1-10M39 22l-3-9",
    "Dragón anciano": "M24 42Q10 30 16 18Q9 16 7 6Q17 8 21 15H27Q31 8 41 6Q39 16 32 18Q38 30 24 42M19 25l3 2M29 25l-3 2",
    "Leviatán": "M6 36Q14 44 20 32T32 22Q42 20 40 11Q34 5 28 11L36 14M14 30l1-7M24 22l-2-7",
    "Wyvern nadador": "M5 26Q18 10 34 24L44 16V36L34 28Q18 42 5 26M18 17l8-9 3 12M13 23h2",
    "Pez": "M6 24Q18 12 34 24L43 17V31L34 24Q18 36 6 24M13 22h2",
    "Carapaceo": "M11 31Q12 15 24 15T37 31ZM11 31l-6 8M18 31l-3 10M30 31l3 10M37 31l6 8M14 19Q2 18 7 8L13 13M34 19Q46 18 41 8L35 13",
    "Temnocerano": "M24 17a8 9 0 1 0 .1 0M20 22L11 13 5 19M19 27L6 26 4 34M20 32L12 37V44M28 22L37 13 43 19M29 27L42 26 44 34M28 32L36 37V44",
    "Anfibio": "M7 29Q8 17 17 17Q18 9 23 15H27Q30 9 32 17Q41 18 41 29Q24 44 7 29M10 29Q24 35 38 29M18 17h1M30 17h1",
    "Herbívoro": "M14 16Q4 14 6 5Q10 12 18 12M34 16Q44 14 42 5Q38 12 30 12M15 14Q24 8 33 14L28 39Q24 43 20 39ZM19 23h2M27 23h2",
    "Neóptero": "M24 14V40M24 20Q8 4 5 18Q6 28 24 24M24 20Q40 4 43 18Q42 28 24 24M24 27Q10 30 13 39Q20 40 24 30Q28 40 35 39Q38 30 24 27M22 13l-6-7M26 13l6-7",
    "Lyniano": "M15 33Q24 20 33 33Q36 42 24 38Q12 42 15 33M10 24v1M18 15v1M30 15v1M38 24v1",
    "Draco alado": "M4 18Q14 12 24 26Q34 12 44 18Q34 20 32 30L24 26 16 30Q14 20 4 18M24 26v12",
    "Wyvern serpiente": "M10 41C40 42 40 29 24 27S8 14 24 9Q34 6 40 13L32 16L39 21M30 11h1",
  };
  const fallbackSVG = (t) =>
    `<svg class="fallback" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="${ART[t] || "M36 12A17 17 0 1 0 41 27"}"/></svg>`;
  const iconTag = (m, cls = "") =>
    m.icon
      ? `<img class="${cls}" src="${esc(m.icon)}" alt="Icono de ${esc(m.n)}" width="256" height="256" decoding="async" onerror="this.style.visibility='hidden'">`
      : fallbackSVG(m.t);

  /* ------------------------------------------------------------ catálogo */
  const TYPES = [...new Set(D.m.map((m) => m.t))].sort((a, b) => a.localeCompare(b, "es"));
  const WEAK_ORDER = ["fuego", "agua", "rayo", "hielo", "dragón", "veneno", "parálisis", "sueño", "nitro", "plaga", "sangrado"];
  const ALL_STATUS = [...new Set(D.m.flatMap((m) => m.w.split(",").map((s) => s.trim()).filter(Boolean)))];
  const STATUSES = [...WEAK_ORDER.filter((x) => ALL_STATUS.includes(x)), ...ALL_STATUS.filter((x) => !WEAK_ORDER.includes(x))];
  const monBySlug = new Map();
  D.m.forEach((m) => { m.slug = norm(m.n).replace(/[^a-z0-9]+/g, "-"); monBySlug.set(m.slug, m); });
  const monByName = new Map(D.m.map((m) => [m.n, m]));
  const isLarge = (m) => m.l === 1;
  const isElder = (m) => /dragón anciano|demi elder|semi-anciano/i.test(m.t);
  const statusSlug = (s) => norm(s).replace(/[^a-z0-9]+/g, "-");

  const weaponTotal = D.w.reduce((s, w) => s + w.l.length, 0);
  // la fuente contiene filas vacías (conjuntos y piezas sin nombre): no son contenido real
  const SETS = D.a.map((a, i) => ({ a, i })).filter(({ a }) => a.n && a.n.trim());
  const pieceList = (a) => a.p.map((p, j) => ({ p, j })).filter(({ p }) => p[0] && p[0].trim());
  const armorPieceCount = SETS.reduce((s, { a }) => s + pieceList(a).length, 0);
  const rarityOf = (w) => w.d[0][1];
  const statOf = (w, key) => { const f = w.d.find((x) => x[0] === key); return f ? f[1] : ""; };

  /* ------------------------------------------- datos derivados de armas */
  const ELEMENT_KEYS = ["fuego", "agua", "rayo", "hielo", "dragon"];
  const ELEMENT_SKILL = { fuego: "Ataque de fuego", agua: "Ataque de agua", rayo: "Ataque de rayo", hielo: "Ataque de hielo", dragon: "Ataque de draco" };
  const ELEMENTAL_CLASSES = ["Espadas dobles", "Espada y escudo", "Arco", "Hacha cargada", "Glaive insecto"];
  const RAW_CLASSES = ["Gran espada", "Martillo", "Espada larga", "Hacha espada", "Lanza"];
  const RANGED_NAMES = ["Ballesta ligera", "Ballesta pesada", "Arco"];
  const WCLASS_BY_NAME = new Map(D.w.map((w, i) => [w.n, i]));
  const WCLASS = (name) => (WCLASS_BY_NAME.has(name) ? WCLASS_BY_NAME.get(name) : -1);

  function parseWeapon(w) {
    const elementRaw = String(statOf(w, "Elemento") || "");
    const elements = elementRaw.split(",").map((s) => s.trim()).filter(Boolean).map((part) => {
      const bits = part.split(/\s+/);
      return { key: norm(bits[0] || ""), label: bits[0] || "", value: Number(bits[1] || 0) || 0 };
    });
    return {
      rarity: Number(statOf(w, "Rareza") || 0),
      attack: Number(statOf(w, "Ataque") || 0),
      affinity: Number(String(statOf(w, "Afinidad") || "0").replace("%", "")) || 0,
      elementRaw, elements,
      defBonus: Number(statOf(w, "Bonus de defensa") || 0),
      slots: String(statOf(w, "Ranuras") || ""),
      ic: w.ic || "",
    };
  }
  function weaponImgHTML(ic, cls = "", size = 40) {
    if (!ic) return "";
    return `<img class="${cls}" src="${esc(ic)}" alt="" width="${size}" height="${size}" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'">`;
  }
  const MAXR_CACHE = new Map();
  function maxRarityWeaponList(ci) {
    if (MAXR_CACHE.has(ci)) return MAXR_CACHE.get(ci);
    const W = D.w[ci];
    const maxR = Math.max(0, ...W.l.map((w) => Number(rarityOf(w) || 0)));
    const list = W.l.map((w, i) => ({ i, w, ...parseWeapon(w) })).filter((x) => x.rarity === maxR);
    const packed = { maxR, list };
    MAXR_CACHE.set(ci, packed);
    return packed;
  }

  function monsterWeakness(m) {
    const tokens = m.w.split(",").map((s) => s.trim()).filter(Boolean);
    const keys = [...new Set(tokens.map(norm))];
    return {
      tokens,
      elements: keys.filter((k) => ELEMENT_KEYS.includes(k)),
      statuses: keys.filter((k) => !ELEMENT_KEYS.includes(k)),
    };
  }
  const elementWeakValue = (info, weakElements) =>
    info.elements.reduce((s, e) => s + (weakElements.includes(e.key) ? e.value : 0), 0);
  const weaponScore = (info, weakElements, focus) => {
    const ew = elementWeakValue(info, weakElements);
    return focus === "elemental"
      ? info.attack + info.affinity * 0.65 + ew * 1.6
      : info.attack + info.affinity * 0.8 + ew * 0.4;
  };
  function weaponChoices(ci, m, focus) {
    if (ci == null || ci < 0 || !D.w[ci]) return [];
    const weak = monsterWeakness(m).elements;
    const { list } = maxRarityWeaponList(ci);
    let arr = list;
    if (focus === "elemental") arr = arr.filter((x) => elementWeakValue(x, weak) > 0);
    if (!arr.length) return [];
    return [...arr].sort((a, b) =>
      weaponScore(b, weak, focus) - weaponScore(a, weak, focus) || b.attack - a.attack || a.i - b.i);
  }

  /* ----------------------------------------- datos derivados de armaduras */
  const ARMOR_INFO = SETS.map(({ a, i }) => {
    const skills = new Map();
    let def = 0, pieces = 0;
    pieceList(a).forEach(({ p }) => {
      pieces++;
      def += Number(p[1] || 0);
      String(p[4] || "").split(",").map((s) => s.trim()).filter(Boolean).forEach((s) => {
        const cut = s.lastIndexOf(" ");
        if (cut < 0) return;
        const name = s.slice(0, cut).trim();
        const lvl = Number(s.slice(cut + 1));
        if (name && Number.isFinite(lvl)) skills.set(name, (skills.get(name) || 0) + lvl);
      });
    });
    return { a, i, def, pieces, skills };
  });
  const ALL_ARMOR_SKILLS = new Set(ARMOR_INFO.flatMap((x) => [...x.skills.keys()]));

  const BUILD_RAW = {
    "Punto débil": 6, "Ojo crítico": 6, "Potenciador crítico": 6, "Ataque": 5,
    "Contraataque": 4, "Resentimiento": 3, "Poder latente": 3, "Coalescencia": 3,
    "Filoescama afilada": 3, "Artesanía": 2, "Filo de cuchilla": 2, "Afilado rápido": 1,
    "Bendición divina": 2, "Intervalo evasivo": 2, "Pugna": 3, "Afín de sangre": 2,
    "Frenético": 2, "Adrenalina": 2,
  };
  const BUILD_ELEMENT = {
    ...BUILD_RAW, "Elemento crítico": 6, "Aprovechar elemento": 6, "Ráfaga": 5,
    "Constitución": 3, "Gasto resistencia": 2,
  };
  const CLASS_EXTRAS = {
    "Gran espada": { "Tiempo de carga": 3, "Desenfunde veloz": 2 },
    "Espada larga": { "Desenfunde veloz": 4 },
    "Martillo": { "Tiempo de carga": 3, "Aturdir": 3 },
    "Lanza": { "Guardia mejorada": 3, "Bloqueo agresivo": 3 },
    "Lanza pistola": { "Artillería": 4, "Guardia mejorada": 2, "Bloqueo agresivo": 2, "Recarga": 2 },
    "Hacha cargada": { "Tiempo de carga": 2, "Artillería": 2, "Guardia mejorada": 2, "Carga prolongada": 2 },
    "Cornamusa": { "Músico": 5, "Aturdir": 3 },
    "Arco": { "Tiempo de carga": 3, "Tiro extra": 3, "Balística": 2, "Normal/salva+": 2, "Abanico+": 2, "Tiro especial": 2 },
    "Ballesta ligera": { "Balística": 3, "Recarga": 2, "Tiro extra": 2, "Tiro especial": 2, "Normal/salva+": 2, "Abanico+": 2, "Perforante+": 2, "Artillería": 2, "Munición+": 1 },
    "Ballesta pesada": { "Balística": 3, "Recarga": 2, "Tiro extra": 2, "Tiro especial": 2, "Normal/salva+": 2, "Abanico+": 2, "Perforante+": 2, "Artillería": 2, "Munición+": 1 },
    "Espadas dobles": { "Constitución": 3, "Gasto resistencia": 2 },
    "Hacha espada": { "Carga prolongada": 3 },
    "Glaive insecto": { "Carga prolongada": 3 },
  };
  const SIGNATURE_FILTERS = {
    "Arco": ["Tiempo de carga", "Tiro extra", "Balística", "Normal/salva+", "Abanico+", "Tiro especial"],
    "Ballesta ligera": ["Balística", "Recarga", "Tiro extra", "Tiro especial", "Normal/salva+", "Abanico+", "Perforante+", "Artillería"],
    "Ballesta pesada": ["Balística", "Recarga", "Tiro extra", "Tiro especial", "Normal/salva+", "Abanico+", "Perforante+", "Artillería"],
    "Lanza": ["Guardia mejorada", "Bloqueo agresivo"],
    "Lanza pistola": ["Artillería", "Recarga", "Guardia mejorada", "Bloqueo agresivo"],
  };

  /* -------------------------------------------------- manual de la guía */
  const ITEM_CAT_LABEL = { consume: "Consumible", ammo: "Munición", material: "Material", scrap: "Resto", account: "Entrega", antique: "Hogar" };
  const ITEM_CAT_PLURAL = { consume: "Consumibles", ammo: "Munición", material: "Materiales", scrap: "Restos", account: "Entregas", antique: "Hogar" };
  const ITEM_CAT_ORDER = ["consume", "ammo", "material", "scrap", "account", "antique"];
  const ITEM_SOURCE_NOTES = {
    "Poción": "Se vende en el mercado (Kagero en la aldea / Maido en la sala de reunión) y también se fabrica con Hierba.",
    "Antídoto": "Se vende en el mercado y se fabrica con Hierba antídoto.",
    "Herram. para trampas": "Se compra al mercader (Kagero en la aldea / Maido en la sala de reunión).",
    "Bomba tranquilizante": "También se vende en el mercado; se fabrica con Hierba somnífera + Paraliseta.",
    "Red": "Rondine puede vender redes más adelante; también se fabrica con Hiedra + Telaraña.",
  };
  const WEAPON_GUIDES = {
    "Gran espada": {
      glyph: "大剣", level: "Curva media", tags: ["Cortante", "Daño explosivo"],
      intro: "El arma del golpe definitivo: lenta, con el mayor daño por impacto y una coreografía sencilla. Si sabes leer al monstruo, cada carga cuenta.",
      tips: [
        "Carga el ataque y aprovecha ventanas largas; el corte cargado definitivo es tu gran premio.",
        "El placaje durante la carga aguanta golpes y conserva la carga: úsalo para no cancelar.",
        "Envaina a menudo para reposicionarte; moverse y volver a entrar es mejor que fallar un combo largo.",
        "Busca colas y partes duras: el daño por golpe compensa su velocidad.",
      ],
    },
    "Hacha espada": {
      glyph: "斬斧", level: "Curva media", tags: ["Cortante", "Combos y frascos"],
      intro: "Alterna el modo hacha, de más alcance y daño, con el modo espada, más rápido y con frascos. Los frascos añaden explosiones o efectos elementales.",
      tips: [
        "Carga los frascos en modo hacha y descárgalos en modo espada; el corte de descarga es tu remate.",
        "Los combos son largos: aprende a cortar con una evasión o un paso cuando el monstruo se mueva.",
        "Vigila el medidor de frascos y el filo; el modo espada consume ambos.",
        "Carga prolongada alarga el estado potenciado de la espada y encaja muy bien con habilidades ofensivas.",
      ],
    },
    "Espada larga": {
      glyph: "太刀", level: "Curva media", tags: ["Cortante", "Combos fluidos"],
      intro: "Arma de combos fluidos y gran alcance. Su medidor de espíritu sube el daño y los contraataques premian el timing.",
      tips: [
        "Encadena cortes básicos y cortes de espíritu para llenar el medidor; luego gástalo con un corte crítico.",
        "Los cortes desenvainados y los contraataques son tu herramienta para castigar ataques predecibles.",
        "Desenfunde veloz es muy valorado para encadenar golpes y esquivar con seguridad.",
        "Es cómoda para empezar, pero dominar el timing marca la diferencia.",
      ],
    },
    "Espada y escudo": {
      glyph: "片手", level: "Fácil de aprender", tags: ["Cortante", "Contundente", "Versátil"],
      intro: "Rápida y ligera: pega, esquiva y usa objetos sin envainar. Su escudo añade daño contundente y la hace única para curar o capturar en pleno combate.",
      tips: [
        "Puedes usar objetos con el arma desenvainada: perfecta para curarte o lanzar bombas tranquilizantes en una captura.",
        "Alterna cortes con golpes de escudo; el escudo aturde y rompe partes, aunque no corta colas.",
        "Es un arma excelente para elementos y estados por su velocidad de ataque.",
        "No tiene mucho alcance: elige bien tus ventanas y usa los desplazamientos para acercarte.",
      ],
    },
    "Espadas dobles": {
      glyph: "双剣", level: "Curva media", tags: ["Cortante", "Elemental y estados"],
      intro: "La velocidad hecha arma: decenas de cortes y un modo demoníaco que dispara el daño a cambio de estamina. Brilla con elementos y estados.",
      tips: [
        "El modo demoníaco desbloquea combos y la danza demoníaca; vigila la estamina y sal con una evasión.",
        "Constitución y Gasto resistencia, junto a bebidas adecuadas, te permiten mantener la presión.",
        "Los muchos golpes hacen que el daño elemental y los estados sean muy rentables.",
        "Tienes que estar pegado al monstruo: elige ventanas seguras y no te encierres en combos largos.",
      ],
    },
    "Martillo": {
      glyph: "槌", level: "Fácil de aprender", tags: ["Contundente", "Aturdir"],
      intro: "Golpes cargados que aturden y rompen cabezas. A pesar de su tamaño, te permite moverte mientras cargas.",
      tips: [
        "Concéntrate en la cabeza para aturdir; las cargas y los golpes pesados son tu daño principal.",
        "Cargar mientras te desplazas te da flexibilidad y el ataque tras moverte ayuda a conectar.",
        "Aturdir y Tiempo de carga son aliados naturales de esta clase.",
        "No te obsesiones con la cabeza si es peligrosa: también puedes romper otras partes.",
      ],
    },
    "Cornamusa": {
      glyph: "笛", level: "Curva media", tags: ["Contundente", "Apoyo con melodías"],
      intro: "Un martillo con canciones: aturde, rompe partes y da buffs al equipo. En Rise puedes moverte mientras tocas, así que no hace falta quedarte quieto.",
      tips: [
        "Aprende dos o tres melodías clave para tu grupo en lugar de intentar mantener todas.",
        "Músico acelera las actuaciones y aumenta el daño de las ondas de sonido; es una habilidad muy recomendable.",
        "Aturdir refuerza tu faceta de control; Punto débil y los críticos mejoran el daño.",
        "Puedes atacar y tocar melodías sobre la marcha: aprovéchalo para no perder ritmo.",
      ],
    },
    "Lanza": {
      glyph: "槍", level: "Curva media", tags: ["Cortante", "Guardia y contraataque"],
      intro: "La reina de la defensa: guarda, contraataca y estoca sin descanso. Con la guardia y los pasos bien usados, es mucho más ágil de lo que parece.",
      tips: [
        "Muchas veces es mejor aguantar con la guardia y responder que esquivar; aprende a usar el contraataque.",
        "La carga y las estocadas te acercan; el ataque ascendente te ayuda con las partes altas.",
        "Las habilidades de guardia (Guardia mejorada, Bloqueo agresivo) son muy útiles si te gusta el juego defensivo.",
        "Tómatelo con calma: la lanza premia la paciencia y los contraataques bien medidos.",
      ],
    },
    "Lanza pistola": {
      glyph: "銃槍", level: "Curva media", tags: ["Cortante", "Proyectiles y explosiones"],
      intro: "Una lanza con cañón: combina estocadas, disparos y el fuego de wyvern. Los tipos de proyectil (normal, largo y amplio) cambian mucho el estilo, aunque el códice no registra ese dato.",
      tips: [
        "Alterna estocadas y disparos; la recarga y la gestión de proyectiles marcan el ritmo.",
        "El fuego de wyvern es una bomba de daño con recarga larga: úsalo en ventanas seguras.",
        "Tiene guardia: puedes jugar defensivo o agresivo según las habilidades que lleves.",
        "Los disparos añaden daño de fuego que no depende del filo como los cortes.",
      ],
    },
    "Ballesta ligera": {
      glyph: "軽弩", level: "Curva media", tags: ["Disparo", "Movilidad"],
      intro: "Ballesta ágil: dispara, recarga y muévete. Las municiones de estado y los disparos rápidos la hacen muy versátil.",
      tips: [
        "Elige la munición según el monstruo: normal para daño general, perforante para cuerpos largos, abanico a corta distancia.",
        "Las municiones de estado (veneno, parálisis, sueño) son muy útiles para apoyar al equipo.",
        "Recarga en los huecos y no te quedes sin munición; Balística, Recarga y Tiro extra mejoran la comodidad.",
        "El elemento depende de la munición: el códice muestra ataque y afinidad del arma, no su munición.",
      ],
    },
    "Ballesta pesada": {
      glyph: "重弩", level: "Curva media", tags: ["Disparo", "Daño máximo"],
      intro: "Mucho poder de fuego a cambio de movilidad. Es ideal para hacer daño sostenido desde una posición segura.",
      tips: [
        "Colócate a distancia y administra bien la munición; recargar cuesta tiempo.",
        "Aprende el modo especial de tu ballesta y úsalo cuando el monstruo esté controlado.",
        "No tienes la movilidad de la ligera: elige tus tiros y no te encierres.",
        "Balística, Recarga y las municiones adecuadas son clave para que el daño no se desperdicie.",
      ],
    },
    "Hacha cargada": {
      glyph: "盾斧", level: "Avanzado", tags: ["Cortante", "Contundente", "Frascos"],
      intro: "Espada y escudo que se transforman en hacha. Cargas energía en los frascos y la descargas en estallidos; es de las armas con más techo y más cosas que gestionar.",
      tips: [
        "Gestiona los frascos: carga en espada, almacena y descarga en hacha.",
        "El tipo de frasco importa: impacto aporta aturdimiento y elemento aporta daño elemental.",
        "Practica las guardias y los contraataques: el hacha cargada castiga mucho si fallas.",
        "Aprende primero un combo fiable y añade el resto poco a poco.",
      ],
    },
    "Glaive insecto": {
      glyph: "虫棍", level: "Curva media", tags: ["Cortante", "Movilidad aérea"],
      intro: "Lanza y compañero insecto. El insecto extrae esencias del monstruo que te potencian y los saltos te dan una movilidad única.",
      tips: [
        "Envía al insecto al monstruo y recoge esencias al empezar; mantenlas activas durante el combate.",
        "Los saltos y ataques aéreos te permiten alcanzar partes altas y esquivar barridos.",
        "Puedes marcar al monstruo para que el insecto ataque solo; aprovéchalo entre combos.",
        "Es un arma muy móvil: no te quedes plantado y renueva las esencias cuando caduquen.",
      ],
    },
    "Arco": {
      glyph: "弓", level: "Curva media", tags: ["Disparo", "Elemental"],
      intro: "Disparo cargado a distancia con gran daño elemental. Tienes que gestionar estamina, distancia crítica y el tipo de disparo de cada arco.",
      tips: [
        "Mantén la distancia crítica y apunta a zonas débiles; los disparos cargados escalan con el nivel de carga.",
        "Cada arco tiene un tipo de disparo (rápido, abanico o perforante) y revestimientos; el códice no registra esos datos, revísalos en su ficha.",
        "Constitución y Gasto resistencia te ayudan a no quedarte sin estamina.",
        "No es un arma de aguantar golpes: dispara, esquiva y vuelve a cargar.",
      ],
    },
  };

  /* -------------------------------------------------------- navegación */
  const VIEWS = ["bestiario", "caza", "armas", "armaduras", "equipo", "estadisticas", "galeria", "creditos"];
  const TITLES = {
    bestiario: "Bestiario", caza: "Guía de caza", armas: "Árboles de armas", armaduras: "Armería",
    equipo: "Mi equipo", estadisticas: "Estadísticas", galeria: "Galería", creditos: "Créditos",
  };
  function go(view, opts = {}) {
    const v = VIEWS.includes(view) ? view : "bestiario";
    $$(".view").forEach((el) => el.classList.toggle("active", el.id === "v-" + v));
    $$(".tab").forEach((t) => t.setAttribute("aria-selected", String(t.dataset.view === v)));
    document.title = TITLES[v] + " · Códice de Kamura";
    if (location.hash.slice(1) !== v) history.replaceState(null, "", "#" + v);
    window.scrollTo({ top: 0, behavior: opts.smooth ? "smooth" : "auto" });
    RENDER[v]();
  }

  const RENDER = {};

  /* ======================================================================
     BESTIARIO
     ====================================================================== */
  RENDER.bestiario = () => {
    const v = $("#v-bestiario");
    if (v.dataset.ready) return;
    v.dataset.ready = "1";
    v.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">獣図鑑</span><h2>Bestiario de Kamura</h2></div>
        <p>Los ${D.m.length} monstruos de <em>Rise</em> y <em>Sunbreak</em>: ${D.m.filter(isLarge).length} grandes y
        ${D.m.filter((m) => !isLarge(m)).length} pequeños. Filtra por especie, tamaño o debilidad y toca una ficha para ver el detalle.</p>
      </div>
      <div class="panel filters" role="search">
        <label class="grow">Buscar monstruo
          <input id="b-q" type="search" placeholder="Aknosom, Almudron, Tigrex…" autocomplete="off" spellcheck="false">
        </label>
        <label>Tamaño
          <select id="b-size"><option value="">Todos</option><option value="1">Grandes</option><option value="0">Pequeños</option></select>
        </label>
        <label>Especie
          <select id="b-type"><option value="">Todas</option>${TYPES.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join("")}</select>
        </label>
        <label>Debilidad
          <select id="b-weak"><option value="">Cualquiera</option>${STATUSES.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("")}</select>
        </label>
        <label>Elemento que inflige
          <select id="b-el"><option value="">Cualquiera</option>${EL.map((e) => `<option value="${e}">${EL_CAP[e]}</option>`).join("")}</select>
        </label>
        <label>Ordenar por
          <select id="b-sort"><option value="name">Nombre</option><option value="type">Especie</option><option value="size">Tamaño</option></select>
        </label>
        <button class="btn ghost clear" id="b-clear" type="button">Limpiar</button>
      </div>
      <p class="count" id="b-count" aria-live="polite"></p>
      <div class="monster-grid" id="b-grid"></div>`;
    const q = $("#b-q"), size = $("#b-size"), type = $("#b-type"), weak = $("#b-weak"), el = $("#b-el"), sort = $("#b-sort");
    const state = { q: "", size: "", type: "", weak: "", el: "", sort: "name" };
    const draw = () => {
      let list = D.m.filter((m) => {
        if (state.q && !norm(m.n + " " + (m.en || "") + " " + m.t).includes(norm(state.q))) return false;
        if (state.size && String(m.l) !== state.size) return false;
        if (state.type && m.t !== state.type) return false;
        if (state.weak && !m.w.split(",").map((s) => s.trim()).includes(state.weak)) return false;
        if (state.el && norm(m.e).split(",").map((s) => s.trim()).indexOf(state.el) < 0) return false;
        return true;
      });
      list.sort((a, b) =>
        state.sort === "type" ? (a.t.localeCompare(b.t, "es") || a.n.localeCompare(b.n, "es"))
          : state.sort === "size" ? (b.l - a.l || a.n.localeCompare(b.n, "es"))
            : a.n.localeCompare(b.n, "es"));
      $("#b-count").innerHTML = `<b>${list.length}</b> monstruo${list.length === 1 ? "" : "s"} · <b>${list.filter(isLarge).length}</b> grandes · <b>${list.filter((m) => !isLarge(m)).length}</b> pequeños`;
      $("#b-grid").innerHTML = list.length ? list.map((m) => `
        <button class="mcard" data-slug="${m.slug}" type="button" aria-label="Ver ${esc(m.n)}">
          <div class="art">${iconTag(m)}
            <span class="badge ${isElder(m) ? "elder" : isLarge(m) ? "" : "small"}">${isElder(m) ? "Anc." : isLarge(m) ? "Grande" : "Pequeño"}</span>
          </div>
          <div class="body">
            <span class="name">${esc(m.n)}</span>
            <span class="kind">${esc(m.t)}</span>
            <span class="chips weak">${m.w.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3).map((s) => `<span class="chip el el-${statusSlug(s)}">${esc(s)}</span>`).join("") || '<span class="chip">sin debilidades</span>'}</span>
          </div>
        </button>`).join("") : `<div class="empty">Ningún monstruo coincide con los filtros.</div>`;
    };
    const sync = () => { state.q = q.value.trim(); state.size = size.value; state.type = type.value; state.weak = weak.value; state.el = el.value; state.sort = sort.value; draw(); };
    [q, size, type, weak, el, sort].forEach((n) => n.addEventListener("input", sync));
    $("#b-clear").addEventListener("click", () => { q.value = size.value = type.value = weak.value = el.value = ""; sort.value = "name"; sync(); q.focus(); });
    $("#b-grid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-slug]");
      if (b) openMonster(b.dataset.slug);
    });
    draw();
  };

  function openMonster(slug) {
    const m = monBySlug.get(slug);
    if (!m) return;
    const body = `
      <button class="btn solid close" data-close aria-label="Cerrar ficha">✕</button>
      <div class="mhead">
        ${m.icon ? `<img src="${esc(m.icon)}" alt="Icono de ${esc(m.n)}">` : `<div>${fallbackSVG(m.t)}</div>`}
        <div>
          <span class="chip ${isElder(m) ? "el" : ""}" style="margin-bottom:6px">${isElder(m) ? "Dragón anciano" : isLarge(m) ? "Monstruo grande" : "Monstruo pequeño"}</span>
          <h3>${esc(m.n)}</h3>
          <div class="kind">${esc(m.t)}${m.en && norm(m.en) !== norm(m.n) ? ` · <span lang="en">${esc(m.en)}</span>` : ""}</div>
          <div class="kind" style="font-size:.72rem;margin-top:4px">Icono: © Capcom · vía Kiranico</div>
        </div>
      </div>
      <div class="mbody">
        <div class="stats">
          <div class="stat"><span class="k">Tamaño</span><span class="v">${isLarge(m) ? "Grande" : "Pequeño"}</span></div>
          <div class="stat"><span class="k">Especie</span><span class="v">${esc(m.t)}</span></div>
        </div>
        <div class="rows">
          <div class="row"><span class="k">Débil a</span><span>${m.w.split(",").map((s) => s.trim()).filter(Boolean).map((s) => `<span class="chip el el-${statusSlug(s)}">${esc(s)}</span>`).join(" ") || "Sin datos"}</span></div>
          <div class="row"><span class="k">Elemento que inflige</span><span>${esc(m.e || "Ninguno")}</span></div>
          <div class="row"><span class="k">Estados que causa</span><span>${esc(m.a || "Ninguno")}</span></div>
        </div>
        <p class="note">Las debilidades, zonas y materiales cambian según el rango de la misión. Consulta la ficha de Kiranico para el desglose por rango y parte del cuerpo.</p>
        <div class="filters" style="padding:0;margin:0">
          ${m.kiranico ? `<a class="btn solid" href="${esc(m.kiranico)}" target="_blank" rel="noopener">Ficha en Kiranico ↗</a>` : ""}
          <a class="btn" href="https://monsterhunter.fandom.com/es/wiki/Especial:Buscar?query=${encodeURIComponent(m.en || m.n)}" target="_blank" rel="noopener">Wiki ↗</a>
          <button class="btn" data-open-guide="${m.slug}" type="button">Arma y build recomendadas</button>
        </div>
      </div>`;
    openModal(body);
    const guideBtn = modal.querySelector("[data-open-guide]");
    if (guideBtn) {
      guideBtn.addEventListener("click", () => {
        modal.close();
        guideChooseMonster(slug);
        guideTab = "monstruo";
        const gq = $("#g-q");
        if (gq) gq.value = "";
        go("caza", { smooth: true });
      });
    }
  }

  /* ======================================================================
     GUÍA DE CAZA: mejor arma y build por monstruo
     ====================================================================== */
  let guideSel = null;
  let guideClass = null;
  let guideFocus = null;
  let guideTab = "monstruo";
  let weaponGuideCi = 0;
  let guia = null;
  let guiaLoading = null;
  const objState = { q: "", cat: "all", limit: 48 };
  const craftState = { q: "", tab: "recetas", limit: 40 };
  const srcState = { q: "", filter: "all", limit: 50 };
  const decoState = { q: "", slot: "all", limit: 40 };
  const reqState = { q: "", limit: 24 };
  const dangoState = { q: "", tab: "dangos", limit: 24 };
  const awardState = { q: "", filter: "all", limit: 24 };
  const savedAwardDone = store.get("codice.logros", []);
  let awardDone = new Set(Array.isArray(savedAwardDone) ? savedAwardDone.map(Number).filter(Number.isFinite) : []);

  function topGuidePicks(m) {
    const picks = { elemental: null, raw: null, ranged: null };
    for (const name of ELEMENTAL_CLASSES) {
      const ci = WCLASS(name);
      if (ci < 0) continue;
      const list = weaponChoices(ci, m, "elemental");
      if (list.length) { picks.elemental = { ci, focus: "elemental", list, top: list[0] }; break; }
    }
    for (const name of RAW_CLASSES) {
      const ci = WCLASS(name);
      if (ci < 0) continue;
      const list = weaponChoices(ci, m, "raw");
      if (list.length) { picks.raw = { ci, focus: "raw", list, top: list[0] }; break; }
    }
    const bow = WCLASS("Arco");
    if (bow >= 0) {
      const list = weaponChoices(bow, m, "elemental");
      const dup = picks.elemental && picks.elemental.ci === bow && picks.elemental.top && picks.elemental.top.i === list[0]?.i;
      if (list.length && !dup) picks.ranged = { ci: bow, focus: "elemental", list, top: list[0] };
    }
    if (!picks.ranged) {
      for (const name of RANGED_NAMES) {
        const ci = WCLASS(name);
        if (ci < 0) continue;
        const list = weaponChoices(ci, m, "raw");
        if (list.length) { picks.ranged = { ci, focus: "raw", list, top: list[0] }; break; }
      }
    }
    return picks;
  }

  function guideChooseMonster(slug) {
    if (!monBySlug.has(slug)) return;
    guideSel = slug;
    const m = monBySlug.get(slug);
    const picks = topGuidePicks(m);
    const def = picks.elemental || picks.raw || picks.ranged;
    if (def) { guideClass = def.ci; guideFocus = def.focus; }
    else { guideClass = 0; guideFocus = "raw"; }
    if (guideFocus === "elemental" && !weaponChoices(guideClass, m, "elemental").length) guideFocus = "raw";
  }

  function buildWeights(ci, focus, m, topInfo) {
    const weights = { ...(focus === "elemental" ? BUILD_ELEMENT : BUILD_RAW) };
    if (focus === "elemental" && topInfo) {
      const weak = monsterWeakness(m).elements;
      const matched = topInfo.elements.filter((e) => weak.includes(e.key)).sort((a, b) => b.value - a.value);
      const el = matched[0] ? matched[0].key : (topInfo.elements[0] && topInfo.elements[0].key);
      if (el && ELEMENT_SKILL[el]) weights[ELEMENT_SKILL[el]] = (weights[ELEMENT_SKILL[el]] || 0) + 12;
    }
    const extras = CLASS_EXTRAS[D.w[ci]?.n] || {};
    Object.entries(extras).forEach(([k, w]) => { weights[k] = (weights[k] || 0) + w; });
    return weights;
  }

  function armorBuilds(weights, className) {
    const scoreOf = (x) => {
      let score = 0;
      x.skills.forEach((lvl, name) => { score += lvl * (weights[name] || 0); });
      return score;
    };
    const sortFn = (a, b) => scoreOf(b) - scoreOf(a) || b.def - a.def || a.a.n.localeCompare(b.a.n, "es");
    let pool = ARMOR_INFO;
    const signature = SIGNATURE_FILTERS[className];
    if (signature) {
      const filtered = pool.filter((x) => signature.some((skill) => x.skills.has(skill)));
      if (filtered.length) pool = filtered;
    }
    let ranked = pool.filter((x) => x.pieces >= 4).sort(sortFn);
    if (!ranked.length) ranked = [...pool].sort(sortFn);
    if (!ranked.length) ranked = [...ARMOR_INFO].sort(sortFn);
    const seen = new Set();
    const out = [];
    for (const x of ranked) {
      const sig = x.a.n + "|" + JSON.stringify([...x.skills.entries()].sort());
      if (seen.has(sig)) continue;
      seen.add(sig);
      out.push(x);
      if (out.length >= 3) break;
    }
    return out;
  }

  function guideWeaponState(m) {
    if (guideClass == null || guideClass < 0 || guideClass >= D.w.length) guideClass = 0;
    let focus = guideFocus === "elemental" ? "elemental" : "raw";
    let list = weaponChoices(guideClass, m, focus);
    if (!list.length && focus === "elemental") {
      guideFocus = focus = "raw";
      list = weaponChoices(guideClass, m, "raw");
    }
    if (!list.length) {
      const fallback = topGuidePicks(m).raw || topGuidePicks(m).ranged;
      if (fallback) { guideClass = fallback.ci; guideFocus = focus = fallback.focus; list = fallback.list; }
    }
    return { ci: guideClass, focus, list, top: list[0] || null, weak: monsterWeakness(m) };
  }

  function renderGuideList() {
    const box = $("#g-list");
    if (!box) return;
    const q = norm($("#g-q")?.value || "");
    const sorted = [...D.m].sort((a, b) => a.n.localeCompare(b.n, "es"));
    const match = (m) => !q || norm(m.n + " " + (m.en || "") + " " + m.t).includes(q);
    const row = (m) => `<button class="gmon" data-gslug="${m.slug}" type="button" role="option" aria-selected="${m.slug === guideSel}">
      ${m.icon ? `<img src="${esc(m.icon)}" alt="" width="256" height="256" loading="lazy">` : fallbackSVG(m.t)}
      <span class="gmon-txt"><b>${esc(m.n)}</b><small>${esc(m.t)}${isLarge(m) ? "" : " · pequeño"}</small></span>
    </button>`;
    const large = sorted.filter(isLarge).filter(match);
    const small = sorted.filter((m) => !isLarge(m)).filter(match);
    const chunks = [];
    if (large.length) chunks.push(large.map(row).join(""));
    if (small.length) chunks.push(`<div class="g-sep">Monstruos pequeños</div>${small.map(row).join("")}`);
    if (!chunks.length) chunks.push(`<div class="empty" style="padding:24px 10px">Sin resultados</div>`);
    box.innerHTML = chunks.join("");
  }

  function renderGuideHead(m) {
    const tokens = m.w.split(",").map((s) => s.trim()).filter(Boolean);
    $("#g-head").innerHTML = `<div class="panel pad guide-head">
      <div class="guide-icon">${m.icon ? `<img src="${esc(m.icon)}" alt="Icono de ${esc(m.n)}" width="256" height="256">` : fallbackSVG(m.t)}</div>
      <div class="guide-head-main">
        <div class="chips">
          <span class="chip ${isElder(m) ? "on" : ""}">${isElder(m) ? "Dragón anciano" : isLarge(m) ? "Monstruo grande" : "Monstruo pequeño"}</span>
          <span class="chip">${esc(m.t)}</span>
        </div>
        <h3>${esc(m.n)}</h3>
        <div class="kind">${m.en && norm(m.en) !== norm(m.n) ? `<span lang="en">${esc(m.en)}</span> · ` : ""}Icono © Capcom</div>
        <div class="chips" style="margin-top:10px">${tokens.length ? tokens.map((s) => `<span class="chip el el-${statusSlug(s)}">${esc(s)}</span>`).join("") : '<span class="chip">Sin debilidades registradas</span>'}</div>
      </div>
      <button class="btn" type="button" data-g-open-monster="${m.slug}">Ficha completa</button>
    </div>`;
  }

  function renderGuideWeapons(m) {
    const picks = topGuidePicks(m);
    const state = guideWeaponState(m);
    const weakElems = state.weak.elements;
    const pickDefs = [
      { key: "elemental", label: "Elemental" },
      { key: "raw", label: "Daño puro" },
      { key: "ranged", label: "A distancia" },
    ].filter((x) => picks[x.key]);
    const pickCards = pickDefs.map(({ key, label }) => {
      const p = picks[key];
      const info = p.top;
      const matched = info.elements.filter((e) => weakElems.includes(e.key)).map((e) => e.label);
      const why = key === "elemental"
        ? `Aprovecha ${matched.length ? matched.join(" / ") : "la debilidad elemental"}`
        : key === "ranged"
          ? (p.focus === "elemental" ? "Arco elemental contra sus puntos débiles" : "Daño a distancia sin depender del elemento")
          : `Mejor ataque y afinidad de ${D.w[p.ci].n}`;
      const on = p.ci === state.ci && p.focus === state.focus;
      return `<button class="pick ${on ? "on" : ""}" data-pick="${key}" type="button" aria-pressed="${on}">
        <span class="pick-head">${weaponImgHTML(info.ic, "pick-wimg", 44)}<span class="pick-meta"><span class="pick-kicker">${label}</span><span class="pick-class">${esc(D.w[p.ci].n)}</span></span></span>
        <b>${esc(info.w.n)}</b>
        <span class="pick-stats">Ata ${info.attack}${info.affinity ? ` · Afi ${info.affinity}%` : ""} · ${esc(info.elementRaw || "sin elemento")}</span>
        <span class="pick-why">${esc(why)}</span>
      </button>`;
    }).join("");

    const focusOptions = `${weakElems.length ? `<option value="elemental" ${state.focus === "elemental" ? "selected" : ""}>Debilidad elemental</option>` : ""}
      <option value="raw" ${state.focus === "raw" ? "selected" : ""}>Daño puro</option>`;
    const classOptions = D.w.map((w, i) => `<option value="${i}" ${i === state.ci ? "selected" : ""}>${esc(w.n)}</option>`).join("");

    let detail = `<div class="empty" style="padding:24px">Sin datos de armas para esta combinación.</div>`;
    if (state.top) {
      const info = state.top;
      const matched = info.elements.filter((e) => weakElems.includes(e.key)).map((e) => e.label);
      const why = state.focus === "elemental"
        ? `Aprovecha la debilidad a ${matched.join(" / ") || "los elementos del monstruo"} de ${m.n}.`
        : `Mejor combinación de ataque y afinidad de ${D.w[state.ci].n} sin depender del elemento.`;
      const alts = state.list.slice(1, 4).map((x) => `<button class="altw" data-open-weapon="${state.ci}:${x.i}" type="button">
        ${weaponImgHTML(x.ic, "alt-ico", 28)}
        <span><b>${esc(x.w.n)}</b><small>${esc(x.elementRaw || "sin elemento")} · Ata ${x.attack}${x.affinity ? ` · Afi ${x.affinity}%` : ""}</small></span>
        <span>Ver ↗</span>
      </button>`).join("");
      detail = `<div class="wdetail">
        <div class="wdetail-head">
          ${weaponImgHTML(info.ic, "wdetail-ico", 64)}
          <div>
            <div class="w-kicker">
              <span class="chip">${esc(D.w[state.ci].n)}</span>
              <span class="chip el el-${statusSlug((info.elements[0] && info.elements[0].label) || "sin-elemento")}">${esc(info.elementRaw || "Sin elemento")}</span>
              <span class="chip">Rareza ${info.rarity}</span>
            </div>
            <h4>${esc(info.w.n)}</h4>
          </div>
        </div>
        <p class="g-sub">${esc(why)}</p>
        <div class="mini-stats">
          <div class="stat"><span class="k">Ataque</span><span class="v">${info.attack}</span></div>
          <div class="stat"><span class="k">Afinidad</span><span class="v">${info.affinity}%</span></div>
          <div class="stat"><span class="k">Elemento / estado</span><span class="v">${esc(info.elementRaw || "Ninguno")}</span></div>
          <div class="stat"><span class="k">Ranuras</span><span class="v">${esc(info.slots || "—")}</span></div>
          ${info.defBonus ? `<div class="stat"><span class="k">Bonus de defensa</span><span class="v">+${info.defBonus}</span></div>` : ""}
        </div>
        <div class="filters" style="padding:0;margin:0">
          <button class="btn solid" type="button" data-open-weapon="${state.ci}:${info.i}">Ver ficha del arma</button>
          <a class="btn" href="https://mhrise.kiranico.com/es/data/weapons?view=${state.ci}" target="_blank" rel="noopener">Kiranico ↗</a>
        </div>
        ${alts ? `<div class="alts-title">Otras opciones de ${esc(D.w[state.ci].n)}</div>${alts}` : ""}
      </div>`;
    }

    $("#g-weapons").innerHTML = `
      <h3 class="g-h">Mejor arma</h3>
      <p class="g-sub">Tres enfoques según tu estilo. La clase de la recomendación elemental es orientativa: cambia la clase y el enfoque abajo para ver la mejor arma de esa categoría contra este monstruo.</p>
      <div class="picks">${pickCards}</div>
      <div class="filters" style="padding:0;margin:4px 0 12px">
        <label>Clase de arma<select id="g-class">${classOptions}</select></label>
        <label>Enfoque<select id="g-focus">${focusOptions}</select></label>
      </div>
      ${detail}`;
  }

  function renderGuideBuild(m) {
    const state = guideWeaponState(m);
    const weights = buildWeights(state.ci, state.focus, m, state.top);
    const sets = armorBuilds(weights, D.w[state.ci].n);
    const keySkills = Object.entries(weights).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "es")).slice(0, 10);
    const equippedAll = equip.length === 5 && equip.every(Boolean);
    const equipSetName = equippedAll && equip.every((p) => p.set === equip[0].set) ? equip[0].set : null;
    const cards = sets.map((x, k) => {
      const skillChips = [...x.skills.entries()]
        .sort((a, b) => (weights[b[0]] || 0) - (weights[a[0]] || 0) || a[0].localeCompare(b[0], "es"))
        .map(([name, lvl]) => `<span class="chip ${weights[name] ? "prio" : ""}">${esc(name)} ${lvl}</span>`).join("");
      const isEquipped = !!equipSetName && equipSetName === x.a.n;
      return `<article class="buildset ${k === 0 ? "best" : ""}">
        <div class="bs-head">
          <div><span class="bs-badge">${k === 0 ? "Recomendado" : `Opción ${k + 1}`}</span><b class="bs-name">${esc(x.a.n)}</b></div>
          <span class="bs-meta">${esc(x.a.r)} · defensa ${x.def} · ${x.pieces}/5 piezas</span>
        </div>
        <div class="chips">${skillChips}</div>
        <div class="bs-actions">
          <span class="bs-note">${k === 0 ? "Mayor sinergia con las habilidades clave." : "Alternativa con otro reparto de habilidades."}</span>
          <button class="btn ${k === 0 ? "solid" : ""}" type="button" data-g-equip="${x.i}" ${isEquipped ? "disabled" : ""}>${isEquipped ? "Equipada ✓" : "Equipar en Mi equipo"}</button>
        </div>
      </article>`;
    }).join("");
    $("#g-build").innerHTML = `
      <h3 class="g-h">Build de armadura recomendada</h3>
      <p class="g-sub">Conjuntos completos del códice ordenados por su sinergia con <b>${esc(D.w[state.ci].n)}</b> en enfoque <b>${state.focus === "elemental" ? "elemental" : "de daño puro"}</b>.</p>
      <div class="g-sub" style="margin-bottom:6px">Habilidades clave para este enfoque</div>
      <div class="chips" style="margin-bottom:14px">${keySkills.map(([name]) => `<span class="chip on">${esc(name)}</span>`).join("")}</div>
      <div class="buildsets">${cards}</div>
      <p class="note">Son puntos de partida: los mejores conjuntos mezclan piezas y decoraciones. Pulsa «Equipar en Mi equipo» para cargar el conjunto en el simulador y ver la suma real de habilidades.</p>`;
  }

  function renderGuideTips(m) {
    const elements = m.e.split(",").map((s) => s.trim()).filter(Boolean);
    const ailments = m.a.split(",").map((s) => s.trim()).filter(Boolean);
    const suggested = new Set();
    const addSkill = (s) => { if (ALL_ARMOR_SKILLS.has(s)) suggested.add(s); };
    const elementHint = { fuego: "Antifuego", agua: "Antiagua", rayo: "Antirrayo", hielo: "Antihielo", dragon: "Antidraco" };
    elements.forEach((el) => addSkill(elementHint[norm(el)]));
    const ailmentHints = [
      [/fuego/, "Antifuego"], [/agua/, "Antiagua"], [/rayo/, "Antirrayo"], [/hielo/, "Antihielo"], [/drag[oó]n/, "Antidraco"],
      [/veneno/, "Antiveneno"], [/par[aá]lisis/, "Antiparálisis"], [/sue[nñ]o/, "Antisueño"], [/aturd/, "Antiaturdimiento"],
      [/plaga/, "Antiplagas"], [/nitro/, "Antinitro"], [/fango|barro/, "Antifango"], [/burbuja/, "Danza burbujeante"],
    ];
    ailments.forEach((a) => ailmentHints.forEach(([re, skill]) => { if (re.test(norm(a))) addSkill(skill); }));
    if (!suggested.size) ["Bendición divina", "Intervalo evasivo"].forEach(addSkill);
    const chipsFor = (arr) => arr.length
      ? arr.map((s) => `<span class="chip">${esc(s)}</span>`).join("")
      : `<span class="chip">Ninguno</span>`;
    $("#g-tips").innerHTML = `
      <h3 class="g-h">Cómo cazarlo</h3>
      ${isLarge(m) ? "" : `<p class="note">Es un monstruo pequeño: no necesita una build específica; cualquier arma de tu progreso sirve. Aun así, aquí tienes la lectura del códice.</p>`}
      <div class="tips-grid">
        <div><span class="tlab">Débil a</span><div class="chips">${m.w.split(",").map((s) => s.trim()).filter(Boolean).map((s) => `<span class="chip el el-${statusSlug(s)}">${esc(s)}</span>`).join("") || '<span class="chip">Sin datos</span>'}</div></div>
        <div><span class="tlab">Elementos que inflige</span><div class="chips">${chipsFor(elements)}</div></div>
        <div><span class="tlab">Estados que causa</span><div class="chips">${chipsFor(ailments)}</div></div>
        <div><span class="tlab">Habilidades defensivas sugeridas</span><div class="chips">${[...suggested].map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>
      </div>
      <p class="note">Las recomendaciones se calculan con los datos del códice: debilidades elementales del monstruo,
      ataque, afinidad y valor elemental de las armas, y sinergia de habilidades de los conjuntos de armadura.
      No se tienen en cuenta el filo, las decoraciones, los tipos de munición ni el estilo de juego, así que no son
      una tier list oficial: adapta la clase de arma, el elemento y las habilidades a tu forma de cazar.</p>`;
  }

  function renderGuidePlan() {
    const m = monBySlug.get(guideSel);
    if (!m) return;
    renderGuideHead(m);
    renderGuideWeapons(m);
    renderGuideBuild(m);
    renderGuideTips(m);
  }

  /* ======================================================================
     MANUAL: carga diferida de objetos y recetas
     ====================================================================== */
  function loadGuiaData() {
    if (guia) return Promise.resolve(guia);
    if (guiaLoading) return guiaLoading;
    guiaLoading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "assets/guia-data.js";
      s.async = true;
      s.onload = () => {
        try {
          prepareGuiaData(window.GUIA);
          resolve(guia);
        } catch (err) {
          guiaLoading = null;
          reject(err);
        }
      };
      s.onerror = () => {
        guiaLoading = null;
        reject(new Error("No se pudo cargar assets/guia-data.js"));
      };
      document.head.appendChild(s);
    });
    return guiaLoading;
  }

  function prepareGuiaData(raw) {
    if (guia) return guia;
    const items = raw.items.map((it) => {
      const catLabel = ITEM_CAT_LABEL[it.c] || "Objeto";
      const usesTotal = (it.wea?.n || 0) + (it.arm?.n || 0) + (it.dec?.n || 0);
      const sourceCount = (it.mon?.length || 0) + (it.zon?.length || 0) + (it.que?.length || 0);
      const equipExamples = [it.wea?.ex, it.arm?.ex, it.dec?.ex].filter(Boolean).flat().map((x) => x[0]).join(" ");
      return {
        ...it, catLabel, usesTotal, sourceCount,
        text: norm(it.n + " " + it.d + " " + catLabel),
        equipText: norm(it.n + " " + it.d + " " + equipExamples),
      };
    });
    const byId = new Map(items.map((it) => [it.id, it]));
    const byName = new Map(items.map((it) => [it.n, it]));
    const recipes = raw.recipes.map((r) => ({
      ...r,
      outItem: byId.get(r.outId) || null,
      ingItems: r.ingIds.map((id) => byId.get(id) || null),
    }));
    const recipesByOut = new Map();
    const recipesByIng = new Map();
    recipes.forEach((r) => {
      if (!recipesByOut.has(r.outId)) recipesByOut.set(r.outId, []);
      recipesByOut.get(r.outId).push(r);
      [...new Set(r.ingIds.filter(Boolean))].forEach((id) => {
        if (!recipesByIng.has(id)) recipesByIng.set(id, []);
        recipesByIng.get(id).push(r);
      });
    });
    items.forEach((it) => {
      it.recipesOut = recipesByOut.get(it.id) || [];
      it.recipesIng = recipesByIng.get(it.id) || [];
    });
    const byNameSorted = [...items].sort((a, b) => a.n.localeCompare(b.n, "es"));
    const equipItems = items.filter((it) => it.usesTotal > 0)
      .sort((a, b) => b.usesTotal - a.usesTotal || a.n.localeCompare(b.n, "es"));
    const decorations = (raw.decorations || []).map((d) => {
      const mats = (d.mats || []).map((m) => ({
        ...m,
        id: m.id || (byName.get(m.n)?.id || ""),
      }));
      return {
        ...d, mats,
        text: norm([d.n, d.sk, "Nv " + d.lv, d.ef, mats.map((m) => m.n).join(" ")].join(" ")),
      };
    }).sort((a, b) => a.slot - b.slot || a.n.localeCompare(b.n, "es") || a.sk.localeCompare(b.sk, "es"));
    const decoSlots = { all: decorations.length };
    [1, 2, 3, 4].forEach((s) => { decoSlots[s] = decorations.filter((d) => d.slot === s).length; });
    const requests = (raw.requests || []).map((r) => {
      const mon = (r.mon || []).map((m) => ({ ...m, ref: monByName.get(m.n) || null }));
      const mat = (r.mat || []).map((m) => ({ ...m, ref: byName.get(m.n) || null }));
      return {
        ...r, mon, mat,
        text: norm([r.id, r.n, r.client, r.obj, r.reward, ...mon.map((m) => m.n), ...mat.map((m) => m.n), ...(r.unlock || [])].join(" ")),
      };
    });
    const dangos = (raw.dangos || []).map((d) => ({
      ...d,
      text: norm([d.n, d.d, ...(d.skills || []).flatMap((s) => [s.n, s.ef, ...(s.lv || [])])].join(" ")),
    })).sort((a, b) => a.n.localeCompare(b.n, "es"));
    const dangoSkills = (raw.dangoSkills || []).map((s) => ({
      ...s,
      text: norm([s.n, s.ef, ...(s.lv || [])].join(" ")),
    })).sort((a, b) => a.n.localeCompare(b.n, "es"));
    const awards = (raw.awards || []).map((a) => ({
      ...a,
      text: norm([a.n, a.d, a.req, a.g === "rise" ? "Rise platino" : "Sunbreak", a.plat ? "trofeo platino" : ""].join(" ")),
    })).sort((a, b) => a.id - b.id);
    const cats = Object.fromEntries(ITEM_CAT_ORDER.map((c) => [c, items.filter((it) => it.c === c).length]));
    const counts = {
      total: items.length, cats,
      mon: items.filter((it) => it.mon?.length).length,
      zon: items.filter((it) => it.zon?.length).length,
      que: items.filter((it) => it.que?.length).length,
      recipe: items.filter((it) => it.recipesOut.length).length,
      equip: equipItems.length,
      noSource: items.filter((it) => !it.sourceCount).length,
      noDirect: items.filter((it) => !it.sourceCount && !it.recipesOut.length).length,
      deco: decorations.length,
      req: requests.length,
      dango: dangos.length,
      dangoSkills: dangoSkills.length,
      awards: awards.length,
      awardsRise: awards.filter((a) => a.g === "rise").length,
      awardsSunbreak: awards.filter((a) => a.g === "sunbreak").length,
    };
    guia = {
      items, byId, byName, byNameSorted, recipes, recipesByOut, recipesByIng, equipItems,
      decorations, decoSlots, requests, dangos, dangoSkills, awards, counts,
    };
    return guia;
  }

  function itemIconHTML(item, cls = "", size = 48) {
    if (!item || !item.icon) return "";
    return `<img class="${cls}" src="${esc(item.icon)}" alt="" width="${size}" height="${size}" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'">`;
  }

  function itemLinkHTML(item, suffix = "") {
    if (!item) return "";
    return `<button class="itemlink" type="button" data-item="${esc(item.id)}">${itemIconHTML(item, "il-ico", 20)}<span>${esc(item.n)}</span>${suffix ? `<span class="il-qty">${esc(suffix)}</span>` : ""}</button>`;
  }

  function itemBadgeChips(item) {
    const parts = [];
    if (item.recipesOut.length) parts.push(`<span class="chip">Receta</span>`);
    if (item.recipesIng.length) parts.push(`<span class="chip">Ingrediente</span>`);
    if (item.usesTotal) parts.push(`<span class="chip">Crafteo de equipo</span>`);
    if (item.sourceCount) parts.push(`<span class="chip">${item.sourceCount} fuente${item.sourceCount === 1 ? "" : "s"}</span>`);
    return parts.join("");
  }

  function itemRowHTML(item, extra = "") {
    return `<button class="itemrow" type="button" data-item="${esc(item.id)}">
      <span class="iico-wrap">${itemIconHTML(item, "iico", 48)}</span>
      <span class="imain">
        <span class="itop"><b>${esc(item.n)}</b><span class="chip">${esc(item.catLabel)}</span></span>
        <span class="idesc">${esc(item.d)}</span>
        <span class="chips">${itemBadgeChips(item)}${extra}</span>
      </span>
      <span class="iarrow" aria-hidden="true">›</span>
    </button>`;
  }

  function recipeLineHTML(r) {
    const outName = r.outItem ? itemLinkHTML(r.outItem, "x" + r.qty) : `<span class="chip">${esc(r.out)} x${r.qty}</span>`;
    const ings = r.ing.map((name, i) => {
      const it = guia.byId.get(r.ingIds[i]);
      return it ? itemLinkHTML(it) : `<span class="chip">${esc(name)}</span>`;
    }).join(`<span class="rplus">+</span>`);
    return `<div class="recipe-line"><span class="rresult">${outName}</span><span class="req">=</span><span class="rings">${ings}</span></div>`;
  }

  function sourceBlockHTML(title, rows, headers) {
    const first = rows.slice(0, 10);
    const rest = rows.slice(10);
    const table = (rs) => `<div class="tw"><table><thead><tr>${headers.map((h, i) => `<th${i === headers.length - 1 ? ' class="num"' : ""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rs.map((r) => `<tr>${r.slice(0, headers.length).map((c, i) => `<td${i === headers.length - 1 ? ' class="num"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    return `<div class="src-block">
      <div class="src-title">${esc(title)} <span class="m">${rows.length} fuente${rows.length === 1 ? "" : "s"}</span></div>
      ${table(first)}
      ${rest.length ? `<details class="src-more"><summary>Ver todas las fuentes (${rows.length})</summary>${table(rest)}</details>` : ""}
    </div>`;
  }

  function itemModalHTML(item) {
    const recOut = item.recipesOut;
    const recIn = item.recipesIng;
    const sections = [];
    if (recOut.length) {
      sections.push(`<section><h4 class="g-h">Receta</h4><div class="recipe-list">${recOut.map(recipeLineHTML).join("")}</div></section>`);
    }
    if (recIn.length) {
      const results = [...new Map(recIn.map((r) => [r.outId, r])).values()];
      sections.push(`<section><h4 class="g-h">Se usa como ingrediente</h4><div class="item-links">${results.map((r) => itemLinkHTML(r.outItem, "x" + r.qty)).join("")}</div></section>`);
    }
    if (item.usesTotal) {
      const useRow = (label, data) => !data ? "" : `<div class="row"><span class="k">${label} (${data.n})</span><span class="chips">${data.ex.map(([n, q]) => `<span class="chip">${esc(n)}${q ? " · " + esc(q) : ""}</span>`).join("")}${data.n > data.ex.length ? `<span class="chip">+${data.n - data.ex.length} más</span>` : ""}</span></div>`;
      sections.push(`<section><h4 class="g-h">Crafteo de equipo</h4><div class="rows">${useRow("Armas", item.wea)}${useRow("Armaduras", item.arm)}${useRow("Adornos", item.dec)}</div></section>`);
    }
    const src = [];
    if (item.mon?.length) src.push(sourceBlockHTML("Monstruos", item.mon, ["Monstruo", "Rango", "Vía", "Cant.", "Prob."]));
    if (item.zon?.length) src.push(sourceBlockHTML("Zonas", item.zon, ["Localización", "Rango", "Cant.", "Prob."]));
    if (item.que?.length) src.push(sourceBlockHTML("Misiones", item.que, ["Misión", "Tipo", "Cant.", "Prob."]));
    const note = ITEM_SOURCE_NOTES[item.n];
    const noSource = item.recipesOut.length
      ? "No hay una fuente directa registrada; se fabrica con la receta de arriba."
      : "Kiranico no registra una fuente directa para este objeto. Puede obtenerse por compra, trueque o recolección en el juego; revisa su ficha.";
    const sourceHTML = `<section>
      <h4 class="g-h">Dónde conseguirlo</h4>
      ${note ? `<p class="note">${esc(note)}</p>` : ""}
      ${src.length ? src.join("") : `<p class="note">${noSource}</p>`}
      <p class="g-sub" style="margin-top:8px">Fuentes según Kiranico (v16.0.0). Las probabilidades cambian con el rango y las condiciones de la misión.</p>
    </section>`;
    return `
      <button class="btn solid close" data-close aria-label="Cerrar ficha">✕</button>
      <div class="ihead">
        <div class="ihead-ico">${itemIconHTML(item, "", 96)}</div>
        <div>
          <span class="chip" style="margin-bottom:6px">${esc(item.catLabel)}</span>
          <h3>${esc(item.n)}</h3>
          <p class="kind">${esc(item.d)}</p>
        </div>
      </div>
      <div class="mbody">
        ${sections.join("")}
        ${sourceHTML}
        <div class="filters" style="padding:0;margin:0">
          <a class="btn solid" href="https://mhrise.kiranico.com/es/data/items/${esc(item.id)}" target="_blank" rel="noopener">Ver en Kiranico ↗</a>
          <button class="btn" type="button" data-close>Cerrar</button>
        </div>
      </div>`;
  }

  function openItem(id) {
    if (!guia) {
      openModal(`<div class="pad" style="padding:32px"><p>Cargando la ficha del objeto…</p></div>`);
      loadGuiaData().then(() => {
        const item = guia.byId.get(id);
        if (item && modal.open) openModal(itemModalHTML(item));
      }).catch(() => {
        if (modal.open) modal.close();
        toast("No se pudieron cargar los datos de objetos.");
      });
      return;
    }
    const item = guia.byId.get(id);
    if (!item) { toast("Objeto no encontrado"); return; }
    openModal(itemModalHTML(item));
  }

  /* ======================================================================
     MANUAL: captura de monstruos
     ====================================================================== */
  function renderGuideCaptura(panel) {
    panel.dataset.built = "1";
    const uncapturable = D.m.filter((m) => m.t === "Dragón anciano" || /Apex/i.test(m.n));
    const elders = uncapturable.filter((m) => m.t === "Dragón anciano");
    const apex = uncapturable.filter((m) => /Apex/i.test(m.n));
    const large = D.m.filter(isLarge).length;
    const chip = (m) => `<button class="chip" type="button" data-g-open-monster="${m.slug}">${esc(m.n)}</button>`;
    panel.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">捕獲指南</span><h2>Cómo capturar monstruos</h2></div>
        <p>Capturar es más rápido que cazar y cambia las recompensas. La regla es sencilla: debilita, atrapa y tranquiliza.
        Aquí tienes el proceso, las recetas y lo que no se puede capturar.</p>
      </div>
      <div class="stepgrid">
        <article class="panel pad stepcard"><span class="stepn">1</span><h4>Debilita al monstruo</h4>
          <p>Baja su salud hasta que <b>cojee</b> al huir. En el mapa aparece un <b>icono azul con una calavera</b> junto a su icono (arriba a la derecha).
          Tu Palico también avisará cuando esté listo para capturar.</p></article>
        <article class="panel pad stepcard"><span class="stepn">2</span><h4>Lleva trampa y tranquilizantes</h4>
          <p>Necesitas una <b>trampa</b> (eléctrica o de escollo) y <b>dos bombas tranquilizantes</b>. Con ballesta también puedes usar
          <b>D. tranquilizante</b>. Lleva una trampa de cada tipo si quieres margen.</p></article>
        <article class="panel pad stepcard"><span class="stepn">3</span><h4>Atrapa y tranquiliza</h4>
          <p>Coloca la trampa cuando el monstruo esté en el suelo y pase por encima. Con la trampa activa, lanza <b>dos bombas tranquilizantes</b>
          (o dispara dos veces D. tranquilizante) y espera la captura.</p></article>
      </div>
      <div class="capture-cols">
        <section class="panel pad">
          <h3 class="g-h">Recetas para capturar</h3>
          <p class="g-sub">Las recetas se hacen desde el menú de objetos. Toca un objeto para ver su ficha.</p>
          <div class="capture-recipe">
            <div class="cr-head"><span class="chip">Trampa eléctrica</span><span class="cr-eq">=</span>
              ${captureItemButton("184957168", "Herram. para trampas")}<span class="rplus">+</span>${captureItemButton("1006927671", "Electrobicho")}</div>
            <div class="cr-head"><span class="chip">Trampa de escollo</span><span class="cr-eq">=</span>
              ${captureItemButton("184957168", "Herram. para trampas")}<span class="rplus">+</span>${captureItemButton("2064735379", "Red")}</div>
            <div class="cr-sub">La Red se fabrica con ${captureItemButton("1068965621", "Hiedra")} <span class="rplus">+</span> ${captureItemButton("1362963516", "Telaraña")}.</div>
            <div class="cr-head"><span class="chip">Bomba tranquilizante</span><span class="cr-eq">=</span>
              ${captureItemButton("948457194", "Hierba somnífera")}<span class="rplus">+</span>${captureItemButton("203036901", "Paraliseta")}</div>
            <div class="cr-head"><span class="chip">D. tranquilizante</span><span class="cr-eq">=</span>
              ${captureItemButton("776765444", "Bomba tranquilizante")}<span class="rplus">+</span>${captureItemButton("931792983", "D normal nv1")}</div>
          </div>
          <p class="note">La <b>Herramienta para trampas</b> se compra al mercader (Kagero en la aldea o Maido en la sala de reunión).
          Las bombas tranquilizantes también pueden comprarse a Kagero; Rondine puede vender redes más adelante.</p>
        </section>
        <section class="panel pad">
          <h3 class="g-h">Antes de lanzar la trampa</h3>
          <ul class="guide-ul">
            <li>Si el monstruo está volando, cavando o fuera de alcance, espera a que toque el suelo.</li>
            <li>El orden entre tranquilizantes y trampa no importa: deben coincidir la salud baja, la trampa y las dos dosis de tranquilizante.</li>
            <li>Los monstruos ganan resistencia a las trampas: cada captura/control con trampa dura menos. Si ya ha comido muchas, aplica primero las dos bombas y luego la trampa.</li>
            <li>Solo puedes tener una trampa activa de cada tipo a la vez; no desperdicies otra del mismo tipo.</li>
            <li>Si el monstruo no reacciona a una trampa, prueba la otra: algunos tienen inmunidades o estados especiales.</li>
            <li>En misiones de <b>captura</b> debes capturar; en las de <b>caza</b> puedes capturar o abatir. En las de <b>abatir</b>, capturar no cuenta.</li>
          </ul>
        </section>
      </div>
      <div class="capture-cols" style="margin-top:16px">
        <section class="panel pad">
          <h3 class="g-h">¿Capturar o cazar?</h3>
          <div class="capture-compare">
            <div><span class="tlab">Capturar</span><ul class="guide-ul">
              <li>Termina la caza antes.</li>
              <li>Cambia las recompensas de talla por <b>recompensas de captura</b>, con más probabilidad de materiales raros.</li>
              <li>Puede dar de 2 a 3 recompensas; <b>Maestro capturas</b> aumenta la probabilidad de recompensas extra.</li>
              <li>Obligatorio en misiones de captura.</li>
            </ul></div>
            <div><span class="tlab">Cazar</span><ul class="guide-ul">
              <li>Puedes tallar el cuerpo (3 veces en monstruos normales; 4 en ancianos, que no se capturan).</li>
              <li>Algunos materiales solo salen de tallar o tienen mejor probabilidad al abatir.</li>
              <li>Tienes más tiempo para romper partes y cortar la cola.</li>
              <li>Obligatorio en misiones de abatir y en monstruos no capturables.</li>
            </ul></div>
          </div>
          <p class="note">Las probabilidades exactas de cada material están en las notas del cazador y en la ficha de cada objeto dentro de esta guía.</p>
        </section>
        <section class="panel pad">
          <h3 class="g-h">No se pueden capturar</h3>
          <p class="g-sub">De los ${large} monstruos grandes del códice, estos ${uncapturable.length} no se capturan:
          <b>${elders.length} Dragones ancianos</b> y <b>${apex.length} Apex</b>. Las trampas no funcionan con ellos.</p>
          <div class="chips" style="margin-bottom:10px">${elders.map(chip).join("")}</div>
          <div class="chips" style="margin-bottom:12px">${apex.map(chip).join("")}</div>
          <p class="note"><b>Sunbreak:</b> los monstruos afligidos de las misiones de anomalía tampoco se pueden capturar.
          Los monstruos pequeños no se capturan: se abaten. <button class="linkbtn" type="button" data-item="776765444">Ver la bomba tranquilizante</button></p>
        </section>
      </div>
      <p class="note">Resumen basado en las mecánicas de Monster Hunter Rise: Sunbreak; para más detalle consulta la guía de captura de
      <a href="https://game8.co/games/Monster-Hunter-Rise/archives/324793" target="_blank" rel="noopener">Game8</a> y la
      <a href="https://www.nintendo.com/en-gb/News/2021/March/MONSTER-HUNTER-RISE-Guide-Hunting-1945195.html" target="_blank" rel="noopener">guía de Nintendo</a>.</p>
    `;
  }

  function captureItemButton(id, name) {
    return `<button class="itemlink" type="button" data-item="${id}"><img class="il-ico" src="img/items/${id}.png" alt="" width="20" height="20" loading="lazy" onerror="this.style.visibility='hidden'"><span>${esc(name)}</span></button>`;
  }

  /* ======================================================================
     MANUAL: tutorial de las 14 armas
     ====================================================================== */
  function classRawTop(ci, n = 3) {
    const list = maxRarityWeaponList(ci).list;
    return [...list].sort((a, b) => (b.attack + b.affinity * 0.8) - (a.attack + a.affinity * 0.8) || b.attack - a.attack || a.i - b.i).slice(0, n);
  }

  function classElementTop(ci) {
    const list = maxRarityWeaponList(ci).list;
    const out = [];
    for (const [key, label] of [["fuego", "Fuego"], ["agua", "Agua"], ["rayo", "Rayo"], ["hielo", "Hielo"], ["dragon", "Dragón"]]) {
      const cands = list.map((x) => ({ x, v: x.elements.find((e) => e.key === key)?.value || 0 })).filter((o) => o.v > 0);
      if (!cands.length) continue;
      cands.sort((a, b) => (b.x.attack + b.x.affinity * 0.65 + b.v * 1.6) - (a.x.attack + a.x.affinity * 0.65 + a.v * 1.6) || b.v - a.v);
      out.push({ key, label, item: cands[0].x, value: cands[0].v });
    }
    return out;
  }

  function renderGuideArmas(panel) {
    panel.dataset.built = "1";
    if (!D.w[weaponGuideCi]) weaponGuideCi = 0;
    panel.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">武器指南</span><h2>Tutorial de armas</h2></div>
        <p>Las 14 clases: cómo se juegan, sus puntos fuertes y las mejores armas del códice. Elige una clase en la lista;
        los rankings usan ataque, afinidad y elemento de las armas de rareza máxima, y los datos de cada arma se abren al pulsarla.</p>
      </div>
      <div class="weapon-layout">
        <div class="wtypes panel" id="wg-types" role="tablist" aria-label="Clase de arma">
          ${D.w.map((w, i) => {
            const g = WEAPON_GUIDES[w.n] || {};
            return `<button class="wtype" data-wg="${i}" type="button" role="tab" aria-current="${i === weaponGuideCi}"><span>${esc(w.n)}</span><span class="n">${esc(g.glyph || "")}</span></button>`;
          }).join("")}
        </div>
        <div id="wg-detail"></div>
      </div>`;
    renderWeaponGuideDetail();
  }

  function renderWeaponGuideDetail() {
    const box = $("#wg-detail");
    if (!box) return;
    const ci = weaponGuideCi;
    const W = D.w[ci];
    if (!W) return;
    const g = WEAPON_GUIDES[W.n] || { glyph: "", level: "", tags: [], intro: "", tips: [] };
    const raw = classRawTop(ci, 3);
    const elems = classElementTop(ci);
    const weights = buildWeights(ci, "raw", null, null);
    const skills = Object.entries(weights).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "es")).slice(0, 8);
    const row = (x, tag) => `<button class="altw wg-row" type="button" data-open-weapon="${ci}:${x.i}">
      ${weaponImgHTML(x.ic, "alt-ico", 28)}
      <span><b>${esc(x.w.n)}</b><small>${esc(tag)} · Ataque ${x.attack} · Afinidad ${x.affinity}% · ${esc(x.elementRaw || "sin elemento")}</small></span>
      <span>Ver ↗</span>
    </button>`;
    const isGun = W.n === "Ballesta ligera" || W.n === "Ballesta pesada";
    const noElementNote = isGun
      ? `<p class="note">Las ballestas no tienen un elemento fijo en el códice: el daño elemental depende de la munición. El ranking muestra ataque y afinidad; revisa los tipos de munición en la ficha de cada arma.</p>`
      : "";
    const elemsHTML = elems.length
      ? `<div class="wg-elems">${elems.map((e) => row(e.item, "Elemento " + e.label.toLowerCase())).join("")}</div>`
      : (isGun ? noElementNote : `<div class="empty" style="padding:16px">Sin armas elementales en rareza 10.</div>`);
    box.innerHTML = `
      <article class="panel pad wg-detail">
        <header class="wg-head">
          <div class="wg-seal" aria-hidden="true">${esc(g.glyph || "")}</div>
          <div>
            <h3>${esc(W.n)}</h3>
            <div class="chips">${(g.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}${g.level ? `<span class="chip">${esc(g.level)}</span>` : ""}</div>
          </div>
        </header>
        <p class="wg-intro">${esc(g.intro || "")}</p>
        <div class="wg-cols">
          <section>
            <h4 class="wg-h">Cómo se juega</h4>
            <ul class="guide-ul">${(g.tips || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          </section>
          <section>
            <h4 class="wg-h">Habilidades recomendadas</h4>
            <div class="chips">${skills.map(([name]) => `<span class="chip prio">${esc(name)}</span>`).join("")}</div>
            <p class="g-sub" style="margin-top:8px">Base para daño puro. En builds elementales añade Elemento crítico, Aprovechar elemento y Ataque del elemento que uses.</p>
          </section>
        </div>
        <h4 class="wg-h">Mejores armas de la clase <span class="wg-small">rareza 10</span></h4>
        <div class="wg-best">
          <div>
            <div class="wg-sub">Top 3 de daño puro</div>
            ${raw.map((x) => row(x, "Daño puro")).join("") || `<div class="empty" style="padding:16px">Sin datos</div>`}
          </div>
          <div>
            <div class="wg-sub">Mejor arma elemental</div>
            ${elemsHTML}
          </div>
        </div>
        <div class="filters" style="padding:0;margin:16px 0 0">
          <button class="btn" type="button" data-go="armas">Abrir árbol de armas</button>
          <a class="btn" target="_blank" rel="noopener" href="https://mhrise.kiranico.com/es/data/weapons?view=${ci}">Ver armas en Kiranico ↗</a>
        </div>
        <p class="note">Ranking orientativo calculado con ataque, afinidad y valor elemental de las armas de rareza máxima del códice.
        No contempla filo, ranuras, tipo de frasco, proyectil ni munición; para una recomendación contra un monstruo concreto usa la pestaña «Por monstruo».</p>
      </article>`;
  }

  /* ======================================================================
     MANUAL: objetos, recetas y fuentes
     ====================================================================== */
  function renderGuideObjects(panel) {
    panel.dataset.built = "1";
    objState.q = "";
    objState.cat = "all";
    objState.limit = 48;
    const catButtons = [`<button class="chip" type="button" data-objcat="all">Todos <span class="n">${guia.counts.total}</span></button>`]
      .concat(ITEM_CAT_ORDER.map((c) => `<button class="chip" type="button" data-objcat="${c}">${esc(ITEM_CAT_PLURAL[c])} <span class="n">${guia.counts.cats[c]}</span></button>`))
      .join("");
    panel.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">道具図鑑</span><h2>Objetos y su utilidad</h2></div>
        <p>Los ${guia.counts.total} objetos del códice con su descripción de juego. Los iconos y datos vienen de Kiranico.
        Toca cualquier objeto para ver su receta, para qué equipo se usa y dónde conseguirlo.</p>
      </div>
      <div class="panel pad">
        <div class="filters" style="padding:0;background:none;border:0;box-shadow:none">
          <label class="grow">Buscar objeto
            <input id="gobj-q" type="search" placeholder="Poción, Miel, Escama de Rathalos, gema…" autocomplete="off" spellcheck="false">
          </label>
        </div>
        <div class="chips" id="gobj-cats" role="group" aria-label="Categorías de objetos">${catButtons}</div>
        <p class="g-sub" style="margin-top:10px">Receta: se fabrica · Ingrediente: se usa en una receta · Crafteo de equipo: armas, armaduras o adornos</p>
        <p class="count" id="gobj-count" aria-live="polite"></p>
        <div class="item-results" id="gobj-results"></div>
        <div class="result-bar" id="gobj-morebar" style="display:none">
          <span class="m" id="gobj-morelabel"></span>
          <button class="btn" type="button" data-objmore>Mostrar más</button>
        </div>
      </div>`;
    renderObjectsResults();
  }

  function renderObjectsResults() {
    const box = $("#gobj-results");
    if (!box) return;
    const q = norm(objState.q);
    const list = guia.byNameSorted.filter((it) => (objState.cat === "all" || it.c === objState.cat) && (!q || it.text.includes(q)));
    $$("#gobj-cats [data-objcat]").forEach((b) => {
      const on = b.dataset.objcat === objState.cat;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    const shown = list.slice(0, objState.limit);
    const count = $("#gobj-count");
    if (count) count.innerHTML = `<b>${list.length}</b> objeto${list.length === 1 ? "" : "s"}${objState.cat !== "all" ? ` en ${esc(ITEM_CAT_PLURAL[objState.cat])}` : ""}`;
    box.innerHTML = shown.length
      ? shown.map((it) => itemRowHTML(it)).join("")
      : `<div class="empty">Ningún objeto coincide con la búsqueda.</div>`;
    const bar = $("#gobj-morebar");
    if (bar) {
      defaultMoreBar(bar, list.length, shown.length, "#gobj-morelabel");
    }
  }

  function defaultMoreBar(bar, total, shown, labelSel) {
    if (total > shown) {
      bar.style.display = "";
      const lbl = $(labelSel);
      if (lbl) lbl.textContent = `Mostrando ${shown} de ${total}`;
    } else {
      bar.style.display = "none";
    }
  }

  function renderGuideCrafteo(panel) {
    panel.dataset.built = "1";
    craftState.q = "";
    craftState.limit = 40;
    if (!["recetas", "equipo"].includes(craftState.tab)) craftState.tab = "recetas";
    panel.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">錬金・工作</span><h2>Crafteo: recetas y materiales</h2></div>
        <p>Qué se fabrica con qué y qué materiales sirven para el herrero. Las recetas de objetos salen de la lista de fórmulas de Kiranico;
        los materiales de equipo indican en cuántas armas, armaduras y adornos se usa cada objeto.</p>
      </div>
      <div class="panel pad">
        <div class="subtabs" id="gcraft-tabs" role="tablist" aria-label="Tipo de crafteo">
          <button class="subtab" type="button" role="tab" data-craft-tab="recetas">Recetas de objetos (${guia.recipes.length})</button>
          <button class="subtab" type="button" role="tab" data-craft-tab="equipo">Materiales de equipo (${guia.equipItems.length})</button>
        </div>
        <div class="filters" style="padding:0;background:none;border:0;box-shadow:none">
          <label class="grow"><span id="gcraft-qlabel">Buscar receta</span>
            <input id="gcraft-q" type="search" autocomplete="off" spellcheck="false">
          </label>
        </div>
        <p class="count" id="gcraft-count" aria-live="polite"></p>
        <div id="gcraft-results"></div>
        <div class="result-bar" id="gcraft-morebar" style="display:none">
          <span class="m" id="gcraft-morelabel"></span>
          <button class="btn" type="button" data-craftmore>Mostrar más</button>
        </div>
        <p class="note">Recetas y materiales según Kiranico. Los materiales de equipo son los que aparecen en la fabricación de armas,
        armaduras o adornos del códice; la ficha de cada uno muestra ejemplos y el enlace a Kiranico para la lista completa.
        <button class="linkbtn" type="button" data-gtab="adornos">Ver los adornos (joyas)</button></p>
      </div>`;
    renderCraftResults();
  }

  function renderCraftResults() {
    const box = $("#gcraft-results");
    if (!box) return;
    $$("#gcraft-tabs [data-craft-tab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.craftTab === craftState.tab)));
    const q = norm(craftState.q);
    const input = $("#gcraft-q");
    const qlabel = $("#gcraft-qlabel");
    if (input) input.placeholder = craftState.tab === "recetas" ? "Resultado o ingrediente (Poción, Miel…)" : "Material, arma o armadura (Hierro, Rathalos…)";
    if (qlabel) qlabel.textContent = craftState.tab === "recetas" ? "Buscar receta" : "Buscar material de equipo";
    let list;
    let renderItem;
    if (craftState.tab === "recetas") {
      list = guia.recipes.filter((r) => !q || norm(r.out + " " + r.ing.join(" ")).includes(q));
      renderItem = (r) => `<article class="recipecard">${recipeLineHTML(r)}</article>`;
    } else {
      list = guia.equipItems.filter((it) => !q || it.equipText.includes(q));
      renderItem = (it) => {
        const bits = [];
        if (it.wea?.n) bits.push(`<span class="chip">${it.wea.n} arma${it.wea.n === 1 ? "" : "s"}</span>`);
        if (it.arm?.n) bits.push(`<span class="chip">${it.arm.n} armadura${it.arm.n === 1 ? "" : "s"}</span>`);
        if (it.dec?.n) bits.push(`<span class="chip">${it.dec.n} adorno${it.dec.n === 1 ? "" : "s"}</span>`);
        return itemRowHTML(it, bits.join(""));
      };
    }
    const shown = list.slice(0, craftState.limit);
    const count = $("#gcraft-count");
    if (count) count.innerHTML = `<b>${list.length}</b> ${craftState.tab === "recetas" ? `receta${list.length === 1 ? "" : "s"}` : `material${list.length === 1 ? "" : "es"} de equipo`}`;
    if (!shown.length) box.innerHTML = `<div class="empty">No hay resultados para esa búsqueda.</div>`;
    else if (craftState.tab === "recetas") box.innerHTML = `<div class="recipegrid">${shown.map(renderItem).join("")}</div>`;
    else box.innerHTML = `<div class="item-results">${shown.map(renderItem).join("")}</div>`;
    const bar = $("#gcraft-morebar");
    if (bar) defaultMoreBar(bar, list.length, shown.length, "#gcraft-morelabel");
  }

  function renderGuideConseguir(panel) {
    panel.dataset.built = "1";
    srcState.q = "";
    srcState.limit = 50;
    if (!["all", "mon", "zon", "que", "recipe", "nodirect"].includes(srcState.filter)) srcState.filter = "all";
    const b = (name) => {
      const it = guia.byName.get(name);
      return it ? itemLinkHTML(it) : "";
    };
    const filters = [
      ["all", "Todos", guia.counts.total],
      ["mon", "Monstruos", guia.counts.mon],
      ["zon", "Zonas", guia.counts.zon],
      ["que", "Misiones", guia.counts.que],
      ["recipe", "Recetas", guia.counts.recipe],
      ["nodirect", "Sin fuente ni receta", guia.counts.noDirect],
    ].map(([k, label, n]) => `<button class="chip" type="button" data-srcfilter="${k}">${esc(label)} <span class="n">${n}</span></button>`).join("");
    panel.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">入手ガイド</span><h2>Dónde conseguir cosas</h2></div>
        <p>Busca un objeto y mira de dónde sale: monstruos, zonas de recolección, misiones o recetas.
        Los datos de fuentes vienen de Kiranico; la tienda no figura allí, así que las compras conocidas se indican en la ficha.</p>
      </div>
      <div class="panel pad" style="margin-bottom:16px">
        <h3 class="g-h">Tipos de fuente</h3>
        <div class="tips-grid">
          <div><span class="tlab">Monstruos</span><p class="g-sub">Tallas, capturas, roturas de parte, caídas, recogidas de Palico y montura wyvern.</p>
            <button class="btn" type="button" data-srcfilter="mon">Ver objetos (${guia.counts.mon})</button></div>
          <div><span class="tlab">Localizaciones</span><p class="g-sub">Minerales, insectos, huesos u otros objetos de mapa y rango. Kiranico registra ${guia.counts.zon} objetos con zona.</p>
            <button class="btn" type="button" data-srcfilter="zon">Ver objetos (${guia.counts.zon})</button></div>
          <div><span class="tlab">Misiones</span><p class="g-sub">Recompensas comunes, adicionales y de objetivo de las misiones.</p>
            <button class="btn" type="button" data-srcfilter="que">Ver objetos (${guia.counts.que})</button></div>
          <div><span class="tlab">Recetas</span><p class="g-sub">Objetos que se fabrican con ingredientes; la mayoría de consumibles, munición y viales.</p>
            <button class="btn" type="button" data-srcfilter="recipe">Ver objetos (${guia.counts.recipe})</button></div>
          <div><span class="tlab">Tienda y mercaderes</span><p class="g-sub">Kagero (aldea) y Maido (sala de reunión) venden suministros; Rondine puede vender redes más adelante.</p>
            <div class="chips">${b("Herram. para trampas")}${b("Bomba tranquilizante")}${b("Red")}</div></div>
        </div>
        <p class="note">Kiranico no registra la tienda como fuente; las notas de compra se añaden en la ficha cuando se conocen.
        Las probabilidades cambian con el rango y las condiciones de la misión.</p>
      </div>
      <div class="panel pad">
        <div class="filters" style="padding:0;background:none;border:0;box-shadow:none">
          <label class="grow">Buscar objeto
            <input id="gsrc-q" type="search" placeholder="Poción, Electrobicho, Escama de Rathalos…" autocomplete="off" spellcheck="false">
          </label>
        </div>
        <div class="chips" id="gsrc-filters" role="group" aria-label="Filtrar por tipo de fuente">${filters}</div>
        <p class="count" id="gsrc-count" aria-live="polite"></p>
        <div class="item-results" id="gsrc-results"></div>
        <div class="result-bar" id="gsrc-morebar" style="display:none">
          <span class="m" id="gsrc-morelabel"></span>
          <button class="btn" type="button" data-srcmore>Mostrar más</button>
        </div>
      </div>`;
    renderSourceResults();
  }

  function sourceMatches(it, filter) {
    if (filter === "mon") return !!it.mon?.length;
    if (filter === "zon") return !!it.zon?.length;
    if (filter === "que") return !!it.que?.length;
    if (filter === "recipe") return !!it.recipesOut.length;
    if (filter === "nodirect") return !it.sourceCount && !it.recipesOut.length;
    return true;
  }

  function renderSourceResults() {
    const box = $("#gsrc-results");
    if (!box) return;
    const q = norm(srcState.q);
    const list = guia.byNameSorted.filter((it) => sourceMatches(it, srcState.filter) && (!q || it.text.includes(q)));
    $$("#gsrc-filters [data-srcfilter]").forEach((b) => {
      const on = b.dataset.srcfilter === srcState.filter;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    const shown = list.slice(0, srcState.limit);
    const count = $("#gsrc-count");
    if (count) count.innerHTML = `<b>${list.length}</b> objeto${list.length === 1 ? "" : "s"}`;
    box.innerHTML = shown.length
      ? shown.map((it) => itemRowHTML(it)).join("")
      : `<div class="empty">Ningún objeto coincide con el filtro.</div>`;
    const bar = $("#gsrc-morebar");
    if (bar) defaultMoreBar(bar, list.length, shown.length, "#gsrc-morelabel");
  }

  /* ======================================================================
     MANUAL: adornos (joyas)
     ====================================================================== */
  function decoCardHTML(d) {
    const mats = d.mats.map((m) => {
      const it = m.id ? guia.byId.get(m.id) : null;
      return it ? itemLinkHTML(it, "x" + m.q) : `<span class="chip">${esc(m.n)} x${m.q}</span>`;
    }).join("");
    return `<article class="decocard">
      <div class="deco-head">
        <span class="jewel j${d.slot}" aria-hidden="true">${d.slot}</span>
        <div class="deco-title"><b>${esc(d.n)}</b><span class="deco-skill">${esc(d.sk)} <span class="m">Nv ${d.lv}</span></span></div>
        <span class="chip">Ranura ${d.slot}</span>
      </div>
      <p class="deco-effect">${esc(d.ef)}</p>
      <div class="deco-mats"><span class="tlab">Materiales</span><div class="chips">${mats}</div></div>
    </article>`;
  }

  function renderGuideAdornos(panel) {
    panel.dataset.built = "1";
    decoState.q = "";
    decoState.slot = "all";
    decoState.limit = 40;
    const slotButtons = [`<button class="chip" type="button" data-decoslot="all">Todos <span class="n">${guia.decoSlots.all}</span></button>`]
      .concat([1, 2, 3, 4].map((s) => `<button class="chip" type="button" data-decoslot="${s}">Ranura ${s} <span class="n">${guia.decoSlots[s]}</span></button>`))
      .join("");
    panel.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">装飾品</span><h2>Adornos (joyas)</h2></div>
        <p>Los ${guia.decorations.length} adornos del códice: qué habilidad potencia cada joya, su efecto y los materiales para fabricarla.
        Se insertan en las ranuras del equipo y se crean en el herrero.</p>
      </div>
      <div class="panel pad">
        <div class="filters" style="padding:0;background:none;border:0;box-shadow:none">
          <label class="grow">Buscar adorno, habilidad o material
            <input id="gdeco-q" type="search" placeholder="Punto débil, Joya crítica, Escama…" autocomplete="off" spellcheck="false">
          </label>
        </div>
        <div class="chips" id="gdeco-slots" role="group" aria-label="Ranura del adorno">${slotButtons}</div>
        <p class="count" id="gdeco-count" aria-live="polite"></p>
        <div class="deco-results" id="gdeco-results"></div>
        <div class="result-bar" id="gdeco-morebar" style="display:none">
          <span class="m" id="gdeco-morelabel"></span>
          <button class="btn" type="button" data-decomore>Mostrar más</button>
        </div>
        <p class="note">Datos de adornos y materiales según <a href="https://mhrise.kiranico.com/es/data/decorations" target="_blank" rel="noopener">Kiranico</a> (v16.0.0). La <b>ranura</b> indica el tamaño del hueco necesario;
        el número del nombre es el nivel de la joya. Toca un material para ver su objeto. Dos adornos pueden compartir nombre y potenciar habilidades distintas.</p>
      </div>`;
    renderDecoResults();
  }

  function renderDecoResults() {
    const box = $("#gdeco-results");
    if (!box) return;
    const q = norm(decoState.q);
    const list = guia.decorations.filter((d) =>
      (decoState.slot === "all" || String(d.slot) === decoState.slot) &&
      (!q || d.text.includes(q)));
    $$("#gdeco-slots [data-decoslot]").forEach((b) => {
      const on = b.dataset.decoslot === decoState.slot;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    const shown = list.slice(0, decoState.limit);
    const count = $("#gdeco-count");
    if (count) count.innerHTML = `<b>${list.length}</b> adorno${list.length === 1 ? "" : "s"}${decoState.slot !== "all" ? ` de ranura ${decoState.slot}` : ""}`;
    box.innerHTML = shown.length
      ? shown.map(decoCardHTML).join("")
      : `<div class="empty">Ningún adorno coincide con la búsqueda.</div>`;
    const bar = $("#gdeco-morebar");
    if (bar) defaultMoreBar(bar, list.length, shown.length, "#gdeco-morelabel");
  }

  /* ======================================================================
     MANUAL: peticiones (misiones secundarias)
     ====================================================================== */
  function requestMonsterChip(t) {
    const m = t.ref;
    const qty = t.q > 1 ? ` ×${t.q}` : "";
    if (!m) return `<span class="chip">${esc(t.n)}${qty}</span>`;
    return `<button class="chip req-mchip" type="button" data-g-open-monster="${esc(m.slug)}">${m.icon ? `<img src="${esc(m.icon)}" alt="" width="18" height="18" loading="lazy" onerror="this.style.visibility='hidden'">` : ""}${esc(m.n)}${qty}</button>`;
  }

  function requestMaterialChip(t) {
    if (t.ref) return itemLinkHTML(t.ref, "x" + t.q);
    return `<span class="chip">${esc(t.n)}${t.q > 1 ? ` ×${t.q}` : ""}</span>`;
  }

  function requestCardHTML(r) {
    const blocks = [];
    if (r.obj) {
      blocks.push(`<div class="req-block"><span class="req-k">Objetivo</span><p class="req-text">${esc(r.obj)}</p></div>`);
    } else if (r.mat.length) {
      blocks.push(`<div class="req-block"><span class="req-k">Objetivo</span><p class="req-text">Entrega los objetos indicados.</p></div>`);
    }
    if (r.mon.length) {
      blocks.push(`<div class="req-block"><span class="req-k">Monstruos</span><div class="chips req-targets">${r.mon.map(requestMonsterChip).join("")}</div></div>`);
    }
    if (r.mat.length) {
      blocks.push(`<div class="req-block"><span class="req-k">Objetos a entregar</span><div class="chips req-targets">${r.mat.map(requestMaterialChip).join("")}</div></div>`);
    }
    const reward = r.reward && r.reward !== "-"
      ? `<b>${esc(r.reward)}</b>`
      : `<span class="req-empty">Sin recompensa directa</span>`;
    const unlock = r.unlock.length
      ? `<details class="req-unlock"><summary>Desbloquea <span class="m">(${r.unlock.length})</span></summary><div class="chips">${r.unlock.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div></details>`
      : "";
    return `<article class="reqcard">
      <div class="req-head">
        <span class="req-seal" aria-hidden="true">依</span>
        <div class="req-title">
          <b>${esc(r.n)}</b>
          <div class="req-meta">Petición ${esc(r.id)} · Cliente: ${esc(r.client)}</div>
        </div>
      </div>
      ${blocks.join("")}
      <div class="req-reward"><span class="req-k">Recompensa</span>${reward}</div>
      ${unlock}
    </article>`;
  }

  function renderGuidePeticiones(panel) {
    panel.dataset.built = "1";
    reqState.q = "";
    reqState.limit = 24;
    panel.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">依頼</span><h2>Peticiones y misiones secundarias</h2></div>
        <p>Las ${guia.requests.length} peticiones de <em>Monster Hunter Rise: Sunbreak</em>: quién las encarga, qué hay que hacer,
        qué monstruos u objetos se necesitan y qué se gana. Son las misiones secundarias de la aldea y Elgado.</p>
      </div>
      <div class="panel pad">
        <div class="filters" style="padding:0;background:none;border:0;box-shadow:none">
          <label class="grow">Buscar petición
            <input id="greq-q" type="search" placeholder="Cliente, objetivo, monstruo o recompensa…" autocomplete="off" spellcheck="false">
          </label>
        </div>
        <p class="count" id="greq-count" aria-live="polite"></p>
        <div class="req-results" id="greq-results"></div>
        <div class="result-bar" id="greq-morebar" style="display:none">
          <span class="m" id="greq-morelabel"></span>
          <button class="btn" type="button" data-reqmore>Mostrar más</button>
        </div>
        <p class="note">Peticiones según <a href="http://mhrise.mhrice.info/villager_request.html" target="_blank" rel="noopener">MHRice</a>
        (v16.0.0). Las misiones de evento y las misiones normales de la sala no están incluidas en esta lista. Toca un monstruo o un objeto
        para abrir su ficha.</p>
      </div>`;
    renderRequestResults();
  }

  function renderRequestResults() {
    const box = $("#greq-results");
    if (!box) return;
    const q = norm(reqState.q);
    const list = guia.requests.filter((r) => !q || r.text.includes(q));
    const shown = list.slice(0, reqState.limit);
    const count = $("#greq-count");
    if (count) count.innerHTML = `<b>${list.length}</b> petici${list.length === 1 ? "ón" : "ones"}`;
    box.innerHTML = shown.length
      ? shown.map(requestCardHTML).join("")
      : `<div class="empty">Ninguna petición coincide con la búsqueda.</div>`;
    const bar = $("#greq-morebar");
    if (bar) defaultMoreBar(bar, list.length, shown.length, "#greq-morelabel");
  }

  /* ======================================================================
     MANUAL: dangos y habilidades de dango
     ====================================================================== */
  function dangoIconHTML() {
    return `<svg class="dango-ico" viewBox="0 0 24 44" aria-hidden="true"><line x1="12" y1="2" x2="12" y2="42" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="11" r="6" fill="#d9a5aa"/><circle cx="12" cy="22" r="6" fill="#f0e2c1"/><circle cx="12" cy="33" r="6" fill="#b5cfa1"/></svg>`;
  }

  function dangoCardHTML(d) {
    return `<article class="dangocard">
      <div class="dango-head">
        <span class="dango-ico-wrap">${dangoIconHTML()}</span>
        <div class="dango-title"><b>${esc(d.n)}</b><p class="dango-desc">${esc(d.d)}</p></div>
      </div>
      <div class="dango-skills">${d.skills.map((s) => `<div class="dangoskill"><div class="dango-skill-head"><span class="chip">${esc(s.n)}</span><span class="dango-lv">Nv. 2</span></div><p class="dango-eff">${esc(s.ef)}</p></div>`).join("")}</div>
    </article>`;
  }

  function dangoSkillCardHTML(s) {
    return `<article class="skillcard">
      <div class="dango-head">
        <span class="dango-ico-wrap">${dangoIconHTML()}</span>
        <div class="dango-title"><b>${esc(s.n)}</b></div>
      </div>
      <ol class="dango-levels">${s.lv.map((ef, i) => `<li${i === 1 ? ' class="on"' : ""}><span class="lv">Nv. ${i + 1}</span><span>${esc(ef)}</span></li>`).join("")}</ol>
    </article>`;
  }

  function renderGuideDangos(panel) {
    panel.dataset.built = "1";
    dangoState.q = "";
    dangoState.tab = "dangos";
    dangoState.limit = 24;
    panel.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">団子</span><h2>Dangos y sus efectos</h2></div>
        <p>Los ${guia.dangos.length} dangos de la cantina y sus ${guia.dangoSkills.length} habilidades. Cada tarjeta indica qué habilidad aporta
        y su efecto. Las habilidades tienen niveles del 1 al 4; el nivel 2 es el que se muestra en la lista y el que se usa por defecto.</p>
      </div>
      <div class="panel pad">
        <div class="subtabs" id="gdango-tabs" role="tablist" aria-label="Contenido de dangos">
          <button class="subtab" type="button" role="tab" data-dangotab="dangos">Dangos (${guia.dangos.length})</button>
          <button class="subtab" type="button" role="tab" data-dangotab="skills">Habilidades (${guia.dangoSkills.length})</button>
        </div>
        <div class="filters" style="padding:0;background:none;border:0;box-shadow:none">
          <label class="grow"><span id="gdango-qlabel">Buscar dango, habilidad o efecto</span>
            <input id="gdango-q" type="search" autocomplete="off" spellcheck="false">
          </label>
        </div>
        <p class="count" id="gdango-count" aria-live="polite"></p>
        <div id="gdango-results"></div>
        <div class="result-bar" id="gdango-morebar" style="display:none">
          <span class="m" id="gdango-morelabel"></span>
          <button class="btn" type="button" data-dangomore>Mostrar más</button>
        </div>
        <p class="note">Datos según <a href="https://mhrise.kiranico.com/es/data/dangos" target="_blank" rel="noopener">Kiranico</a> (v16.0.0).
        En <b>Sunbreak</b>, las brochetas saltarinas permiten ajustar los niveles de las habilidades; aquí puedes consultar los efectos de los niveles 1 a 4.</p>
      </div>`;
    renderDangoResults();
  }

  function renderDangoResults() {
    const box = $("#gdango-results");
    if (!box) return;
    const tab = dangoState.tab === "skills" ? "skills" : "dangos";
    $$("#gdango-tabs [data-dangotab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.dangotab === tab)));
    const q = norm(dangoState.q);
    const input = $("#gdango-q");
    const qlabel = $("#gdango-qlabel");
    if (input) input.placeholder = tab === "dangos" ? "Dango, habilidad o efecto (Amorcito, kunai…)" : "Habilidad o efecto (Dango pulidor, afilado…)";
    if (qlabel) qlabel.textContent = tab === "dangos" ? "Buscar dango, habilidad o efecto" : "Buscar habilidad o efecto";
    const list = tab === "dangos"
      ? guia.dangos.filter((d) => !q || d.text.includes(q))
      : guia.dangoSkills.filter((s) => !q || s.text.includes(q));
    const shown = list.slice(0, dangoState.limit);
    const count = $("#gdango-count");
    if (count) count.innerHTML = `<b>${list.length}</b> ${tab === "dangos" ? `dango${list.length === 1 ? "" : "s"}` : `habilidad${list.length === 1 ? "" : "es"}`}`;
    box.innerHTML = shown.length
      ? `<div class="dango-results">${shown.map(tab === "dangos" ? dangoCardHTML : dangoSkillCardHTML).join("")}</div>`
      : `<div class="empty">Nada coincide con la búsqueda.</div>`;
    const bar = $("#gdango-morebar");
    if (bar) defaultMoreBar(bar, list.length, shown.length, "#gdango-morelabel");
  }

  /* ======================================================================
     MANUAL: logros, trofeos y platino
     ====================================================================== */
  function updateAwardProgress() {
    if (!guia) return;
    const counts = { rise: [0, 0], sunbreak: [0, 0], total: [0, 0] };
    guia.awards.forEach((a) => {
      const key = a.g === "rise" ? "rise" : "sunbreak";
      counts[key][1]++;
      counts.total[1]++;
      if (awardDone.has(a.id)) {
        counts[key][0]++;
        counts.total[0]++;
      }
    });
    const set = (key, prefix) => {
      const [done, total] = counts[key];
      const bar = document.getElementById(prefix + "-bar");
      const count = document.getElementById(prefix + "-count");
      if (bar) bar.style.width = (total ? (done / total) * 100 : 0) + "%";
      if (count) count.textContent = `${done}/${total}`;
    };
    set("rise", "aw-rise");
    set("sunbreak", "aw-sun");
    set("total", "aw-total");
  }

  function awardMatchesFilter(a, filter) {
    if (filter === "rise") return a.g === "rise";
    if (filter === "sunbreak") return a.g === "sunbreak";
    if (filter === "done") return awardDone.has(a.id);
    if (filter === "pending") return !awardDone.has(a.id);
    return true;
  }

  function awardCardHTML(a) {
    const done = awardDone.has(a.id);
    const badges = [];
    if (a.plat) badges.push('<span class="chip award-plat">PLATINO</span>');
    if (a.finish) badges.push('<span class="chip award-finish">100 %</span>');
    return `<label class="awardcard${done ? " done" : ""}${a.plat ? " platinum" : ""}">
      <input class="aw-check" type="checkbox" data-aw="${a.id}" ${done ? "checked" : ""} aria-label="Marcar ${esc(a.n)} como conseguido">
      <span class="award-ico-wrap">${a.icon ? `<img src="${esc(a.icon)}" alt="" width="56" height="56" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'">` : ""}</span>
      <span class="award-main">
        <span class="award-head"><b>${esc(a.n)}</b>${badges.join("")}<span class="chip">${a.g === "rise" ? "Rise" : "Sunbreak"}</span></span>
        <span class="award-req">${esc(a.req)}</span>
      </span>
    </label>`;
  }

  function renderGuideLogros(panel) {
    panel.dataset.built = "1";
    awardState.q = "";
    awardState.filter = "all";
    awardState.limit = 24;
    panel.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">勲章</span><h2>Logros, trofeos y guía al platino</h2></div>
        <p>Los <b>${guia.awards.length} logros</b> del códice con su requisito para conseguirlos: <b>50 de Rise</b>,
        incluido el platino «Insignia de excelencia», y <b>50 de Sunbreak</b>. Marca los que ya tengas para llevar tu progreso.</p>
      </div>
      <section class="panel pad award-progress" aria-label="Progreso de logros">
        <div class="award-progress-head">
          <h3>Tu progreso</h3>
          <button class="btn ghost" type="button" data-awclear>Reiniciar</button>
        </div>
        <div class="award-bars">
          <div class="award-bar-row"><span class="award-bar-lab">Rise <span class="m">· platino</span></span><span class="award-bar"><span id="aw-rise-bar"></span></span><span class="award-bar-count" id="aw-rise-count">0/50</span></div>
          <div class="award-bar-row"><span class="award-bar-lab">Sunbreak <span class="m">· DLC</span></span><span class="award-bar"><span id="aw-sun-bar"></span></span><span class="award-bar-count" id="aw-sun-count">0/50</span></div>
          <div class="award-bar-row"><span class="award-bar-lab">Total</span><span class="award-bar"><span id="aw-total-bar"></span></span><span class="award-bar-count" id="aw-total-count">0/100</span></div>
        </div>
        <p class="note">En PlayStation, el platino es «Insignia de excelencia» y se consigue con los 50 premios de Rise; Sunbreak añade
        50 trofeos DLC que no son necesarios para ese platino, pero sí para el 100 % de Steam/Xbox. El progreso de esta checklist
        se guarda únicamente en este navegador. En el juego puedes revisar tus premios en <b>Tarjeta de gremio → Premios</b>.</p>
      </section>
      <div class="award-routes">
        <section class="panel pad award-route">
          <h3>Ruta al platino (Rise)</h3>
          <ol>
            <li><b>Historia y desbloqueos.</b> Termina la historia de la aldea y de la sala de reunión, sube al rango alto y desbloquea las misiones avanzadas, la Fuente infernal y los monstruos Apex.</li>
            <li><b>Listas de misiones.</b> Completa las misiones de rango bajo y alto de la sala de reunión, todas las de la aldea, las seis de la Arena, las 50 incursiones de Frenesí y las misiones avanzadas.</li>
            <li><b>Contadores.</b> 50 misiones en cada mapa base, 100 submisiones, 1.000 cordoesprints, 10 horas en Canyne, 100.000 puntos Kamura, 1.000.000 de zenis, 100 envíos de miaurcenarios, 1.000 monstruos grandes y 5 monstruos en una expedición.</li>
            <li><b>Colecciones y sistemas.</b> Campamentos, gran cordópteros, mensajes antiguos, fauna fotografiada, peces, atuendos de Bubo, petalaces, dangos, habilidades intercambiables, utillaje de Canyne, adornos y kakejiku.</li>
            <li><b>Equipo y extras.</b> Forja 5 piezas de rareza 7, 5 capas, sube un Palico de cada tipo a nivel 50 y habla con todos los aldeanos.</li>
            <li><b>Coronas.</b> Registra todas las coronas mini y oro de los monstruos base. Es el mayor grind; las misiones de evento de corona ayudan.</li>
            <li><b>Cierre.</b> Consigue «Insignia de excelencia». No hace falta Sunbreak.</li>
          </ol>
        </section>
        <section class="panel pad award-route">
          <h3>Ruta al 100 % (Sunbreak)</h3>
          <ol>
            <li><b>Historia y rango maestro.</b> Termina la historia de Sunbreak y las misiones de rango maestro, incluidas las que se desbloquean al llegar a RM 100.</li>
            <li><b>Listas y peticiones.</b> Misiones de rango maestro, las 12 de la Arena, misiones de seguidores, estudios de apoyo (sin monstruos de actualizaciones) y todas las peticiones de Sunbreak.</li>
            <li><b>Anomalías.</b> A1★–A4★, nivel de investigación 50, una investigación de nivel 100, 100 monstruos afligidos, 3.000 monedas de investigación y mejoras Qurio en 5 armas y 5 armaduras.</li>
            <li><b>Monstruos.</b> 100, 500 y 1.000 monstruos de rango maestro; 1 y 15 dragones ancianos elevados; coronas mini y oro de Sunbreak (sin los de actualizaciones).</li>
            <li><b>Colecciones.</b> 50 misiones en Jungla y Bastión, campamentos, gran cordópteros, mensajes, fauna nueva, 20 brochetas saltarinas, peticiones de Nagi, 30 intercambios, reconocimiento de camaradas, utillaje Canyne, bellotas, intercambio de habilidades, souvenirs y 5 capas de rareza 10.</li>
            <li><b>Cierre.</b> Consigue «Trofeo heroico». Sunbreak no cuenta para el platino de Rise, pero sí para el 100 % de logros de Steam/Xbox.</li>
          </ol>
        </section>
      </div>
      <div class="panel pad" style="margin-top:16px">
        <div class="filters" style="padding:0;background:none;border:0;box-shadow:none">
          <label class="grow">Buscar logro
            <input id="gaw-q" type="search" placeholder="Nombre, requisito o descripción…" autocomplete="off" spellcheck="false">
          </label>
        </div>
        <div class="chips" id="gaw-filters" role="group" aria-label="Filtrar logros">
          <button class="chip" type="button" data-awfilter="all">Todos</button>
          <button class="chip" type="button" data-awfilter="rise">Rise</button>
          <button class="chip" type="button" data-awfilter="sunbreak">Sunbreak</button>
          <button class="chip" type="button" data-awfilter="done">Conseguidos</button>
          <button class="chip" type="button" data-awfilter="pending">Pendientes</button>
        </div>
        <p class="count" id="gaw-count" aria-live="polite"></p>
        <div class="award-results" id="gaw-results"></div>
        <div class="result-bar" id="gaw-morebar" style="display:none">
          <span class="m" id="gaw-morelabel"></span>
          <button class="btn" type="button" data-awmore>Mostrar más</button>
        </div>
        <p class="note">Requisitos recopilados de <a href="https://game8.co/games/Monster-Hunter-Rise/archives/329237" target="_blank" rel="noopener">Game8</a>,
        <a href="https://www.thegamer.com/monster-hunter-rise-sunbreak-every-achievement-award-medal-list-guide/" target="_blank" rel="noopener">TheGamer</a>
        y <a href="https://monsterhunterrise.wiki.fextralife.com/Trophy_and_Achievement_Guide" target="_blank" rel="noopener">Fextralife</a>;
        nombres e iconos de <a href="http://mhrise.mhrice.info/misc/award.html" target="_blank" rel="noopener">MHRice</a>.
        La lista corresponde a la versión 16.0.0; las condiciones que excluyen monstruos de actualizaciones lo indican.</p>
      </div>`;
    updateAwardProgress();
    renderAwardResults();
  }

  function renderAwardResults() {
    const box = $("#gaw-results");
    if (!box) return;
    const q = norm(awardState.q);
    const list = guia.awards.filter((a) => awardMatchesFilter(a, awardState.filter) && (!q || a.text.includes(q)));
    $$("#gaw-filters [data-awfilter]").forEach((b) => {
      const on = b.dataset.awfilter === awardState.filter;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    const shown = list.slice(0, awardState.limit);
    const count = $("#gaw-count");
    if (count) count.innerHTML = `<b>${list.length}</b> logro${list.length === 1 ? "" : "s"}`;
    box.innerHTML = shown.length
      ? shown.map(awardCardHTML).join("")
      : `<div class="empty">No hay logros para este filtro.</div>`;
    const bar = $("#gaw-morebar");
    if (bar) defaultMoreBar(bar, list.length, shown.length, "#gaw-morelabel");
  }

  function ensureDataPanel(tab, panel) {
    if (panel.dataset.built === "1" || panel.dataset.loading === "1") return;
    if (guia) {
      renderGuideDataPanel(tab, panel);
      panel.dataset.built = "1";
      return;
    }
    panel.dataset.loading = "1";
    panel.innerHTML = `<div class="empty">Cargando datos del códice…</div>`;
    loadGuiaData().then(() => {
      panel.dataset.loading = "";
      if (guideTab === tab) {
        renderGuideDataPanel(tab, panel);
        panel.dataset.built = "1";
      }
    }).catch(() => {
      panel.dataset.loading = "";
      panel.innerHTML = `<div class="empty">No se pudieron cargar los datos del códice. Comprueba que <code>assets/guia-data.js</code> esté junto a la página y vuelve a abrir esta pestaña.</div>`;
    });
  }

  function renderGuideDataPanel(tab, panel) {
    if (tab === "objetos") renderGuideObjects(panel);
    else if (tab === "crafteo") renderGuideCrafteo(panel);
    else if (tab === "adornos") renderGuideAdornos(panel);
    else if (tab === "peticiones") renderGuidePeticiones(panel);
    else if (tab === "dangos") renderGuideDangos(panel);
    else if (tab === "logros") renderGuideLogros(panel);
    else if (tab === "conseguir") renderGuideConseguir(panel);
  }

  function setGuideTab(tab, opts = {}) {
    const tabs = ["monstruo", "captura", "peticiones", "armas", "objetos", "crafteo", "adornos", "dangos", "logros", "conseguir"];
    if (!tabs.includes(tab)) tab = "monstruo";
    guideTab = tab;
    const v = $("#v-caza");
    if (!v) return;
    $$(".gsubtab", v).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.gtab === tab)));
    $$(".guide-panel", v).forEach((p) => p.classList.toggle("active", p.dataset.gpanel === tab));
    const panel = document.getElementById("gp-" + tab);
    if (panel) {
      if (tab === "captura" && panel.dataset.built !== "1") renderGuideCaptura(panel);
      else if (tab === "armas" && panel.dataset.built !== "1") renderGuideArmas(panel);
      else if (["objetos", "crafteo", "adornos", "peticiones", "dangos", "logros", "conseguir"].includes(tab)) ensureDataPanel(tab, panel);
    }
    if (!opts.initial) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  RENDER.caza = () => {
    const v = $("#v-caza");
    if (!v.dataset.ready) {
      v.dataset.ready = "1";
      v.innerHTML = `
        <div class="pagehead">
          <div class="seal-title"><span class="k">狩猟指南</span><h2>Guía de caza</h2></div>
          <p>Manual del cazador: cómo capturar monstruos, peticiones y misiones secundarias, cómo se juega cada arma,
          para qué sirve cada objeto, recetas de fabricación, adornos, dangos, cómo obtener todos los logros y el platino,
          y dónde conseguir cada material. Además, la guía de arma y build por monstruo.</p>
        </div>
        <nav class="gsubtabs" id="g-subtabs" aria-label="Secciones de la guía" role="tablist">
          <button class="gsubtab" data-gtab="monstruo" type="button" role="tab">Por monstruo</button>
          <button class="gsubtab" data-gtab="captura" type="button" role="tab">Captura</button>
          <button class="gsubtab" data-gtab="peticiones" type="button" role="tab">Secundarias</button>
          <button class="gsubtab" data-gtab="armas" type="button" role="tab">Armas</button>
          <button class="gsubtab" data-gtab="objetos" type="button" role="tab">Objetos</button>
          <button class="gsubtab" data-gtab="crafteo" type="button" role="tab">Crafteo</button>
          <button class="gsubtab" data-gtab="adornos" type="button" role="tab">Adornos</button>
          <button class="gsubtab" data-gtab="dangos" type="button" role="tab">Dangos</button>
          <button class="gsubtab" data-gtab="logros" type="button" role="tab">Logros</button>
          <button class="gsubtab" data-gtab="conseguir" type="button" role="tab">Dónde conseguir</button>
        </nav>
        <div class="guide-panel" id="gp-monstruo" data-gpanel="monstruo">
          <p class="g-sub" style="margin-bottom:12px">Elige un monstruo de la lista: verás tres enfoques de arma, la mejor opción de cada clase y una build de armadura recomendada.</p>
          <div class="guide-layout">
            <aside class="panel guide-side" aria-label="Lista de monstruos">
              <div class="pad guide-search">
                <label>Buscar monstruo
                  <input id="g-q" type="search" placeholder="Tigrex, Malzeno…" autocomplete="off" spellcheck="false">
                </label>
              </div>
              <div class="guide-list" id="g-list" role="listbox" aria-label="Monstruos"></div>
            </aside>
            <div class="guide-main">
              <div id="g-head"></div>
              <section class="panel pad" id="g-weapons" aria-label="Arma recomendada"></section>
              <section class="panel pad" id="g-build" aria-label="Build de armadura recomendada"></section>
              <section class="panel pad" id="g-tips" aria-label="Consejos de caza"></section>
            </div>
          </div>
        </div>
        <div class="guide-panel" id="gp-captura" data-gpanel="captura"></div>
        <div class="guide-panel" id="gp-peticiones" data-gpanel="peticiones"></div>
        <div class="guide-panel" id="gp-armas" data-gpanel="armas"></div>
        <div class="guide-panel" id="gp-objetos" data-gpanel="objetos"></div>
        <div class="guide-panel" id="gp-crafteo" data-gpanel="crafteo"></div>
        <div class="guide-panel" id="gp-adornos" data-gpanel="adornos"></div>
        <div class="guide-panel" id="gp-dangos" data-gpanel="dangos"></div>
        <div class="guide-panel" id="gp-logros" data-gpanel="logros"></div>
        <div class="guide-panel" id="gp-conseguir" data-gpanel="conseguir"></div>`;
      v.addEventListener("click", (e) => {
        const gtab = e.target.closest("[data-gtab]");
        if (gtab) {
          setGuideTab(gtab.dataset.gtab);
          return;
        }
        const wg = e.target.closest("[data-wg]");
        if (wg) {
          weaponGuideCi = Number(wg.dataset.wg) || 0;
          $$("#wg-types .wtype").forEach((b) => b.setAttribute("aria-current", String(b === wg)));
          renderWeaponGuideDetail();
          return;
        }
        const mon = e.target.closest("[data-gslug]");
        if (mon) {
          guideChooseMonster(mon.dataset.gslug);
          renderGuideList();
          renderGuidePlan();
          return;
        }
        const pick = e.target.closest("[data-pick]");
        if (pick) {
          const m = monBySlug.get(guideSel);
          if (!m) return;
          const chosen = topGuidePicks(m)[pick.dataset.pick];
          if (chosen) {
            guideClass = chosen.ci;
            guideFocus = chosen.focus;
            renderGuideWeapons(m);
            renderGuideBuild(m);
          }
          return;
        }
        const wopen = e.target.closest("[data-open-weapon]");
        if (wopen) {
          const [ci, i] = wopen.dataset.openWeapon.split(":").map(Number);
          openWeapon(ci, i);
          return;
        }
        const eq = e.target.closest("[data-g-equip]");
        if (eq) {
          const m = monBySlug.get(guideSel);
          equipSet(Number(eq.dataset.gEquip));
          if (m) renderGuideBuild(m);
          return;
        }
        const open = e.target.closest("[data-g-open-monster]");
        if (open) {
          openMonster(open.dataset.gOpenMonster);
          return;
        }
        const objcat = e.target.closest("[data-objcat]");
        if (objcat) {
          objState.cat = objcat.dataset.objcat;
          objState.limit = 48;
          renderObjectsResults();
          return;
        }
        const objmore = e.target.closest("[data-objmore]");
        if (objmore) {
          objState.limit += 48;
          renderObjectsResults();
          return;
        }
        const ctab = e.target.closest("[data-craft-tab]");
        if (ctab) {
          craftState.tab = ctab.dataset.craftTab;
          craftState.q = "";
          craftState.limit = 40;
          const inp = $("#gcraft-q");
          if (inp) inp.value = "";
          renderCraftResults();
          return;
        }
        const cmore = e.target.closest("[data-craftmore]");
        if (cmore) {
          craftState.limit += 40;
          renderCraftResults();
          return;
        }
        const sfilter = e.target.closest("[data-srcfilter]");
        if (sfilter) {
          srcState.filter = sfilter.dataset.srcfilter;
          srcState.limit = 50;
          renderSourceResults();
          return;
        }
        const smore = e.target.closest("[data-srcmore]");
        if (smore) {
          srcState.limit += 50;
          renderSourceResults();
          return;
        }
        const dslot = e.target.closest("[data-decoslot]");
        if (dslot) {
          decoState.slot = dslot.dataset.decoslot;
          decoState.limit = 40;
          renderDecoResults();
          return;
        }
        const dmore = e.target.closest("[data-decomore]");
        if (dmore) {
          decoState.limit += 40;
          renderDecoResults();
          return;
        }
        const reqmore = e.target.closest("[data-reqmore]");
        if (reqmore) {
          reqState.limit += 24;
          renderRequestResults();
          return;
        }
        const dangoTab = e.target.closest("[data-dangotab]");
        if (dangoTab) {
          dangoState.tab = dangoTab.dataset.dangotab;
          dangoState.q = "";
          dangoState.limit = 24;
          const inp = $("#gdango-q");
          if (inp) inp.value = "";
          renderDangoResults();
          return;
        }
        const dangoMore = e.target.closest("[data-dangomore]");
        if (dangoMore) {
          dangoState.limit += 24;
          renderDangoResults();
          return;
        }
        const awFilter = e.target.closest("[data-awfilter]");
        if (awFilter) {
          awardState.filter = awFilter.dataset.awfilter;
          awardState.limit = 24;
          renderAwardResults();
          return;
        }
        const awMore = e.target.closest("[data-awmore]");
        if (awMore) {
          awardState.limit += 24;
          renderAwardResults();
          return;
        }
        const awClear = e.target.closest("[data-awclear]");
        if (awClear) {
          if (confirm("¿Reiniciar todo el progreso de logros guardado en este navegador?")) {
            awardDone = new Set();
            store.set("codice.logros", []);
            updateAwardProgress();
            renderAwardResults();
          }
        }
      });
      v.addEventListener("change", (e) => {
        if (e.target.classList.contains("aw-check")) {
          const id = Number(e.target.dataset.aw);
          if (e.target.checked) awardDone.add(id); else awardDone.delete(id);
          store.set("codice.logros", [...awardDone]);
          updateAwardProgress();
          renderAwardResults();
          return;
        }
        const m = monBySlug.get(guideSel);
        if (!m) return;
        if (e.target.id === "g-class") {
          guideClass = Number(e.target.value) || 0;
          if (guideFocus === "elemental" && !weaponChoices(guideClass, m, "elemental").length) {
            guideFocus = "raw";
            toast("Sin arma elemental en esta clase; se muestra daño puro.");
          }
          renderGuideWeapons(m);
          renderGuideBuild(m);
        } else if (e.target.id === "g-focus") {
          const f = e.target.value;
          if (f === "elemental" && !weaponChoices(guideClass, m, "elemental").length) {
            toast("Esta clase no tiene arma elemental para ese monstruo.");
            e.target.value = guideFocus;
            return;
          }
          guideFocus = f;
          renderGuideWeapons(m);
          renderGuideBuild(m);
        }
      });
      v.addEventListener("input", (e) => {
        if (e.target.id === "g-q") renderGuideList();
        else if (e.target.id === "gobj-q") {
          objState.q = e.target.value;
          objState.limit = 48;
          renderObjectsResults();
        } else if (e.target.id === "gcraft-q") {
          craftState.q = e.target.value;
          craftState.limit = 40;
          renderCraftResults();
        } else if (e.target.id === "gsrc-q") {
          srcState.q = e.target.value;
          srcState.limit = 50;
          renderSourceResults();
        } else if (e.target.id === "gdeco-q") {
          decoState.q = e.target.value;
          decoState.limit = 40;
          renderDecoResults();
        } else if (e.target.id === "greq-q") {
          reqState.q = e.target.value;
          reqState.limit = 24;
          renderRequestResults();
        } else if (e.target.id === "gdango-q") {
          dangoState.q = e.target.value;
          dangoState.limit = 24;
          renderDangoResults();
        } else if (e.target.id === "gaw-q") {
          awardState.q = e.target.value;
          awardState.limit = 24;
          renderAwardResults();
        }
      });
      guideChooseMonster(D.m.find(isLarge)?.slug || D.m[0].slug);
    }
    if (!guideSel) guideChooseMonster(D.m.find(isLarge)?.slug || D.m[0].slug);
    renderGuideList();
    renderGuidePlan();
    setGuideTab(guideTab, { initial: true });
  };

  /* ======================================================================
     ARMAS
     ====================================================================== */
  RENDER.armas = () => {
    const v = $("#v-armas");
    if (v.dataset.ready) return;
    v.dataset.ready = "1";
    v.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">武器樹</span><h2>Árboles de armas</h2></div>
        <p>Las 14 clases de arma con <b>${weaponTotal}</b> armas. El árbol sigue el camino de mejora: cada rama nace del arma anterior
        y los marcadores indican rareza y elemento. Toca cualquiera para ver estadísticas y materiales.</p>
      </div>
      <div class="weapon-layout">
        <div class="wtypes panel" id="w-types" role="tablist" aria-label="Tipo de arma"></div>
        <div>
          <div class="panel filters" style="margin-bottom:14px">
            <label class="grow">Buscar arma
              <input id="w-q" type="search" placeholder="Buscar por nombre…" autocomplete="off">
            </label>
            <label>Rareza
              <select id="w-cap"><option value="10">Todas</option><option value="5">5 o menos</option><option value="3">3 o menos</option></select>
            </label>
          </div>
          <p class="count" id="w-count"></p>
          <div class="panel tw" style="background:var(--card)"><div id="w-tree" class="pad"></div></div>
        </div>
      </div>`;
    $("#w-types").innerHTML = D.w.map((w, i) => `<button class="wtype" data-w="${i}" type="button" role="tab" aria-current="${i === 0}"><span>${esc(w.n)}</span><span class="n">${w.l.length}</span></button>`).join("");
    const st = { i: 0, q: "", cap: 10 };
    const draw = () => {
      const W = D.w[st.i];
      const kids = new Map();
      W.l.forEach((w, i) => {
        if (!kids.has(w.p)) kids.set(w.p, []);
        kids.get(w.p).push(i);
      });
      const q = norm(st.q);
      let shown = 0;
      const node = (i) => {
        const w = W.l[i];
        const r = rarityOf(w);
        const allowed = r <= st.cap;
        const hits = q && norm(w.n).includes(q);
        const kidsHtml = (kids.get(i) || []).map(node).join("");
        if (!allowed) return "";
        shown++;
        const elName = String(statOf(w, "Elemento")).split(" ")[0];
        const elKey = norm(elName);
        const elTag = elName ? `<span class="tag el el-${statusSlug(elName)}">${esc(elName)}</span>` : "";
        return `<li><button class="wnode" data-wi="${i}" type="button" style="background:${hits ? "color-mix(in srgb, var(--gold) 18%, transparent)" : "none"}">
          ${weaponImgHTML(w.ic, "wic", 32)}
          <span class="nm">${esc(w.n)}</span>
          <span class="tag r">R${r}</span>
          <span class="tag">Ata ${esc(statOf(w, "Ataque"))}</span>
          ${esc(statOf(w, "Afinidad")) !== "0%" ? `<span class="tag">Afi ${esc(statOf(w, "Afinidad"))}</span>` : ""}
          ${elTag}
        </button>${kidsHtml ? `<ul>${kidsHtml}</ul>` : ""}</li>`;
      };
      const roots = (kids.get(-1) || []).map(node).join("");
      $("#w-count").innerHTML = `<b>${shown}</b> armas de ${esc(W.n)}${st.cap < 10 ? ` · rareza ${st.cap} o menos` : ""}${st.q ? ` · filtro “${esc(st.q)}”` : ""}`;
      $("#w-tree").innerHTML = shown ? `<ul class="tree">${roots}</ul>` : `<div class="empty">No hay armas que coincidan.</div>`;
    };
    $("#w-types").addEventListener("click", (e) => {
      const b = e.target.closest("[data-w]");
      if (!b) return;
      st.i = Number(b.dataset.w);
      $$("#w-types .wtype").forEach((x) => x.setAttribute("aria-current", String(x === b)));
      draw();
    });
    $("#w-q").addEventListener("input", () => { st.q = $("#w-q").value; draw(); });
    $("#w-cap").addEventListener("change", () => { st.cap = Number($("#w-cap").value); draw(); });
    $("#w-tree").addEventListener("click", (e) => {
      const b = e.target.closest("[data-wi]");
      if (b) openWeapon(st.i, Number(b.dataset.wi));
    });
    draw();
  };

  function openWeapon(typeIdx, i) {
    const W = D.w[typeIdx], w = W.l[i];
    const fields = w.d.filter((x) => x[1] !== "" && x[1] != null);
    const parent = w.p >= 0 ? W.l[w.p] : null;
    const body = `
      <button class="btn solid close" data-close>✕ Cerrar</button>
      <div class="mhead whead">
        ${w.ic ? `<img class="wmod-img" src="${esc(w.ic)}" alt="Imagen de ${esc(w.n)}" width="150" height="150" loading="lazy" decoding="async">` : `<div class="whead-empty" aria-hidden="true">${esc((W.n || "?").slice(0, 1))}</div>`}
        <div>
          <span class="chip" style="margin-bottom:6px">${esc(W.n)} · Rareza ${rarityOf(w)}</span>
          <h3>${esc(w.n)}</h3>
          <div class="kind">${parent ? `Se mejora de: <b>${esc(parent.n)}</b>` : "Arma base del árbol"}</div>
        </div>
      </div>
      <div class="mbody">
        <div class="rows">
          ${fields.map(([k, val]) => {
            let vv = esc(String(val));
            if (k === "Elemento") vv = `<span class="chip el el-${statusSlug(String(val).split(" ")[0])}">${vv}</span>`;
            if (k === "Ranuras") vv = `<span class="chip">${vv || "ninguna"}</span>`;
            return `<div class="row"><span class="k">${esc(k)}</span><span>${vv || "—"}</span></div>`;
          }).join("")}
        </div>
        <p class="note">Los materiales de mejora solo se muestran si el juego los registra en el códice; consulta Kiranico para el desglose de piezas y rangos.</p>
        <div class="filters" style="padding:0;margin:0">
          <a class="btn solid" href="https://mhrise.kiranico.com/es/data/weapons?view=${typeIdx}" target="_blank" rel="noopener">Ver en Kiranico ↗</a>
          <button class="btn" data-close>Cerrar</button>
        </div>
      </div>`;
    openModal(body);
  }

  /* ======================================================================
     ARMADURAS
     ====================================================================== */
  const armorRank = (a) => a.r;

  RENDER.armaduras = () => {
    const v = $("#v-armaduras");
    if (v.dataset.ready) return;
    v.dataset.ready = "1";
    v.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">防具</span><h2>Armería de Kamura</h2></div>
        <p><b>${SETS.length}</b> conjuntos y <b>${armorPieceCount}</b> piezas entre rango bajo, alto y maestro.
        Busca por nombre, pieza o habilidad; despliega un conjunto para equiparlo completo o pieza a pieza.</p>
      </div>
      <div class="panel filters">
        <label class="grow">Buscar
          <input id="a-q" type="search" placeholder="Nombre, pieza o habilidad (p. ej. «Ojo crítico»)…" autocomplete="off">
        </label>
        <label>Rango
          <select id="a-rank"><option value="">Todos</option><option>Bajo</option><option>Alto</option><option>Maestro</option></select>
        </label>
        <label>Ordenar
          <select id="a-sort"><option value="name">Nombre</option><option value="rank">Rango</option><option value="def">Defensa total</option></select>
        </label>
        <button class="btn ghost" id="a-clear" type="button">Limpiar</button>
      </div>
      <p class="count" id="a-count" aria-live="polite"></p>
      <div class="sets" id="a-sets"></div>`;
    const q = $("#a-q"), rank = $("#a-rank"), sort = $("#a-sort");
    const draw = () => {
      const t = norm(q.value);
      let list = SETS.map(({ a }) => a).filter((a) =>
        (!rank.value || a.r === rank.value) &&
        (!t || norm(a.n + " " + a.p.map((p) => p[0] + " " + p[4]).join(" ")).includes(t)));
      list.sort((a, b) =>
        sort.value === "rank" ? (["Bajo", "Alto", "Maestro"].indexOf(a.r) - ["Bajo", "Alto", "Maestro"].indexOf(b.r) || a.n.localeCompare(b.n, "es"))
          : sort.value === "def" ? (setDef(b) - setDef(a) || a.n.localeCompare(b.n, "es"))
            : a.n.localeCompare(b.n, "es"));
      $("#a-count").innerHTML = `<b>${list.length}</b> conjunto${list.length === 1 ? "" : "s"}`;
      $("#a-sets").innerHTML = list.length ? list.map((a) => {
        const idx = D.a.indexOf(a);
        return `<details class="set" data-set="${idx}">
          <summary><span class="sum-name">${esc(a.n)}</span><span class="sum-meta">${esc(a.r)} · defensa ${setDef(a)}</span></summary>
          <div class="pieces">${pieceList(a).map(({ p, j }) => `<div class="piece">
            <span class="slot">${PART[p[5]] || "—"}</span>
            <span><span class="pname">${esc(p[0])}</span> <span class="chips" style="display:inline-flex;margin-left:8px">${slotChips(p[3])}</span></span>
            <span class="skills">${esc(p[4] || "sin habilidades")} · def ${esc(p[1])}</span>
          </div>`).join("")}</div>
          <div class="set-actions">
            <button class="btn solid" data-equip-set="${idx}" type="button">Equipar conjunto</button>
            ${pieceList(a).map(({ p, j }) => `<button class="btn" data-equip-piece="${idx}:${j}" type="button">${PART[p[5]] || "pieza"}</button>`).join("")}
          </div>
        </details>`;
      }).join("") : `<div class="empty">Ningún conjunto coincide.</div>`;
    };
    const sync = () => draw();
    [q, rank, sort].forEach((n) => n.addEventListener("input", sync));
    $("#a-clear").addEventListener("click", () => { q.value = rank.value = ""; sort.value = "name"; draw(); });
    $("#a-sets").addEventListener("click", (e) => {
      const s = e.target.closest("[data-equip-set]");
      if (s) { equipSet(Number(s.dataset.equipSet)); return; }
      const p = e.target.closest("[data-equip-piece]");
      if (p) { const [si, pi] = p.dataset.equipPiece.split(":").map(Number); equipPiece(si, pi); }
    });
    draw();
  };

  const setDef = (a) => pieceList(a).reduce((s, { p }) => s + Number(p[1] || 0), 0);
  const slotChips = (slots) => {
    const arr = String(slots || "").split(",").map((s) => s.trim()).filter(Boolean);
    return arr.length ? arr.map((s) => `<span class="chip">◈${esc(s)}</span>`).join("") : "";
  };

  /* ======================================================================
     MI EQUIPO
     ====================================================================== */
  const EQUIP_KEY = "codice.equipo.v1";
  const equip = (store.get(EQUIP_KEY, [null, null, null, null, null]) || []).slice(0, 5);
  while (equip.length < 5) equip.push(null);

  function equipSet(si) {
    const a = D.a[si];
    if (!a) return;
    equip.fill(null);
    pieceList(a).forEach(({ p }) => { equip[p[5]] = { set: a.n, name: p[0], def: p[1], res: p[2], slots: p[3], skills: p[4], part: p[5] }; });
    afterEquip(`Conjunto «${a.n}» equipado`);
  }
  function equipPiece(si, pi) {
    const a = D.a[si], p = a.p[pi];
    if (!a || !p || !p[0] || !p[0].trim()) return;
    equip[p[5]] = { set: a.n, name: p[0], def: p[1], res: p[2], slots: p[3], skills: p[4], part: p[5] };
    afterEquip(`Pieza «${p[0]}» equipada`);
  }
  function afterEquip(msg) {
    store.set(EQUIP_KEY, equip);
    toast(msg);
    if ($("#v-equipo").dataset.ready) RENDER.equipo();
  }

  function totals() {
    const res = [0, 0, 0, 0, 0];
    let def = 0;
    const skills = new Map();
    equip.filter(Boolean).forEach((p) => {
      // versiones anteriores del simulador guardaban "as" en lugar de "def"/"res"
      const legacy = String(p.as || "");
      def += Number(p.def != null ? p.def : (legacy.split(",")[0] || 0));
      const resStr = p.res != null ? String(p.res) : legacy.split(",").slice(1, 6).join(",") || "0, 0, 0, 0, 0";
      resStr.split(",").slice(0, 5).forEach((v, i) => { res[i] += Number(v || 0); });
      String(p.skills || "").split(",").map((s) => s.trim()).filter(Boolean).forEach((s) => {
        const cut = s.lastIndexOf(" ");
        if (cut < 0) return;
        const name = s.slice(0, cut).trim(), lvl = Number(s.slice(cut + 1));
        if (!name || !Number.isFinite(lvl)) return;
        skills.set(name, (skills.get(name) || 0) + lvl);
      });
    });
    return { def, res, skills: [...skills.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "es")) };
  }

  RENDER.equipo = () => {
    const v = $("#v-equipo");
    v.dataset.ready = "1";
    const t = totals();
    const empty = equip.every((x) => !x);
    v.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">装備</span><h2>Mi equipo</h2></div>
        <p>Simulador de conjunto con cinco piezas. Suma defensa, resistencias elementales y habilidades; el equipo se
        guarda en este navegador y puedes equipar desde la <a href="#armaduras" data-go="armaduras">armería</a>.</p>
      </div>
      <div class="loadout-layout">
        <div class="panel pad">
          <div class="slots-list">
            ${PART.map((name, i) => {
              const p = equip[i];
              return `<div class="slotrow ${p ? "" : "empty"}">
                <span class="part">${name}</span>
                <span class="val" title="${p ? esc(p.name) : ""}">${p ? esc(p.name) + " <span style='color:var(--mut);font-weight:400'>· " + esc(p.set) + "</span>" : "vacío"}</span>
              </div>`;
            }).join("")}
          </div>
          <div class="totals">
            <div class="total"><span class="k">Defensa base</span><span class="v">${t.def}</span></div>
            <div class="total"><span class="k">Piezas</span><span class="v">${equip.filter(Boolean).length}/5</span></div>
            ${EL.map((e, i) => `<div class="total"><span class="k">Res. ${EL_CAP[e]}</span><span class="v ${t.res[i] < 0 ? "neg" : ""}">${t.res[i] > 0 ? "+" : ""}${t.res[i]}</span></div>`).join("")}
          </div>
          <h3 style="font-size:1.05rem;margin:18px 0 10px">Habilidades activas <span class="m" style="color:var(--mut);font-weight:400;font-size:.8em">${t.skills.length}</span></h3>
          <div class="skilllist">${t.skills.length ? t.skills.map(([s, l]) => `<span class="skill">${esc(s)} <b>niv. ${l}</b></span>`).join("") : `<span class="chip">Aún no hay habilidades</span>`}</div>
          <div class="filters" style="padding:0;margin:18px 0 0">
            <button class="btn solid" data-go="armaduras" type="button">Ir a la armería</button>
            <button class="btn" id="eq-reset" type="button" ${empty ? "disabled" : ""}>Vaciar equipo</button>
          </div>
        </div>
        <aside class="panel pad sim-summary">
          <h3>Consejo de cazador</h3>
          <p style="color:var(--mut);font-size:.9rem;margin:0 0 12px">La defensa base no incluye las mejoras con armadura esférica ni los bonos de habilidades. Las resistencias negativas
          hacen que sufras más daño elemental: equilibra los cinco valores.</p>
          <div class="rows">
            ${EL.map((e, i) => `<div class="row" style="grid-template-columns:1fr auto"><span class="k">${EL_CAP[e]}</span><span>${t.res[i] > 0 ? "+" : ""}${t.res[i]}</span></div>`).join("")}
          </div>
        </aside>
      </div>`;
    $("#eq-reset").addEventListener("click", () => {
      equip.fill(null);
      store.set(EQUIP_KEY, equip);
      toast("Equipo vaciado");
      RENDER.equipo();
    });
  };

  /* ======================================================================
     ESTADÍSTICAS
     ====================================================================== */
  RENDER.estadisticas = () => {
    const v = $("#v-estadisticas");
    if (v.dataset.ready) return;
    v.dataset.ready = "1";
    const count = (arr, f) => {
      const m = new Map();
      arr.forEach((x) => m.set(f(x), (m.get(f(x)) || 0) + 1));
      return [...m.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0]), "es"));
    };
    const byType = count(D.m, (m) => m.t);
    const byWeak = count(D.m.flatMap((m) => m.w.split(",").map((s) => s.trim()).filter(Boolean)), (x) => x);
    const byEl = count(D.m.flatMap((m) => m.e.split(",").map((s) => s.trim()).filter(Boolean)), (x) => x);
    const byAil = count(D.m.flatMap((m) => m.a.split(",").map((s) => s.trim()).filter(Boolean)), (x) => x);
    const bigW = count(D.m.filter(isLarge).flatMap((m) => m.w.split(",").map((s) => s.trim()).filter(Boolean)), (x) => x);
    const bars = (rows, denom) => rows.map(([k, n]) => `<div class="bar-row"><span class="lbl">${esc(k)}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${(n / denom) * 100}%"></span></span><span class="num">${n}</span></div>`).join("");
    v.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">統計</span><h2>El códice en cifras</h2></div>
        <p>Un resumen cuantitativo de la base de datos: especies, debilidades, elementos y contenido de armas y armaduras.</p>
      </div>
      <div class="panel pad" style="margin-bottom:18px">
        <div class="stats">
          <div class="stat"><span class="k">Monstruos</span><span class="v">${D.m.length}</span></div>
          <div class="stat"><span class="k">Grandes / pequeños</span><span class="v">${D.m.filter(isLarge).length} / ${D.m.filter((m) => !isLarge(m)).length}</span></div>
          <div class="stat"><span class="k">Especies</span><span class="v">${byType.length}</span></div>
          <div class="stat"><span class="k">Tipos de arma</span><span class="v">${D.w.length}</span></div>
          <div class="stat"><span class="k">Armas</span><span class="v">${weaponTotal}</span></div>
          <div class="stat"><span class="k">Conjuntos</span><span class="v">${SETS.length}</span></div>
          <div class="stat"><span class="k">Piezas</span><span class="v">${armorPieceCount}</span></div>
          <div class="stat"><span class="k">Iconos de Kiranico</span><span class="v">${D.m.filter((m) => m.icon).length}</span></div>
        </div>
      </div>
      <div class="stat-cols">
        <div class="panel pad"><h3>Especies <small>nº de monstruos</small></h3>${bars(byType, byType[0][1])}</div>
        <div class="panel pad"><h3>Debilidades <small>monstruos vulnerables</small></h3>${bars(byWeak, byWeak[0][1])}</div>
        <div class="panel pad"><h3>Elemento que infligen <small>monstruos</small></h3>${bars(byEl, byEl[0]?.[1] || 1)}</div>
        <div class="panel pad"><h3>Estados que causan <small>monstruos</small></h3>${bars(byAil, byAil[0]?.[1] || 1)}</div>
        <div class="panel pad"><h3>Debilidades de los grandes <small>solo monstruos grandes</small></h3>${bars(bigW, bigW[0][1])}</div>
        <div class="panel pad"><h3>Contenido por arma <small>nº de armas</small></h3>${bars(D.w.map((w) => [w.n, w.l.length]).sort((a, b) => b[1] - a[1]), Math.max(...D.w.map((w) => w.l.length)))}</div>
      </div>`;
  };

  /* ======================================================================
     GALERÍA
     ====================================================================== */
  RENDER.galeria = () => {
    const v = $("#v-galeria");
    if (v.dataset.ready) return;
    v.dataset.ready = "1";
    v.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">図録</span><h2>Galería de monstruos</h2></div>
        <p>Los <b>${D.m.filter((m) => m.icon).length}</b> iconos descargados de <a href="https://mhrise.kiranico.com/es/data/monsters?view=lg" target="_blank" rel="noopener">Kiranico</a>.
        Pulsa uno para verlo a tamaño completo. Imágenes © Capcom.</p>
      </div>
      <div class="legend">
        <i style="--c:var(--red)">Grande / anciano</i>
        <i style="--c:var(--mut)">Pequeño</i>
      </div>
      <div class="gallery-grid" style="margin-top:14px">
        ${[...D.m].sort((a, b) => a.n.localeCompare(b.n, "es")).map((m) => m.icon
          ? `<button class="gcell" data-slug="${m.slug}" type="button" aria-label="${esc(m.n)}"><img src="${esc(m.icon)}" alt="Icono de ${esc(m.n)}" width="256" height="256" decoding="async"><span>${esc(m.n)}</span></button>`
          : "").join("")}
      </div>`;
    $("#v-galeria").addEventListener("click", (e) => {
      const b = e.target.closest("[data-slug]");
      if (b) openLightbox(b.dataset.slug);
    });
  };

  function openLightbox(slug) {
    const m = monBySlug.get(slug);
    if (!m || !m.icon) return openMonster(slug);
    const lb = $("#lightbox");
    lb.innerHTML = `<img src="${esc(m.icon)}" alt="Icono de ${esc(m.n)} en grande" width="512" height="512"><p>${esc(m.n)} · © Capcom</p>`;
    if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
    lb.addEventListener("click", () => lb.close(), { once: true });
  }

  /* ======================================================================
     CRÉDITOS
     ====================================================================== */
  RENDER.creditos = () => {
    const v = $("#v-creditos");
    if (v.dataset.ready) return;
    v.dataset.ready = "1";
    v.innerHTML = `
      <div class="pagehead">
        <div class="seal-title"><span class="k">出典</span><h2>Créditos y fuentes</h2></div>
        <p>Este códice es una obra de aficionado sin ánimo de lucro. Todos los monstruos, iconos y nombres pertenecen a sus autores.</p>
      </div>
      <div class="dl">
        <div class="card">
          <h3>Imágenes e iconos</h3>
          <p>Los ${D.m.filter((m) => m.icon).length} iconos de monstruos, los iconos de objetos y 3 799 miniaturas de armas proceden de <a href="https://mhrise.kiranico.com/es/data/monsters?view=lg" target="_blank" rel="noopener">Kiranico</a>,
          la base de datos de <em>Monster Hunter Rise: Sunbreak</em>. Las 109 miniaturas de armas que faltan en Kiranico se tomaron de la
          <a href="https://monsterhunterrise.wiki.fextralife.com/" target="_blank" rel="noopener">wiki de Fextralife</a> y 17 de
          <a href="https://game8.co/games/Monster-Hunter-Rise/" target="_blank" rel="noopener">Game8</a>. Los 100 iconos de logros proceden de
          <a href="http://mhrise.mhrice.info/misc/award.html" target="_blank" rel="noopener">MHRice</a>. Se incluyen solo para ilustrar el códice.
          El fondo de la página es una ilustración de carga de <em>Monster Hunter Rise</em> y se usa únicamente como ambientación.
          Todos los derechos sobre los personajes, criaturas, imágenes y nombres son de <b>Capcom Co., Ltd.</b></p>
          <p style="margin-top:10px">Monster Hunter® y Monster Hunter Rise: Sunbreak® son marcas de Capcom. Iconos © Capcom. Datos de monstruos, objetos e iconos: Kiranico; miniaturas de armas: Kiranico, Fextralife y Game8; iconos de logros: MHRice.</p>
        </div>
        <div class="card">
          <h3>Datos del códice</h3>
          <p>Estadísticas de monstruos, árboles de las 14 armas y ${SETS.length} conjuntos de armadura tomados del
          «Códice de Kamura» original y reordenados en esta edición. Los valores están en español y se refieren a la versión 16.0.0.</p>
          <p style="margin-top:10px">La Guía de caza combina las debilidades elementales del monstruo con la sinergia de habilidades de los conjuntos para proponer armas y builds orientativas; no es una tier list oficial.</p>
          <p style="margin-top:10px">El manual de objetos, recetas, fuentes y adornos usa Kiranico (v16.0.0): 1764 objetos, 99 recetas de mezcla,
          243 adornos con sus habilidades y materiales, y sus usos y localizaciones. Los dangos y sus habilidades también salen de Kiranico.
          Las 85 peticiones y sus recompensas proceden de <a href="http://mhrise.mhrice.info/villager_request.html" target="_blank" rel="noopener">MHRice</a>.
          Los 100 logros y sus requisitos se basan en guías de la comunidad (Game8, TheGamer y Fextralife); los nombres e iconos de premios son de MHRice.
          La sección de captura resume las mecánicas del juego con apoyo de guías de la comunidad (Game8 y Nintendo).</p>
          <p style="margin-top:10px">Las debilidades son orientativas: varían por rango y parte del cuerpo. Verifica siempre en Kiranico.</p>
        </div>
        <div class="card">
          <h3>Uso de la obra</h3>
          <ul>
            <li>Proyecto de aficionado, gratuito y no oficial.</li>
            <li>No afiliado a Capcom, Kiranico, Fextralife, Game8 ni MHRice.</li>
            <li>Sin ánimo de lucro.</li>
            <li>Usa el <span class="kbd">/</span> para buscar y las pestañas para cambiar de sección.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Créditos de la comunidad</h3>
          <p>Título y estructura dedicados a la saga <em>Monster Hunter</em>. Agradecimientos a la comunidad de cazadores en español,
          a Kiranico por mantener su base de datos accesible, a MHRice por los datos de las peticiones y los iconos de logros,
          y a Fextralife y Game8 por las miniaturas de armas que faltaban y las guías de logros.</p>
        </div>
      </div>`;
  };

  /* ------------------------------------------------------------ modal / toast */
  const modal = $("#modal");
  function openModal(html) {
    modal.innerHTML = `<div style="padding:22px">${html}</div>`;
    if (typeof modal.showModal === "function") {
      if (!modal.open) modal.showModal();
    } else modal.setAttribute("open", "");
    modal.scrollTop = 0;
    const closeBtn = $("[data-close]", modal);
    if (closeBtn) closeBtn.focus();
    modal.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => modal.close()));
  }
  document.addEventListener("keydown", (e) => {
    if (e.key >= "1" && e.key <= "8" && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName) && !$("#modal[open]")) {
      go(VIEWS[Number(e.key) - 1]);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName) && !$("#modal[open]")) {
      e.preventDefault();
      const t = $(".tab[aria-selected='true']");
      const v = t ? t.dataset.view : "bestiario";
      if (v === "bestiario") { go("bestiario"); $("#b-q")?.focus(); }
      else { const inp = $("#" + (v === "armas" ? "w-q" : v === "armaduras" ? "a-q" : "")); inp?.focus(); }
    }
    if (e.key === "Escape" && $("#modal[open]")) modal.close();
  });
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  /* ------------------------------------------------------------ tema */
  const themeBtn = $("#theme");
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    store.set("codice.tema", t);
    themeBtn.textContent = t === "dark" ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", t === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
    themeBtn.title = themeBtn.getAttribute("aria-label");
  }
  const savedTheme = store.get("codice.tema", null);
  const sysDark = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (sysDark ? "dark" : "light"));
  themeBtn.addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

  /* ------------------------------------------------------------ arranque */
  document.addEventListener("click", (e) => {
    const goEl = e.target.closest("[data-go]");
    if (goEl) { e.preventDefault(); go(goEl.dataset.go); }
    const itemEl = e.target.closest("[data-item]");
    if (itemEl) { e.preventDefault(); openItem(itemEl.dataset.item); }
  });
  $("#header-search").addEventListener("input", (e) => {
    go("bestiario");
    const q = $("#b-q");
    if (q) { q.value = e.target.value; q.dispatchEvent(new Event("input")); }
  });
  $$(".tab").forEach((t) => t.addEventListener("click", () => go(t.dataset.view)));
  const initial = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "bestiario";
  go(initial);
  window.addEventListener("hashchange", () => go(location.hash.slice(1), { smooth: true }));
})();

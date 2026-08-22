/* ═══════════════════════════════════════════════════════════════
   BOQAEE MARBLE — CONFIGURACIÓN Y CATÁLOGO (HE/EN)
   ═══════════════════════════════════════════════════════════════
   ⚠️ EDITAR AQUÍ:

   1. PHONE: número de WhatsApp del negocio, formato internacional
      sin "+" ni espacios. Ejemplo Israel: '972501234567'.

   2. CATALOG: catálogo REAL de los 13 proveedores de Boqaee Marble
      (11 de gres porcelánico/piedra sinterizada + 2 de cuarzo).
      Fotos reales descargadas de las webs oficiales de cada
      fabricante (o de sus distribuidores autorizados) — Boqaee
      Marble es proveedor de estas marcas desde hace años y tiene
      permiso de uso de su material gráfico.

      - name:      nombre comercial real del producto
      - supplier:  proveedor real (dato INTERNO — ver nota abajo,
                   nunca se muestra en la UI)
      - type:      'porcelain' | 'quartz'
      - style:     estilo visual — 'marble' | 'stone' | 'concrete' |
                   'onyx' | 'wood' | 'solid' — clasificado a partir
                   de la foto real de cada producto (no del nombre)
      - color:     'white'|'black'|'gray'|'beige'|'brown'|'gold'|
                   'blue'|'green'
      - thickness: array de números (grosor de plancha, vacío si
                   la fuente no lo especificaba)
      - unit:      'mm' | 'cm'
      - img:       ruta de la foto real en img/catalog/<proveedor>/
      - featured:  true en los ~8 productos destacados en portada
      - exclusive: true en EL producto "Exclusivo del mes"

      ⚠️ Un puñado de nombres originales no tenían foto verificable
      en la web del fabricante — en esos casos se sustituyó por OTRO
      producto real del MISMO proveedor con foto confirmada (nunca
      se inventó ninguna). Ver nota de sesión en el vault para el
      detalle de fuentes y sustituciones.

   3. SUPPLIERS: dato INTERNO — quiénes son los 13 fabricantes reales.
      Boqaee Marble trabaja con marcas internacionales de primer
      nivel pero NO expone qué fabricante hay detrás de cada
      producto: así el catálogo se navega por ESTILO VISUAL (mármol,
      piedra natural, hormigón, ónix, madera, color liso) en vez de
      por marca, y el cliente pide presupuesto a Boqaee — no al
      fabricante. Este array ya no se renderiza en la página.
   ═══════════════════════════════════════════════════════════════ */

const PHONE = '972500000000'; // ⚠️ CAMBIAR por el número real de WhatsApp

const WA_DEFAULT_MSG = 'היי, הגעתי מהאתר של שיש אחים בוקאעי ואשמח לקבל פרטים והצעת מחיר.';
const WA_DEFAULT_MSG_EN = "Hi! I found you through the Boqaee Marble website and I'd love to get more details and a quote.";

/* ── Diccionario de traducción HE/EN por código ── */
const LABELS = {
  type: {
    porcelain: { he: 'גרניט פורצלן', en: 'Porcelain' },
    quartz:    { he: 'קוורץ',        en: 'Quartz' }
  },
  style: {
    marble:   { he: 'שיש',           en: 'Marble' },
    stone:    { he: 'אבן טבעית',      en: 'Natural Stone' },
    concrete: { he: 'בטון',          en: 'Concrete' },
    onyx:     { he: 'אוניקס',        en: 'Onyx' },
    wood:     { he: 'עץ',            en: 'Wood' },
    solid:    { he: 'צבע אחיד',       en: 'Solid Color' }
  },
  color: {
    white: { he: 'לבן',  en: 'White' },
    black: { he: 'שחור', en: 'Black' },
    gray:  { he: 'אפור', en: 'Gray' },
    beige: { he: 'בז׳',  en: 'Beige' },
    brown: { he: 'חום',  en: 'Brown' },
    gold:  { he: 'זהב',  en: 'Gold' },
    blue:  { he: 'כחול', en: 'Blue' },
    green: { he: 'ירוק', en: 'Green' }
  }
};

/* ── Proveedores reales — dato INTERNO, no se renderiza en la UI ── */
const SUPPLIERS = [
  { id: 'Florim', country: 'איטליה', countryEn: 'Italy',
    he: 'ענקית הפורצלן האיטלקית. קו Florim Stone למשטחי מטבח בגמר שיש, אבן וצבע אחיד.',
    en: 'Italian porcelain giant. The Florim Stone line for kitchen countertops in marble, stone and solid-color finishes.' },
  { id: 'Ascale', country: 'ספרד', countryEn: 'Spain',
    he: 'מבית קבוצת STN/Tau הספרדית. פורצלן בגודל גדול ב-30 גוונים על פני קולקציות שיש, אבן, בטון, עץ ומתכת.',
    en: 'By the Spanish STN/Tau group. Large-format porcelain in 30 colors across marble, stone, cement, wood and metal collections.' },
  { id: 'Laminam', country: 'איטליה', countryEn: 'Italy',
    he: 'החלוצה האיטלקית של פלטות הפורצלן הדקות בגודל ענק. קולקציות שיש, אבן, בטון, עץ ומתכת.',
    en: 'The Italian pioneer of ultra-thin large-format porcelain slabs. Marble, stone, concrete, wood and metal collections.' },
  { id: 'Level', country: 'איטליה', countryEn: 'Italy',
    he: 'מבית Emilgroup האיטלקית. פלטות פורצלן ענקיות עד 160×320 ס״מ בגימור שיש, אבן, בטון וצבע אחיד.',
    en: "By Italy's Emilgroup. Large-format porcelain slabs up to 160×320 cm in marble, stone, concrete and solid-color finishes." },
  { id: 'Polostone', country: 'איטליה', countryEn: 'Italy',
    he: 'משטחי פורצלן איכותיים בשיתוף Tile Israel, בהשראת שיש איטלקי, בטון אדריכלי וטרוונטין טבעי.',
    en: "Premium porcelain surfaces, partnered with Tile Israel, inspired by Italian marble, architectural concrete and natural travertine." },
  { id: 'Atlas Plan', country: 'איטליה', countryEn: 'Italy',
    he: 'המותג של Atlas Concorde לפלטות פורצלן גדולות (מאז 2017), עד 162×324 ס״מ, בגימורי שיש, אבן ובטון.',
    en: "Atlas Concorde's large-format porcelain slab brand (since 2017), up to 162×324 cm, in marble, stone and cement finishes." },
  { id: 'Infinity Surfaces', country: 'איטליה', countryEn: 'Italy',
    he: 'פלטות פורצלן גדולות (160×320 ס״מ) בהשראת שיש קלקטה וסטטואריו, בגמרים מבריק, מט וסאטן.',
    en: "Large-format porcelain slabs (160×320 cm) inspired by Calacatta and Statuario marble, in polished, matte and satin finishes." },
  { id: 'Dekton', country: 'ספרד', countryEn: 'Spain',
    he: 'מבית Cosentino. פני שטח סינטרים אולטרה-קומפקטיים, עם קולקציות חדשות כל שנה (2026: Amazonik, Artik Nodes, Nomak).',
    en: 'By Cosentino. Ultra-compact sintered surfaces, with new collections launched every year (2026: Amazonik, Artik Nodes, Nomak).' },
  { id: 'Primo Top', country: 'לא מאומת', countryEn: 'Not verified',
    he: 'קו גרניט פורצלן המיובא ומשווק בישראל ע״י פרימייר סטון, ב-72 גוונים, בעל תקן ISO 9001:2015.',
    en: 'Porcelain granite line imported and distributed in Israel by Premier Stone, in 72 shades, ISO 9001:2015 certified.' },
  { id: 'Fondovalle', country: 'איטליה', countryEn: 'Italy',
    he: 'יצרנית פורצלן איטלקית. קולקציית Infinito 2.0 בהשראת שיש קלקטה, בגדלים גדולים עד 160×320 ס״מ.',
    en: 'Italian porcelain manufacturer. The Infinito 2.0 collection inspired by Calacatta marble, in large formats up to 160×320 cm.' },
  { id: 'Coverlam', country: 'ספרד', countryEn: 'Spain',
    he: 'מבית Grespania הספרדית. קו Coverlam Top למשטחי מטבח, ב-27 גוונים בהשראת שיש, בטון ועץ.',
    en: "By Spain's Grespania. The Coverlam Top line for kitchen countertops, in 27 colors inspired by marble, cement and wood." },
  { id: 'Caesarstone', country: 'ישראל', countryEn: 'Israel',
    he: 'המותג הישראלי המוביל בעולם לקוורץ. מעל 60 גוונים ב-8 קולקציות — כאן מוצגים הנבחרים הפופולריים.',
    en: "Israel's world-leading quartz brand. 60+ colors across 8 collections — the ones shown here are the current top sellers." },
  { id: 'Anova Quartz', country: 'ישראל', countryEn: 'Israel',
    he: 'יבואנית ומשווקת קוורץ ישראלית, עם מעל 70 דגמים לפי קוד — צרו קשר לקבלת קטלוג הדגמים המלא והמדגמים.',
    en: 'Israeli quartz importer and distributor, with 70+ models by code — contact us for the full model catalog and physical samples.' }
];

/* ── Catálogo real (127 productos, clasificados por estilo visual real) ── */
const CATALOG = [
  // ═══ ASCALE — mm 6/12/20 ═══
  { name: 'Allure Black', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'black', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/allure-black.jpg' },
  { name: 'Alpi White', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'white', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/alpi-white.jpg' },
  { name: 'Arizona Sand', supplier: 'Ascale', type: 'porcelain', style: 'stone', color: 'beige', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/arizona-sand.jpg' },
  { name: 'Armani Silver', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'gray', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/armani-silver.jpg' },
  { name: 'Belvedere Black', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'black', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/belvedere.jpg' },
  { name: 'Boreal Sand', supplier: 'Ascale', type: 'porcelain', style: 'wood', color: 'beige', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/boreal-sand.jpg' },
  { name: 'Boreal Umber', supplier: 'Ascale', type: 'porcelain', style: 'wood', color: 'brown', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/boreal-umber.jpg' },
  { name: 'Cardoso Gray', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'gray', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/cardoso-gray.jpg' },
  { name: 'Borgogna Silver', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'gray', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/ceppo-di-gre.jpg' },
  { name: 'Cosmopolita Gray', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'gray', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/cosmopolita-gray.jpg' },
  { name: 'Varese Onice', supplier: 'Ascale', type: 'porcelain', style: 'onyx', color: 'beige', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/cosmopolita-ivory.jpg' },
  { name: 'Cosmopolita Silver', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'gray', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/cosmopolita-silver.jpg' },
  { name: 'Crotone Pulpis', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'brown', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/crotone-pulpis.jpg' },
  { name: 'Tivoli White', supplier: 'Ascale', type: 'porcelain', style: 'onyx', color: 'white', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/crystal-lux-white.jpg' },
  { name: 'Ducal Gold', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'gold', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/ducal-gold.jpg' },
  { name: 'Etna Black', supplier: 'Ascale', type: 'porcelain', style: 'solid', color: 'black', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/etna-black.jpg' },
  { name: 'Grassi White', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'white', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/grassi-white.jpg' },
  { name: 'Grum Black', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'black', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/grum-black.jpg' },
  { name: 'Labradorite Blue', supplier: 'Ascale', type: 'porcelain', style: 'onyx', color: 'blue', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/labradorite.jpg', featured: true },
  { name: 'Bianco Lasa', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'white', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/lasa.jpg' },
  { name: 'Lucca Gold', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'gold', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/lucca-gold.jpg' },
  { name: 'Macchia Vecchia Gold', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'gold', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/macchia-vecchia.jpg' },
  { name: 'Marquina', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'black', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/marquina.jpg' },
  { name: 'Montblanc White', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'white', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/montblanc.jpg' },
  { name: 'Moon Black', supplier: 'Ascale', type: 'porcelain', style: 'onyx', color: 'black', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/moon-black.jpg' },
  { name: 'Torano Statuario', supplier: 'Ascale', type: 'porcelain', style: 'marble', color: 'white', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/new-torano-statuario.jpg' },
  { name: 'Monteclemo Black', supplier: 'Ascale', type: 'porcelain', style: 'onyx', color: 'black', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/onice-black.jpg' },
  { name: 'Onice Blue', supplier: 'Ascale', type: 'porcelain', style: 'onyx', color: 'blue', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/onice-blue.jpg' },
  { name: 'Onice White Matt', supplier: 'Ascale', type: 'porcelain', style: 'onyx', color: 'white', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/onice-lux-white.jpg' },
  { name: 'Amazzonite', supplier: 'Ascale', type: 'porcelain', style: 'onyx', color: 'green', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/ascale/onice-seagreen.jpg', featured: true },

  // ═══ POLOSTONE — mm 12 ═══
  { name: 'Beton Dark', supplier: 'Polostone', type: 'porcelain', style: 'concrete', color: 'gray', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/beton-dark.jpg', featured: true },
  { name: 'Beton Light', supplier: 'Polostone', type: 'porcelain', style: 'concrete', color: 'gray', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/beton-light.jpg' },
  { name: 'Beton White', supplier: 'Polostone', type: 'porcelain', style: 'concrete', color: 'white', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/beton-white.jpg' },
  { name: 'Concrete Dark', supplier: 'Polostone', type: 'porcelain', style: 'concrete', color: 'gray', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/concrete-dark.jpg' },
  { name: 'Concrete Gray', supplier: 'Polostone', type: 'porcelain', style: 'concrete', color: 'gray', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/concrete-gray.jpg' },
  { name: 'Concrete Light', supplier: 'Polostone', type: 'porcelain', style: 'concrete', color: 'gray', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/concrete-light.jpg' },
  { name: 'Calacatta Black', supplier: 'Polostone', type: 'porcelain', style: 'marble', color: 'black', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/calacatta-black.jpg' },
  { name: 'Calacatta Borghini', supplier: 'Polostone', type: 'porcelain', style: 'marble', color: 'white', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/calacatta-borghini.jpg' },
  { name: 'Calacatta Delicato', supplier: 'Polostone', type: 'porcelain', style: 'marble', color: 'white', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/calacatta-delicato.jpg' },
  { name: 'Calacatta Lincoln', supplier: 'Polostone', type: 'porcelain', style: 'marble', color: 'white', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/calacatta-lincoln.jpg' },
  { name: 'Carrara Arabescato', supplier: 'Polostone', type: 'porcelain', style: 'marble', color: 'white', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/carrara-arabescato.jpg' },
  { name: 'Carrara Bianco', supplier: 'Polostone', type: 'porcelain', style: 'marble', color: 'white', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/carrara-bianco.jpg' },
  { name: 'Carrara Delicato', supplier: 'Polostone', type: 'porcelain', style: 'marble', color: 'white', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/carrara-delicato.jpg' },
  { name: 'Cremo Delicato', supplier: 'Polostone', type: 'porcelain', style: 'marble', color: 'beige', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/cremo-delicato.jpg' },
  { name: 'Dolomiti Bianco', supplier: 'Polostone', type: 'porcelain', style: 'marble', color: 'white', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/dolomiti-bianco.jpg' },
  { name: 'Dover White', supplier: 'Polostone', type: 'porcelain', style: 'marble', color: 'white', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/dover-white.jpg' },
  { name: 'Buxy Dark', supplier: 'Polostone', type: 'porcelain', style: 'concrete', color: 'brown', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/buxy-dark.jpg' },
  { name: 'Buxy Light', supplier: 'Polostone', type: 'porcelain', style: 'concrete', color: 'beige', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/buxy-light.jpg' },
  { name: 'Cardostone Gray', supplier: 'Polostone', type: 'porcelain', style: 'stone', color: 'gray', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/cardostone-grey.jpg' },
  { name: 'Ceppo di Gre', supplier: 'Polostone', type: 'porcelain', style: 'stone', color: 'gray', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/ceppo-di-gre.jpg' },
  { name: 'Cristallo Natural', supplier: 'Polostone', type: 'porcelain', style: 'onyx', color: 'white', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/cristallo-natural.jpg' },
  { name: 'Desert Gray', supplier: 'Polostone', type: 'porcelain', style: 'stone', color: 'gray', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/desert-gray.jpg' },
  { name: 'Desert Ivory', supplier: 'Polostone', type: 'porcelain', style: 'stone', color: 'beige', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/desert-ivory.jpg' },
  { name: 'Desert White', supplier: 'Polostone', type: 'porcelain', style: 'stone', color: 'white', thickness: [12], unit: 'mm', img: 'img/catalog/polostone/desert-white.jpg' },

  // ═══ PRIMO TOP — 72 גוונים, 26 מתועדים ═══
  { name: 'Marrazi White 801', supplier: 'Primo Top', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/primotop/marrazi-white-801.jpg' },
  { name: 'Dolmite Bianco 802', supplier: 'Primo Top', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/primotop/dolmite-bianco-802.jpg' },
  { name: 'Dubai 803', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/primotop/dubai-803.jpg' },
  { name: 'Warm Crystalo 804', supplier: 'Primo Top', type: 'porcelain', style: 'onyx', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/primotop/warm-crystalo-804.jpg' },
  { name: 'Zara Beige 805', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/primotop/zara-beige-805.jpg' },
  { name: 'Chianti Ivory 806', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/primotop/chianti-ivory-806.jpg' },
  { name: 'French White 807', supplier: 'Primo Top', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/primotop/french-white-807.jpg' },
  { name: 'Fontaine 808', supplier: 'Primo Top', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/primotop/fontaine-808.jpg' },
  { name: 'Elysees 809', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/primotop/elysees-809.jpg' },
  { name: 'Cream Travertine 810', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/primotop/cream-travertine-810.jpg' },
  { name: 'White Travertine 811', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/primotop/white-travertine-811.jpg' },
  { name: 'Premium Taj Mahal 812', supplier: 'Primo Top', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/primotop/premium-taj-mahal-812.jpg' },
  { name: 'Limestone 813', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/primotop/limestone-813.jpg' },
  { name: 'Cement White 814', supplier: 'Primo Top', type: 'porcelain', style: 'concrete', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/primotop/cement-white-814.jpg' },
  { name: 'Ice Bianco 815', supplier: 'Primo Top', type: 'porcelain', style: 'onyx', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/primotop/ice-bianco-815.jpg' },
  { name: 'Crystalo Ice 816', supplier: 'Primo Top', type: 'porcelain', style: 'onyx', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/primotop/crystalo-ice-816.jpg' },
  { name: 'Marita Grey 817', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'gray', thickness: [], unit: 'mm', img: 'img/catalog/primotop/marita-grey-817.jpg' },
  { name: 'Marita Beige 818', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/primotop/marita-beige-818.jpg' },
  { name: 'Limestone 819', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/primotop/limestone-819.jpg' },
  { name: 'Bosco 820', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'brown', thickness: [], unit: 'mm', img: 'img/catalog/primotop/bosco-820.jpg' },
  { name: 'Silver Clouds 821', supplier: 'Primo Top', type: 'porcelain', style: 'marble', color: 'gray', thickness: [], unit: 'mm', img: 'img/catalog/primotop/silver-clouds-821.jpg' },
  { name: 'Taj Mahal 822', supplier: 'Primo Top', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/primotop/taj-mahal-822.jpg' },
  { name: 'Royal Beige 823', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/primotop/royal-beige-823.jpg' },
  { name: 'Onice 824', supplier: 'Primo Top', type: 'porcelain', style: 'onyx', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/primotop/onice-824.jpg' },
  { name: 'Elegant Bianco 825', supplier: 'Primo Top', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/primotop/elegant-bianco-825.jpg' },
  { name: 'Santorini Beige 826', supplier: 'Primo Top', type: 'porcelain', style: 'stone', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/primotop/santorini-beige-826.jpg' },

  // ═══ FONDOVALLE — Infinito 2.0 ═══
  { name: 'Calacatta Gold', supplier: 'Fondovalle', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/fondovalle/calacatta-gold.jpg', featured: true },
  { name: 'Capraia', supplier: 'Fondovalle', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/fondovalle/capraia.jpg' },
  { name: 'Calacatta Viola', supplier: 'Fondovalle', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/fondovalle/calacatta-viola.jpg' },
  { name: 'Fior di Bosco', supplier: 'Fondovalle', type: 'porcelain', style: 'marble', color: 'gray', thickness: [], unit: 'mm', img: 'img/catalog/fondovalle/fior-di-bosco.jpg' },
  { name: 'Onice White', supplier: 'Fondovalle', type: 'porcelain', style: 'onyx', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/fondovalle/onice-white.jpg' },

  // ═══ COVERLAM ═══
  { name: 'Surface Ivory', supplier: 'Coverlam', type: 'porcelain', style: 'solid', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/coverlam/surface-ivory.jpg' },
  { name: 'Surface Sand', supplier: 'Coverlam', type: 'porcelain', style: 'solid', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/coverlam/surface-sand.jpg' },
  { name: 'Surface Sienna', supplier: 'Coverlam', type: 'porcelain', style: 'solid', color: 'brown', thickness: [], unit: 'mm', img: 'img/catalog/coverlam/surface-sienna.jpg' },
  { name: 'Surface Cement', supplier: 'Coverlam', type: 'porcelain', style: 'concrete', color: 'gray', thickness: [], unit: 'mm', img: 'img/catalog/coverlam/surface-cement.jpg' },
  { name: 'Surface Sage', supplier: 'Coverlam', type: 'porcelain', style: 'solid', color: 'green', thickness: [], unit: 'mm', img: 'img/catalog/coverlam/surface-sage.jpg' },
  { name: 'Surface Cobalt', supplier: 'Coverlam', type: 'porcelain', style: 'solid', color: 'blue', thickness: [], unit: 'mm', img: 'img/catalog/coverlam/surface-cobalt.jpg' },
  { name: 'Camouflage', supplier: 'Coverlam', type: 'porcelain', style: 'concrete', color: 'white', thickness: [10.5, 12, 20], unit: 'mm', img: 'img/catalog/coverlam/camouflage.jpg' },
  { name: 'Corinto', supplier: 'Coverlam', type: 'porcelain', style: 'marble', color: 'white', thickness: [10.5, 12, 20], unit: 'mm', img: 'img/catalog/coverlam/corinto.jpg' },

  // ═══ INFINITY SURFACES — mm 6/12/20 ═══
  { name: 'Calacatta Viola', supplier: 'Infinity Surfaces', type: 'porcelain', style: 'marble', color: 'white', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/infinity/calacatta-viola.jpg' },
  { name: 'Statuario Principe', supplier: 'Infinity Surfaces', type: 'porcelain', style: 'marble', color: 'white', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/infinity/statuario-principe.jpg' },
  { name: 'Sahara Noir', supplier: 'Infinity Surfaces', type: 'porcelain', style: 'marble', color: 'black', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/infinity/sahara-noir.jpg', exclusive: true },
  { name: 'Nero Marquinia', supplier: 'Infinity Surfaces', type: 'porcelain', style: 'marble', color: 'black', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/infinity/nero-marquinia.jpg', featured: true },
  { name: 'Classic Statuario', supplier: 'Infinity Surfaces', type: 'porcelain', style: 'marble', color: 'white', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/infinity/classic-statuario.jpg' },
  { name: 'Calacatta Magnifico', supplier: 'Infinity Surfaces', type: 'porcelain', style: 'marble', color: 'white', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/infinity/calacatta-magnifico.jpg' },
  { name: 'Panda White', supplier: 'Infinity Surfaces', type: 'porcelain', style: 'marble', color: 'white', thickness: [6, 12, 20], unit: 'mm', img: 'img/catalog/infinity/panda-white.jpg' },

  // ═══ LAMINAM ═══
  { name: 'Bianco Statuario Venato', supplier: 'Laminam', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/laminam/bianco-statuario-venato.jpg' },
  { name: 'Statuario Altissimo', supplier: 'Laminam', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/laminam/statuario-altissimo.jpg' },
  { name: 'Invisible White', supplier: 'Laminam', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/laminam/invisible-white.jpg' },
  { name: 'Diamond Cream', supplier: 'Laminam', type: 'porcelain', style: 'marble', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/laminam/diamond-cream.jpg' },
  { name: 'Pietra di Savoia Perla', supplier: 'Laminam', type: 'porcelain', style: 'stone', color: 'gray', thickness: [], unit: 'mm', img: 'img/catalog/laminam/pietra-di-savoia-perla.jpg', featured: true },
  { name: 'Pietra di Savoia Grigia', supplier: 'Laminam', type: 'porcelain', style: 'stone', color: 'gray', thickness: [], unit: 'mm', img: 'img/catalog/laminam/pietra-di-savoia-grigia.jpg' },
  { name: 'Travertino Grigio Venato', supplier: 'Laminam', type: 'porcelain', style: 'stone', color: 'gray', thickness: [], unit: 'mm', img: 'img/catalog/laminam/travertino-grigio-venato.jpg' },
  { name: 'Nero Greco', supplier: 'Laminam', type: 'porcelain', style: 'marble', color: 'black', thickness: [], unit: 'mm', img: 'img/catalog/laminam/nero-greco.jpg' },
  { name: 'Noir Desir', supplier: 'Laminam', type: 'porcelain', style: 'marble', color: 'black', thickness: [], unit: 'mm', img: 'img/catalog/laminam/noir-desir.jpg' },
  { name: 'Nero Assoluto', supplier: 'Laminam', type: 'porcelain', style: 'solid', color: 'black', thickness: [], unit: 'mm', img: 'img/catalog/laminam/nero-assoluto.jpg', featured: true },
  { name: 'Nero', supplier: 'Laminam', type: 'porcelain', style: 'solid', color: 'black', thickness: [], unit: 'mm', img: 'img/catalog/laminam/nero.jpg' },

  // ═══ DEKTON — colecciones 2026 ═══
  { name: 'Amazonik', supplier: 'Dekton', type: 'porcelain', style: 'wood', color: 'brown', thickness: [], unit: 'mm', img: 'img/catalog/dekton/amazonik.jpg', featured: true },
  { name: 'Artik Nodes — Inuk', supplier: 'Dekton', type: 'porcelain', style: 'onyx', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/dekton/artik-nodes-inuk.jpg' },
  { name: 'Artik Nodes — Borealis', supplier: 'Dekton', type: 'porcelain', style: 'onyx', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/dekton/artik-nodes-borealis.jpg' },
  { name: 'Artik Nodes — Bering', supplier: 'Dekton', type: 'porcelain', style: 'onyx', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/dekton/artik-nodes-bering.jpg' },
  { name: 'Nomak — Evok', supplier: 'Dekton', type: 'porcelain', style: 'marble', color: 'gray', thickness: [], unit: 'mm', img: 'img/catalog/dekton/nomak-evok.jpg' },
  { name: 'Nomak — Keena', supplier: 'Dekton', type: 'porcelain', style: 'marble', color: 'white', thickness: [], unit: 'mm', img: 'img/catalog/dekton/nomak-keena.jpg' },
  { name: 'Nomak — Thala', supplier: 'Dekton', type: 'porcelain', style: 'marble', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/dekton/nomak-thala.jpg' },

  // ═══ ATLAS PLAN ═══
  { name: 'Boost Mineral Grey', supplier: 'Atlas Plan', type: 'porcelain', style: 'stone', color: 'gray', thickness: [], unit: 'mm', img: 'img/catalog/atlasplan/boost-mineral-grey.jpg' },
  { name: 'Boost Stone Ivory', supplier: 'Atlas Plan', type: 'porcelain', style: 'stone', color: 'beige', thickness: [], unit: 'mm', img: 'img/catalog/atlasplan/boost-stone-ivory.jpg' },

  // ═══ FLORIM ═══
  { name: 'Solid Graphite', supplier: 'Florim', type: 'porcelain', style: 'solid', color: 'black', thickness: [12], unit: 'mm', img: 'img/catalog/florim/solid-graphite.jpg' },
  { name: 'Marble White', supplier: 'Florim', type: 'porcelain', style: 'marble', color: 'white', thickness: [12], unit: 'mm', img: 'img/catalog/florim/marble-white.jpg' },

  // ═══ CAESARSTONE — cm 2/3, top-sellers 2026 ═══
  { name: 'Empira White 5151', supplier: 'Caesarstone', type: 'quartz', style: 'marble', color: 'white', thickness: [2, 3], unit: 'cm', img: 'img/catalog/caesarstone/empira-white-5151.jpg' },
  { name: 'Calacatta Nuvo 5131', supplier: 'Caesarstone', type: 'quartz', style: 'marble', color: 'white', thickness: [2, 3], unit: 'cm', img: 'img/catalog/caesarstone/calacatta-nuvo-5131.jpg' },
  { name: 'Statuario Maximus 5031', supplier: 'Caesarstone', type: 'quartz', style: 'marble', color: 'white', thickness: [2, 3], unit: 'cm', img: 'img/catalog/caesarstone/statuario-maximus-5031.jpg' },
  { name: 'White Attica 5143', supplier: 'Caesarstone', type: 'quartz', style: 'marble', color: 'white', thickness: [2, 3], unit: 'cm', img: 'img/catalog/caesarstone/white-attica-5143.jpg' },
  { name: 'Pure White 1141', supplier: 'Caesarstone', type: 'quartz', style: 'solid', color: 'white', thickness: [2, 3], unit: 'cm', img: 'img/catalog/caesarstone/pure-white-1141.jpg' }
];

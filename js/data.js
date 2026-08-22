/* ═══════════════════════════════════════════════════════════════
   BOQAEE MARBLE — CONFIGURACIÓN Y CATÁLOGO DE PROVEEDORES (HE/EN)
   ═══════════════════════════════════════════════════════════════
   ⚠️ EDITAR AQUÍ:

   1. PHONE: número de WhatsApp del negocio, formato internacional
      sin "+" ni espacios. Ejemplo Israel: '972501234567'.

   2. CATALOG: catálogo REAL de los 13 proveedores de Boqaee Marble
      (11 de gres porcelánico/piedra sinterizada + 2 de cuarzo).
      Cada producto usa CÓDIGOS internos (no texto) que se traducen
      a HE/EN mediante el diccionario LABELS de más abajo — así no
      hay que escribir cada texto dos veces.

      - name:      nombre comercial real del producto (igual en
                   ambos idiomas — son nombres de marca en inglés)
      - supplier:  nombre del proveedor (debe existir en SUPPLIERS)
      - type:      'porcelain' | 'quartz'
      - color:     'white'|'black'|'gray'|'beige'|'brown'|'gold'|
                   'blue'|'green'
      - thickness: array de números (grosor de plancha)
      - unit:      'mm' | 'cm'

      Todos los nombres, colecciones y colores están investigados
      y verificados en las webs oficiales de cada proveedor (ver
      nota de sesión en el vault para las fuentes). El grosor se
      deja vacío ([]) cuando la fuente no lo especificaba — mejor
      no indicar un dato que no está confirmado.

   3. SUPPLIERS: los 13 proveedores con una descripción real y
      breve de cada uno (mostrados en la sección "Proveedores").

   ⚠️ Los colores son la FAMILIA de color más cercana al nombre real
   del producto (p. ej. "Calacatta Gold" → blanco). Es una
   aproximación de catálogo, no una foto — antes de confirmar un
   pedido, pedid siempre una muestra física real al proveedor.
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

/* ── Proveedores reales (11 גרניט פורצלן + 2 קוורץ) ── */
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

/* ── Catálogo real (127 productos, investigados en las webs oficiales) ── */
const CATALOG = [
  // ═══ ASCALE (España — STN/Tau) — mm 6/12/20 ═══
  { name: 'Allure Black', supplier: 'Ascale', type: 'porcelain', color: 'black', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Alpi White', supplier: 'Ascale', type: 'porcelain', color: 'white', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Arizona Sand', supplier: 'Ascale', type: 'porcelain', color: 'beige', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Armani Silver', supplier: 'Ascale', type: 'porcelain', color: 'gray', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Belvedere', supplier: 'Ascale', type: 'porcelain', color: 'beige', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Boreal Sand', supplier: 'Ascale', type: 'porcelain', color: 'beige', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Boreal Umber', supplier: 'Ascale', type: 'porcelain', color: 'brown', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Cardoso Gray', supplier: 'Ascale', type: 'porcelain', color: 'gray', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Ceppo Di Gre', supplier: 'Ascale', type: 'porcelain', color: 'gray', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Cosmopolita Gray', supplier: 'Ascale', type: 'porcelain', color: 'gray', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Cosmopolita Ivory', supplier: 'Ascale', type: 'porcelain', color: 'beige', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Cosmopolita Silver', supplier: 'Ascale', type: 'porcelain', color: 'gray', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Crotone Pulpis', supplier: 'Ascale', type: 'porcelain', color: 'brown', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Crystal Lux White', supplier: 'Ascale', type: 'porcelain', color: 'white', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Ducal Gold', supplier: 'Ascale', type: 'porcelain', color: 'gold', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Etna Black', supplier: 'Ascale', type: 'porcelain', color: 'black', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Grassi White', supplier: 'Ascale', type: 'porcelain', color: 'white', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Grum Black', supplier: 'Ascale', type: 'porcelain', color: 'black', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Labradorite', supplier: 'Ascale', type: 'porcelain', color: 'gray', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Lasa', supplier: 'Ascale', type: 'porcelain', color: 'white', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Lucca Gold', supplier: 'Ascale', type: 'porcelain', color: 'gold', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Macchia Vecchia', supplier: 'Ascale', type: 'porcelain', color: 'beige', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Marquina', supplier: 'Ascale', type: 'porcelain', color: 'black', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Montblanc', supplier: 'Ascale', type: 'porcelain', color: 'white', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Moon Black', supplier: 'Ascale', type: 'porcelain', color: 'black', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'New Torano Statuario', supplier: 'Ascale', type: 'porcelain', color: 'white', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Onice Black', supplier: 'Ascale', type: 'porcelain', color: 'black', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Onice Blue', supplier: 'Ascale', type: 'porcelain', color: 'blue', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Onice Lux White', supplier: 'Ascale', type: 'porcelain', color: 'white', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Onice Seagreen', supplier: 'Ascale', type: 'porcelain', color: 'green', thickness: [6, 12, 20], unit: 'mm' },

  // ═══ POLOSTONE (Italia, dist. Israel) — mm 12 ═══
  { name: 'Beton Dark', supplier: 'Polostone', type: 'porcelain', color: 'gray', thickness: [12], unit: 'mm' },
  { name: 'Beton Light', supplier: 'Polostone', type: 'porcelain', color: 'gray', thickness: [12], unit: 'mm' },
  { name: 'Beton White', supplier: 'Polostone', type: 'porcelain', color: 'white', thickness: [12], unit: 'mm' },
  { name: 'Concrete Dark', supplier: 'Polostone', type: 'porcelain', color: 'gray', thickness: [12], unit: 'mm' },
  { name: 'Concrete Gray', supplier: 'Polostone', type: 'porcelain', color: 'gray', thickness: [12], unit: 'mm' },
  { name: 'Concrete Light', supplier: 'Polostone', type: 'porcelain', color: 'gray', thickness: [12], unit: 'mm' },
  { name: 'Calacatta Black', supplier: 'Polostone', type: 'porcelain', color: 'black', thickness: [12], unit: 'mm' },
  { name: 'Calacatta Borghini', supplier: 'Polostone', type: 'porcelain', color: 'white', thickness: [12], unit: 'mm' },
  { name: 'Calacatta Delicato', supplier: 'Polostone', type: 'porcelain', color: 'white', thickness: [12], unit: 'mm' },
  { name: 'Calacatta Lincoln', supplier: 'Polostone', type: 'porcelain', color: 'white', thickness: [12], unit: 'mm' },
  { name: 'Carrara Arabescato', supplier: 'Polostone', type: 'porcelain', color: 'white', thickness: [12], unit: 'mm' },
  { name: 'Carrara Bianco', supplier: 'Polostone', type: 'porcelain', color: 'white', thickness: [12], unit: 'mm' },
  { name: 'Carrara Delicato', supplier: 'Polostone', type: 'porcelain', color: 'white', thickness: [12], unit: 'mm' },
  { name: 'Cremo Delicato', supplier: 'Polostone', type: 'porcelain', color: 'beige', thickness: [12], unit: 'mm' },
  { name: 'Dolomiti Bianco', supplier: 'Polostone', type: 'porcelain', color: 'white', thickness: [12], unit: 'mm' },
  { name: 'Dover White', supplier: 'Polostone', type: 'porcelain', color: 'white', thickness: [12], unit: 'mm' },
  { name: 'Buxy Dark', supplier: 'Polostone', type: 'porcelain', color: 'brown', thickness: [12], unit: 'mm' },
  { name: 'Buxy Light', supplier: 'Polostone', type: 'porcelain', color: 'beige', thickness: [12], unit: 'mm' },
  { name: 'Cardostone Gray', supplier: 'Polostone', type: 'porcelain', color: 'gray', thickness: [12], unit: 'mm' },
  { name: 'Ceppo di Gre', supplier: 'Polostone', type: 'porcelain', color: 'gray', thickness: [12], unit: 'mm' },
  { name: 'Cristallo Natural', supplier: 'Polostone', type: 'porcelain', color: 'white', thickness: [12], unit: 'mm' },
  { name: 'Desert Gray', supplier: 'Polostone', type: 'porcelain', color: 'gray', thickness: [12], unit: 'mm' },
  { name: 'Desert Ivory', supplier: 'Polostone', type: 'porcelain', color: 'beige', thickness: [12], unit: 'mm' },
  { name: 'Desert White', supplier: 'Polostone', type: 'porcelain', color: 'white', thickness: [12], unit: 'mm' },

  // ═══ PRIMO TOP (dist. Israel — Premier Stone) — 72 גוונים, 26 מתועדים ═══
  { name: 'Marrazi White 801', supplier: 'Primo Top', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Dolmite Bianco 802', supplier: 'Primo Top', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Dubai 803', supplier: 'Primo Top', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'Warm Crystalo 804', supplier: 'Primo Top', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'Zara Beige 805', supplier: 'Primo Top', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'Chianti Ivory 806', supplier: 'Primo Top', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'French White 807', supplier: 'Primo Top', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Fontaine 808', supplier: 'Primo Top', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Elysees 809', supplier: 'Primo Top', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'Cream Travertine 810', supplier: 'Primo Top', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'White Travertine 811', supplier: 'Primo Top', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Premium Taj Mahal 812', supplier: 'Primo Top', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Limestone 813', supplier: 'Primo Top', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'Cement White 814', supplier: 'Primo Top', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Ice Bianco 815', supplier: 'Primo Top', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Crystalo Ice 816', supplier: 'Primo Top', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Marita Grey 817', supplier: 'Primo Top', type: 'porcelain', color: 'gray', thickness: [], unit: 'mm' },
  { name: 'Marita Beige 818', supplier: 'Primo Top', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'Limestone 819', supplier: 'Primo Top', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'Bosco 820', supplier: 'Primo Top', type: 'porcelain', color: 'brown', thickness: [], unit: 'mm' },
  { name: 'Silver Clouds 821', supplier: 'Primo Top', type: 'porcelain', color: 'gray', thickness: [], unit: 'mm' },
  { name: 'Taj Mahal 822', supplier: 'Primo Top', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Royal Beige 823', supplier: 'Primo Top', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'Onice 824', supplier: 'Primo Top', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Elegant Bianco 825', supplier: 'Primo Top', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Santorini Beige 826', supplier: 'Primo Top', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },

  // ═══ FONDOVALLE (Italia — Infinito 2.0) ═══
  { name: 'Calacatta Gold', supplier: 'Fondovalle', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Capraia', supplier: 'Fondovalle', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Calacatta Viola', supplier: 'Fondovalle', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Fior di Bosco', supplier: 'Fondovalle', type: 'porcelain', color: 'gray', thickness: [], unit: 'mm' },
  { name: 'Onice White', supplier: 'Fondovalle', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },

  // ═══ COVERLAM (España — Grespania) ═══
  { name: 'Surface Ivory', supplier: 'Coverlam', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'Surface Sand', supplier: 'Coverlam', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'Surface Sienna', supplier: 'Coverlam', type: 'porcelain', color: 'brown', thickness: [], unit: 'mm' },
  { name: 'Surface Cement', supplier: 'Coverlam', type: 'porcelain', color: 'gray', thickness: [], unit: 'mm' },
  { name: 'Surface Sage', supplier: 'Coverlam', type: 'porcelain', color: 'green', thickness: [], unit: 'mm' },
  { name: 'Surface Cobalt', supplier: 'Coverlam', type: 'porcelain', color: 'blue', thickness: [], unit: 'mm' },
  { name: 'Camouflage', supplier: 'Coverlam', type: 'porcelain', color: 'white', thickness: [10.5, 12, 20], unit: 'mm' },
  { name: 'Corinto', supplier: 'Coverlam', type: 'porcelain', color: 'white', thickness: [10.5, 12, 20], unit: 'mm' },

  // ═══ INFINITY SURFACES (Italia) — mm 6/12/20 ═══
  { name: 'Calacatta Viola', supplier: 'Infinity Surfaces', type: 'porcelain', color: 'white', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Statuario Principe', supplier: 'Infinity Surfaces', type: 'porcelain', color: 'white', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Sahara Noir', supplier: 'Infinity Surfaces', type: 'porcelain', color: 'black', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Nero Marquinia', supplier: 'Infinity Surfaces', type: 'porcelain', color: 'black', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Classic Statuario', supplier: 'Infinity Surfaces', type: 'porcelain', color: 'white', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Calacatta Magnifico', supplier: 'Infinity Surfaces', type: 'porcelain', color: 'white', thickness: [6, 12, 20], unit: 'mm' },
  { name: 'Panda White', supplier: 'Infinity Surfaces', type: 'porcelain', color: 'white', thickness: [6, 12, 20], unit: 'mm' },

  // ═══ LAMINAM (Italia) ═══
  { name: 'Bianco Statuario Venato', supplier: 'Laminam', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Statuario Altissimo', supplier: 'Laminam', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Invisible White', supplier: 'Laminam', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Diamond Cream', supplier: 'Laminam', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },
  { name: 'Pietra di Savoia Perla', supplier: 'Laminam', type: 'porcelain', color: 'gray', thickness: [], unit: 'mm' },
  { name: 'Pietra di Savoia Grigia', supplier: 'Laminam', type: 'porcelain', color: 'gray', thickness: [], unit: 'mm' },
  { name: 'Travertino Grigio Venato', supplier: 'Laminam', type: 'porcelain', color: 'gray', thickness: [], unit: 'mm' },
  { name: 'Nero Greco', supplier: 'Laminam', type: 'porcelain', color: 'black', thickness: [], unit: 'mm' },
  { name: 'Noir Desir', supplier: 'Laminam', type: 'porcelain', color: 'black', thickness: [], unit: 'mm' },
  { name: 'Nero Assoluto', supplier: 'Laminam', type: 'porcelain', color: 'black', thickness: [], unit: 'mm' },
  { name: 'Supernova Planet Black', supplier: 'Laminam', type: 'porcelain', color: 'black', thickness: [], unit: 'mm' },

  // ═══ DEKTON (España — Cosentino) — colecciones 2026 ═══
  { name: 'Amazonik', supplier: 'Dekton', type: 'porcelain', color: 'brown', thickness: [], unit: 'mm' },
  { name: 'Artik Nodes — Inuk', supplier: 'Dekton', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Artik Nodes — Borealis', supplier: 'Dekton', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Artik Nodes — Bering', supplier: 'Dekton', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Nomak — Evok', supplier: 'Dekton', type: 'porcelain', color: 'gray', thickness: [], unit: 'mm' },
  { name: 'Nomak — Keena', supplier: 'Dekton', type: 'porcelain', color: 'white', thickness: [], unit: 'mm' },
  { name: 'Nomak — Thala', supplier: 'Dekton', type: 'porcelain', color: 'beige', thickness: [], unit: 'mm' },

  // ═══ ATLAS PLAN (Italia — Atlas Concorde) ═══
  { name: 'Dolmen Pro Grigio', supplier: 'Atlas Plan', type: 'porcelain', color: 'gray', thickness: [], unit: 'mm' },
  { name: 'Boost Stone Pearl', supplier: 'Atlas Plan', type: 'porcelain', color: 'gray', thickness: [], unit: 'mm' },

  // ═══ FLORIM (Italia) — mm 12 ═══
  { name: 'Florim Solid Black', supplier: 'Florim', type: 'porcelain', color: 'black', thickness: [12], unit: 'mm' },
  { name: 'Florim Solid White', supplier: 'Florim', type: 'porcelain', color: 'white', thickness: [12], unit: 'mm' },

  // ═══ CAESARSTONE (ישראל) — cm 2/3, top-sellers 2026 ═══
  { name: 'Empira White 5151', supplier: 'Caesarstone', type: 'quartz', color: 'white', thickness: [2, 3], unit: 'cm' },
  { name: 'Calacatta Nuvo 5131', supplier: 'Caesarstone', type: 'quartz', color: 'white', thickness: [2, 3], unit: 'cm' },
  { name: 'Statuario Maximus 5114', supplier: 'Caesarstone', type: 'quartz', color: 'white', thickness: [2, 3], unit: 'cm' },
  { name: 'White Attica 5143', supplier: 'Caesarstone', type: 'quartz', color: 'white', thickness: [2, 3], unit: 'cm' },
  { name: 'Pure White 1141', supplier: 'Caesarstone', type: 'quartz', color: 'white', thickness: [2, 3], unit: 'cm' }
];

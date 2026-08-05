/* ═══════════════════════════════════════════════════════════════
   BOQAEE MARBLE — CONFIGURACIÓN Y CATÁLOGO (bilingüe HE/EN)
   ═══════════════════════════════════════════════════════════════
   ⚠️ EDITAR AQUÍ (lo único que hay que tocar):

   1. PHONE: número de WhatsApp del negocio en formato internacional
      SIN "+" ni espacios. Ejemplo Israel: '972501234567'.

   2. CATALOG: lista de piedras. Cada entrada tiene los campos en
      HEBREO (los usa la página principal) y un bloque `en` con la
      traducción (lo usa la página /en/):
      - name / en.name:   nombre comercial de la piedra
      - type / en.type:   tipo (שיש טבעי, גרניט טבעי, קוורץ,
                          גרניט פורצלן, קוורצית, אוניקס…)
      - color / en.color: color
      - brand / en.brand: marca ('טבעי' para piedra natural,
                          'אבן קיסר' Caesarstone…)
      - thickness / en.thickness: grosores disponibles
      - img: ruta de la foto (añadir fotos nuevas en /img)

   ⚠️ LAS ENTRADAS ACTUALES SON DE EJEMPLO (basadas en los trabajos
   reales de su IG/FB). El amigo debe sustituirlas por su inventario
   real antes de darlo por terminado.
   ═══════════════════════════════════════════════════════════════ */

const PHONE = '972500000000'; // ⚠️ CAMBIAR por el número real de WhatsApp

const WA_DEFAULT_MSG = 'היי, הגעתי מהאתר של שיש אחים בוקאעי ואשמח לקבל פרטים והצעת מחיר.';
const WA_DEFAULT_MSG_EN = "Hi! I found you through the Boqaee Marble website and I'd love to get more details and a quote.";

const CATALOG = [
  {
    name: 'קוורצית טאג׳ מהאל',
    type: 'קוורצית',
    color: 'בז׳',
    brand: 'טבעי',
    thickness: ['2 ס״מ', '3 ס״מ'],
    img: 'img/stone-honey-quartzite.jpg',
    en: { name: 'Taj Mahal Quartzite', type: 'Quartzite', color: 'Beige', brand: 'Natural', thickness: ['2 cm', '3 cm'] }
  },
  {
    name: 'קוורצית קריסטל לבנה',
    type: 'קוורצית',
    color: 'לבן',
    brand: 'טבעי',
    thickness: ['2 ס״מ', '3 ס״מ'],
    img: 'img/hero-kitchen.jpg',
    en: { name: 'White Crystal Quartzite', type: 'Quartzite', color: 'White', brand: 'Natural', thickness: ['2 cm', '3 cm'] }
  },
  {
    name: 'אבן בהירה לכיורים בנויים',
    type: 'שיש טבעי',
    color: 'בז׳',
    brand: 'טבעי',
    thickness: ['3 ס״מ'],
    img: 'img/sink-stone.jpg',
    en: { name: 'Light stone for integrated sinks', type: 'Natural marble', color: 'Beige', brand: 'Natural', thickness: ['3 cm'] }
  },
  {
    name: 'גרניט פורצלן קלקטה',
    type: 'גרניט פורצלן',
    color: 'לבן',
    brand: 'פורצלן',
    thickness: ['1.2 ס״מ', '2 ס״מ'],
    img: 'img/kitchen-porcelain-white.jpg',
    en: { name: 'Calacatta Porcelain', type: 'Porcelain', color: 'White', brand: 'Porcelain', thickness: ['1.2 cm', '2 cm'] }
  },
  {
    name: 'גרניט פורצלן סטטואריו',
    type: 'גרניט פורצלן',
    color: 'לבן',
    brand: 'פורצלן',
    thickness: ['1.2 ס״מ', '2 ס״מ'],
    img: 'img/stone-porcelain-white.jpg',
    en: { name: 'Statuario Porcelain', type: 'Porcelain', color: 'White', brand: 'Porcelain', thickness: ['1.2 cm', '2 cm'] }
  },
  {
    name: 'שיש לבן עם עורקים',
    type: 'שיש טבעי',
    color: 'לבן',
    brand: 'טבעי',
    thickness: ['2 ס״מ', '3 ס״מ'],
    img: 'img/stone-column-marble.jpg',
    en: { name: 'White veined marble', type: 'Natural marble', color: 'White', brand: 'Natural', thickness: ['2 cm', '3 cm'] }
  },
  {
    name: 'אוניקס ורוד',
    type: 'אוניקס',
    color: 'ורוד',
    brand: 'טבעי',
    thickness: ['2 ס״מ'],
    img: 'img/stone-onyx-pink.jpg',
    en: { name: 'Pink Onyx', type: 'Onyx', color: 'Pink', brand: 'Natural', thickness: ['2 cm'] }
  },
  {
    name: 'אבן אפורה לחיפוי',
    type: 'גרניט טבעי',
    color: 'אפור',
    brand: 'טבעי',
    thickness: ['2 ס״מ', '3 ס״מ'],
    img: 'img/bath-stone-gray.jpg',
    en: { name: 'Gray cladding stone', type: 'Natural granite', color: 'Gray', brand: 'Natural', thickness: ['2 cm', '3 cm'] }
  },
  {
    name: 'קוורץ אבן קיסר — גוון בהיר',
    type: 'קוורץ',
    color: 'לבן',
    brand: 'אבן קיסר',
    thickness: ['2 ס״מ', '3 ס״מ'],
    img: 'img/work-kitchen-white.jpg',
    en: { name: 'Caesarstone Quartz — Light', type: 'Quartz', color: 'White', brand: 'Caesarstone', thickness: ['2 cm', '3 cm'] }
  },
  {
    name: 'קוורץ אבן קיסר — גוון בז׳',
    type: 'קוורץ',
    color: 'בז׳',
    brand: 'אבן קיסר',
    thickness: ['2 ס״מ', '3 ס״מ'],
    img: 'img/work-kitchen-beige.jpg',
    en: { name: 'Caesarstone Quartz — Beige', type: 'Quartz', color: 'Beige', brand: 'Caesarstone', thickness: ['2 cm', '3 cm'] }
  }
];

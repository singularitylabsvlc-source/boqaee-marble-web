/* ═══════════════════════════════════════════════════════════════
   BOQAEE MARBLE — CONFIGURACIÓN Y CATÁLOGO
   ═══════════════════════════════════════════════════════════════
   ⚠️ EDITAR AQUÍ (lo único que hay que tocar):

   1. PHONE: número de WhatsApp del negocio en formato internacional
      SIN "+" ni espacios. Ejemplo Israel: '972501234567'.

   2. CATALOG: lista de piedras. Cada entrada:
      - name:  nombre comercial de la piedra (hebreo)
      - type:  סוג אבן  (p. ej. 'שיש טבעי', 'גרניט טבעי', 'קוורץ',
               'גרניט פורצלן', 'קוורצית', 'אוניקס')
      - color: צבע ('לבן', 'שחור', 'בז׳', 'אפור', 'חום', 'ורוד'...)
      - brand: מותג ('טבעי' para piedra natural, 'אבן קיסר' Caesarstone,
               o el que corresponda)
      - thickness: lista de grosores disponibles, en cm
      - img:   ruta de la foto (añadir fotos nuevas en /img)

   ⚠️ LAS ENTRADAS ACTUALES SON DE EJEMPLO (basadas en los trabajos
   reales de su IG/FB). El amigo debe sustituirlas por su inventario
   real antes de publicar la web.
   ═══════════════════════════════════════════════════════════════ */

const PHONE = '972500000000'; // ⚠️ CAMBIAR por el número real de WhatsApp

const WA_DEFAULT_MSG = 'היי, הגעתי מהאתר של שיש אחים בוקאעי ואשמח לקבל פרטים והצעת מחיר.';

const CATALOG = [
  {
    name: 'קוורצית טאג׳ מהאל',
    type: 'קוורצית',
    color: 'בז׳',
    brand: 'טבעי',
    thickness: ['2 ס״מ', '3 ס״מ'],
    img: 'img/stone-honey-quartzite.jpg'
  },
  {
    name: 'קוורצית קריסטל לבנה',
    type: 'קוורצית',
    color: 'לבן',
    brand: 'טבעי',
    thickness: ['2 ס״מ', '3 ס״מ'],
    img: 'img/hero-kitchen.jpg'
  },
  {
    name: 'אבן בהירה לכיורים בנויים',
    type: 'שיש טבעי',
    color: 'בז׳',
    brand: 'טבעי',
    thickness: ['3 ס״מ'],
    img: 'img/sink-stone.jpg'
  },
  {
    name: 'גרניט פורצלן קלקטה',
    type: 'גרניט פורצלן',
    color: 'לבן',
    brand: 'פורצלן',
    thickness: ['1.2 ס״מ', '2 ס״מ'],
    img: 'img/kitchen-porcelain-white.jpg'
  },
  {
    name: 'גרניט פורצלן סטטואריו',
    type: 'גרניט פורצלן',
    color: 'לבן',
    brand: 'פורצלן',
    thickness: ['1.2 ס״מ', '2 ס״מ'],
    img: 'img/stone-porcelain-white.jpg'
  },
  {
    name: 'שיש לבן עם עורקים',
    type: 'שיש טבעי',
    color: 'לבן',
    brand: 'טבעי',
    thickness: ['2 ס״מ', '3 ס״מ'],
    img: 'img/stone-column-marble.jpg'
  },
  {
    name: 'אוניקס ורוד',
    type: 'אוניקס',
    color: 'ורוד',
    brand: 'טבעי',
    thickness: ['2 ס״מ'],
    img: 'img/stone-onyx-pink.jpg'
  },
  {
    name: 'אבן אפורה לחיפוי',
    type: 'גרניט טבעי',
    color: 'אפור',
    brand: 'טבעי',
    thickness: ['2 ס״מ', '3 ס״מ'],
    img: 'img/bath-stone-gray.jpg'
  },
  {
    name: 'קוורץ אבן קיסר — גוון בהיר',
    type: 'קוורץ',
    color: 'לבן',
    brand: 'אבן קיסר',
    thickness: ['2 ס״מ', '3 ס״מ'],
    img: 'img/work-kitchen-white.jpg'
  },
  {
    name: 'קוורץ אבן קיסר — גוון בז׳',
    type: 'קוורץ',
    color: 'בז׳',
    brand: 'אבן קיסר',
    thickness: ['2 ס״מ', '3 ס״מ'],
    img: 'img/work-kitchen-beige.jpg'
  }
];

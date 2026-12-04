export interface CustomerReview {
  id: string;
  author: string;
  profileMeta: string;
  isLocalGuide: boolean;
  hasPhotos: boolean;
  ratingsSummary: string;
  visitDetails: string[];
  dishesMentioned: string[];
  highlight: string;
  quote: string;
  priceRangeTag: string;
}

export type MenuCategory =
  | 'Todos'
  | 'Comenzamos...'
  | 'Pescaíto Frito'
  | 'En Pan...'
  | 'Carnes Ibéricas'
  | 'Sugerencias del Chef'
  | 'Para los Niños'
  | 'Postres';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Todos'>;
  priceDisplay: string;
  description?: string;
  reviewNote?: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_terrace_nature_1796374141287.jpg';
export const RETINTO_IMAGE = '/src/assets/images/dish_retinto_burger_1796374141821.jpg';
export const ALMEJAS_IMAGE = '/src/assets/images/dish_almejas_ajillo_1796374141516.jpg';
export const SERRANITO_BRAVAS_IMAGE = '/src/assets/images/dish_serranito_bravas_1796374140807.jpg';
export const INTERIOR_BAR_IMAGE = '/src/assets/images/space_interior_bar_1796374142060.jpg';

export const KEY_FACTS = [
  {
    value: '5,0 / 5',
    label: 'Comida, servicio y ambiente',
    detail: 'Pleno de 5 estrellas en las 5 reseñas verificadas',
  },
  {
    value: '10–20 €',
    label: 'Gasto medio por persona',
    detail: 'Opciones de tapeo ágil desde 1–10 € en barra',
  },
  {
    value: 'Ruido bajo',
    label: 'Entorno natural y familiar',
    detail: 'Terraza al fresquito, comedor interior y fácil conversación',
  },
  {
    value: 'En la puerta',
    label: 'Aparcamiento gratuito',
    detail: 'Muchas plazas libres y reserva no obligatoria',
  },
];

export const HOUSE_SAUCES = [
  'Miel mostaza',
  'Barbacoa',
  'Whisky',
  'Alioli',
  'Cheddar',
  'Mahonesa',
  'Ketchup',
  'Brava',
  'Mojo picón',
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'inma-diaz',
    author: 'Inma Diaz',
    profileMeta: 'Local Guide · 130 reseñas · 294 fotos · Hace 4 meses',
    isLocalGuide: true,
    hasPhotos: true,
    ratingsSummary: 'Comida 5/5 · Servicio 5/5 · Ambiente 5/5',
    visitDetails: [
      'Cena',
      '10–20 € por persona',
      'Ruido bajo (fácil conversar)',
      'Aparcamiento gratuito con muchas plazas libres',
    ],
    dishesMentioned: ['Fingers de pollo', 'Bravas', 'Serranito', 'Carne'],
    highlight: 'Cenar al fresquito, buen ambiente y recomendación al 100 % para repetir.',
    quote:
      'Hemos venido a cenar y repetiremos sin duda. El sitio estupendo, cenando al fresquito y buen ambiente. Y la comida muy buena y a buen precio. Los niños se pidieron los finger de pollo y les encantaron y nosotros pedimos bravas, serranito y algo de carne y todo muy bueno. La verdad q recomiendo 100%.',
    priceRangeTag: '10–20 €',
  },
  {
    id: 'miguel-borrero',
    author: 'Miguel Borrero',
    profileMeta: 'Local Guide · 94 reseñas · 69 fotos · Hace un mes',
    isLocalGuide: true,
    hasPhotos: true,
    ratingsSummary: 'Comida 5/5 · Servicio 5/5 · Ambiente 5/5',
    visitDetails: [
      'Cena',
      '10–20 € por persona',
      'Ruido bajo (fácil conversar)',
      'Reserva no obligatoria · Aparcamiento en la puerta',
    ],
    dishesMentioned: ['Serranito', 'Hamburguesa', 'Tapas fuera de carta'],
    highlight: 'Sitio tranquilo en plena naturaleza, aparcamiento en la puerta y tapas fuera de carta excelentes.',
    quote:
      'Sitio tranquilo, aparcamiento en la puerta. En plena naturaleza. Recomendable pedir el serranito y la hamburguesa. Tapas fuera de carta excelentes.',
    priceRangeTag: '10–20 €',
  },
  {
    id: 'eloy-aa',
    author: 'Eloy AA',
    profileMeta: '3 reseñas · 2 fotos · Hace un mes',
    isLocalGuide: false,
    hasPhotos: true,
    ratingsSummary: 'Comida 5/5 · Servicio 5/5 · Ambiente 5/5',
    visitDetails: [
      '1–10 € por persona',
      'Eventos especiales',
      'Comedor interior, zona de bar y patio/terraza exterior',
      'Aparcamiento gratuito con muchas plazas libres',
    ],
    dishesMentioned: ['Hamburguesa de retinto', 'Almejas al ajillo'],
    highlight: 'Ambiente muy acogedor y familiar, valoración 10/10 y platos estrella muy concretos.',
    quote:
      'Lugar muy acogedor, familiar, lo recomiendo sobre todo la hamburguesa de retinto y las almejas al ajillo. 10/10.',
    priceRangeTag: '1–10 €',
  },
  {
    id: 'juan-carlos',
    author: 'Juan Carlos Fernández',
    profileMeta: 'Local Guide · 16 reseñas · 2 fotos · Hace 5 meses',
    isLocalGuide: true,
    hasPhotos: true,
    ratingsSummary: 'Comida 5/5 · Servicio 5/5 · Ambiente 5/5',
    visitDetails: ['Visitas recurrentes desde la inauguración'],
    dishesMentioned: ['Carta completa y servicio en mesa'],
    highlight: 'Dos visitas desde la inauguración, buena comida, buen servicio y entorno genial.',
    quote:
      'Hemos estado ya dos veces desde su inauguración y ha sido genial! Buena comida y buen servicio. El entorno genial. Seguiros currando la carta y servicios y estaremos todas las semanas ahí!!',
    priceRangeTag: 'Habitual',
  },
  {
    id: 'nuria-cereceto',
    author: 'Nuria Cereceto',
    profileMeta: '1 reseña · 16 fotos · Editada hace 4 meses',
    isLocalGuide: false,
    hasPhotos: true,
    ratingsSummary: 'Comida 5/5 · Servicio 5/5 · Ambiente 5/5',
    visitDetails: ['Evolución destacada desde el primer día'],
    dishesMentioned: ['Calidad general de cocina'],
    highlight: 'Lugar, servicio y calidad de comida calificados como increíbles, con mejora continua.',
    quote:
      'Un lugar increíble, un servicio increíble y calidad de comida increíble, habéis mejorado muchísimo desde el primer día, seguid así y triunfais seguro.',
    priceRangeTag: '5/5',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // COMENZAMOS...
  {
    id: 'alino-dia',
    name: 'Aliño del día',
    category: 'Comenzamos...',
    priceDisplay: '4,50 € / 8 €',
    description: 'Tapa o ración fresca preparada según mercado.',
  },
  {
    id: 'croquetas',
    name: 'Croquetas',
    category: 'Comenzamos...',
    priceDisplay: '4,50 € / 8 €',
    description: 'Cremosas por dentro y crujientes por fuera, en formato tapa o ración.',
  },
  {
    id: 'ensaladilla',
    name: 'Ensaladilla',
    category: 'Comenzamos...',
    priceDisplay: '4,50 € / 8 €',
    description: 'Receta tradicional de la casa para abrir boca al fresquito.',
  },
  {
    id: 'lomo-pollo-whisky',
    name: 'Lomo / Pollo al whisky',
    category: 'Comenzamos...',
    priceDisplay: '4,50 € / 8 €',
    description: 'Clásico sevillano en su salsa de ajo y whisky, ideal para mojar pan.',
  },
  {
    id: 'papas-bravas',
    name: 'Papas bravas',
    category: 'Comenzamos...',
    priceDisplay: '4,50 € / 8 €',
    description: 'Crujientes con nuestra salsa brava casera y alioli.',
    reviewNote: 'Favoritas en cenas familiares (Inma Diaz)',
  },
  {
    id: 'queso-viejo',
    name: 'Queso viejo',
    category: 'Comenzamos...',
    priceDisplay: '4,50 €',
    description: 'Tapa de queso curado con carácter para acompañar con vino o cerveza.',
  },
  {
    id: 'salpicon',
    name: 'Salpicón',
    category: 'Comenzamos...',
    priceDisplay: '4,50 € / 8 €',
    description: 'Fresco y aliñado al punto con aceite de oliva virgen extra.',
  },
  {
    id: 'setas-plancha',
    name: 'Setas a la plancha',
    category: 'Comenzamos...',
    priceDisplay: '8 €',
    description: 'Ración salteada a la plancha con ajo y perejil.',
  },
  {
    id: 'tomate-melva',
    name: 'Tomate con melva',
    category: 'Comenzamos...',
    priceDisplay: 'Consultar',
    description: 'Tomate de huerta en rodajas con melva canutera y aceite de oliva.',
  },

  // PESCAÍTO FRITO
  {
    id: 'adobo',
    name: 'Adobo (cazón en adobo)',
    category: 'Pescaíto Frito',
    priceDisplay: '10 €',
    description: 'Cazón marinado con especias andaluzas y fritura dorada al punto.',
  },
  {
    id: 'boquerones-fritos',
    name: 'Boquerones fritos',
    category: 'Pescaíto Frito',
    priceDisplay: '10 €',
    description: 'Boquerones frescos enharinados y fritos bien crujientes.',
  },
  {
    id: 'chocos',
    name: 'Chocos',
    category: 'Pescaíto Frito',
    priceDisplay: '12 €',
    description: 'Tiras de choco tierno frito, ración ideal para el centro de la mesa.',
  },
  {
    id: 'puntillitas',
    name: 'Puntillitas',
    category: 'Pescaíto Frito',
    priceDisplay: '12 €',
    description: 'Crujientes y ligeras, servidas recién salidas de cocina.',
  },
  {
    id: 'sardinas',
    name: 'Sardinas',
    category: 'Pescaíto Frito',
    priceDisplay: '10 €',
    description: 'Ración de sardinas frescas fritas al estilo tradicional.',
  },
  {
    id: 'tortillita-camarones',
    name: 'Tortillita de camarones',
    category: 'Pescaíto Frito',
    priceDisplay: '2,50 € / ud.',
    description: 'Fina y crujiente de encaje, servida por unidad.',
  },

  // EN PAN...
  {
    id: 'hamburguesa-retinto-completa',
    name: 'Hamburguesa retinto completa',
    category: 'En Pan...',
    priceDisplay: '12 €',
    description: 'Carne 100 % vacuno Retinto a la parrilla con todos sus ingredientes y guarnición.',
    reviewNote: 'Muy recomendada por Miguel Borrero y Eloy AA',
  },
  {
    id: 'hamburguesa-retinto-simple',
    name: 'Hamburguesa retinto simple',
    category: 'En Pan...',
    priceDisplay: '8 €',
    description: 'Versión esencial con carne de retinto a la parrilla en pan tostado.',
  },
  {
    id: 'serranito-cerdo',
    name: 'Serranito de cerdo',
    category: 'En Pan...',
    priceDisplay: '5,50 €',
    description: 'Lomo de cerdo a la plancha, pimiento verde frito y jamón serrano.',
    reviewNote: 'Mencionado por Inma Diaz y Miguel Borrero',
  },
  {
    id: 'serranito-pollo',
    name: 'Serranito de pollo',
    category: 'En Pan...',
    priceDisplay: '5,50 €',
    description: 'Pechuga de pollo a la plancha, pimiento verde frito y jamón serrano.',
  },
  {
    id: 'montadito-oasis',
    name: 'Montadito Oasis',
    category: 'En Pan...',
    priceDisplay: '4,50 €',
    description: 'La combinación especial de la casa en pan crujiente.',
  },
  {
    id: 'montadito-gambas-alioli',
    name: 'Montadito de gambas alioli',
    category: 'En Pan...',
    priceDisplay: '4,50 €',
    description: 'Gambas salteadas con alioli suave de la casa.',
  },
  {
    id: 'montadito-pollo-lomo',
    name: 'Montadito de pollo / lomo',
    category: 'En Pan...',
    priceDisplay: '4,50 €',
    description: 'A elegir entre pollo o lomo recién pasado por la plancha.',
  },
  {
    id: 'montadito-melva',
    name: 'Montadito de melva',
    category: 'En Pan...',
    priceDisplay: '4,50 €',
    description: 'Melva con pimiento asado o tomate en pan tostado.',
  },

  // CARNES IBÉRICAS DE BELLOTA
  {
    id: 'presa-iberica',
    name: 'Presa',
    category: 'Carnes Ibéricas',
    priceDisplay: '13 €',
    description: 'Presa ibérica de bellota a la parrilla con su punto jugoso.',
  },
  {
    id: 'secreto-iberico',
    name: 'Secreto ibérico',
    category: 'Carnes Ibéricas',
    priceDisplay: '11 €',
    description: 'Corte ibérico infiltrado hecho al fuego con guarnición.',
  },
  {
    id: 'lagartito-iberico',
    name: 'Lagartito ibérico',
    category: 'Carnes Ibéricas',
    priceDisplay: '5 € / 11 €',
    description: 'Tierno y sabroso a la brasa, disponible en tapa o ración.',
  },
  {
    id: 'carrillada-vino-tinto',
    name: 'Carrillada al vino tinto',
    category: 'Carnes Ibéricas',
    priceDisplay: '9 €',
    description: 'Guisada a fuego lento en reducción de vino tinto.',
  },
  {
    id: 'pechuga-pollo',
    name: 'Pechuga de pollo',
    category: 'Carnes Ibéricas',
    priceDisplay: '9 €',
    description: 'A la plancha o parrilla, opción ligera y jugosa.',
  },
  {
    id: 'criollo',
    name: 'Criollo',
    category: 'Carnes Ibéricas',
    priceDisplay: '4,50 € / 8 €',
    description: 'Chorizo criollo a la parrilla, en tapa o ración para compartir.',
  },

  // SUGERENCIAS DEL CHEF
  {
    id: 'almejas-ajillo',
    name: 'Almejas al ajillo',
    category: 'Sugerencias del Chef',
    priceDisplay: 'Consultar',
    description: 'Salteadas al momento con ajo dorado, aceite de oliva y vino blanco.',
    reviewNote: 'Valoradas 10/10 por Eloy AA',
  },
  {
    id: 'langostinos-ajillo',
    name: 'Langostinos al ajillo',
    category: 'Sugerencias del Chef',
    priceDisplay: '10 €',
    description: 'Cazuela caliente de langostinos al ajillo con toque de guindilla.',
  },
  {
    id: 'calamares-campo',
    name: 'Calamares del campo',
    category: 'Sugerencias del Chef',
    priceDisplay: '10 €',
    description: 'Crujientes pimientos y cebollas rebozados al estilo andaluz.',
  },
  {
    id: 'paella-fin-semana',
    name: 'Paella (sábado y domingo)',
    category: 'Sugerencias del Chef',
    priceDisplay: '5 €',
    description: 'Plato de paella recién hecha los fines de semana al mediodía.',
  },
  {
    id: 'verdura-plancha',
    name: 'Verdura a la plancha',
    category: 'Sugerencias del Chef',
    priceDisplay: '10 €',
    description: 'Parrillada variada de verduras de temporada al punto de sal.',
  },
  {
    id: 'sugerencia-dia',
    name: 'Sugerencia del día (Fuera de carta)',
    category: 'Sugerencias del Chef',
    priceDisplay: '10 €',
    description: 'Elaboraciones especiales de mercado fuera de carta según el día.',
    reviewNote: 'Calificadas como excelentes por Miguel Borrero',
  },

  // COSITAS PARA LOS NIÑOS
  {
    id: 'lagrimitas-caseras',
    name: 'Lagrimitas caseras',
    category: 'Para los Niños',
    priceDisplay: '4,50 € / 8 €',
    description: 'Tiras de pollo empanadas caseras (disponibles en plato infantil o ración).',
    reviewNote: 'Los fingers de pollo favoritos de los niños (Inma Diaz)',
  },
  {
    id: 'mini-burger-retinto',
    name: 'Mini burger retinto',
    category: 'Para los Niños',
    priceDisplay: '4,50 €',
    description: 'Hamburguesita de carne de retinto pensada para los más pequeños.',
  },
  {
    id: 'perrito-caliente',
    name: 'Perrito caliente',
    category: 'Para los Niños',
    priceDisplay: '4,50 €',
    description: 'Clásico perrito caliente en pan tierno.',
  },
  {
    id: 'salchipapa',
    name: 'Salchipapa',
    category: 'Para los Niños',
    priceDisplay: '5 €',
    description: 'Salchichas troceadas con patatas fritas recién hechas.',
  },

  // POSTRES
  {
    id: 'tarta-casera',
    name: 'Tarta',
    category: 'Postres',
    priceDisplay: 'Consultar',
    description: 'Porción de tarta del día. ¡Pregunta por nuestros postres caseros!',
  },
  {
    id: 'vasitos-sabores',
    name: 'Vasitos (sabores)',
    category: 'Postres',
    priceDisplay: 'Consultar',
    description: 'Postres individuales en vasito con varios sabores caseros.',
  },
  {
    id: 'helados',
    name: 'Helados',
    category: 'Postres',
    priceDisplay: '1,80 €',
    description: 'Variedad de helados refrescantes para cerrar la comida.',
  },
];

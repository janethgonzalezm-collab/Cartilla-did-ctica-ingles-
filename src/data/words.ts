import { Word, CategoryInfo } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'colors',
    nameEs: 'Colores',
    nameEn: 'Colors',
    icon: 'Palette',
    color: 'from-pink-500 to-rose-500',
    description: 'Aprende los colores principales en inglés'
  },
  {
    id: 'animals',
    nameEs: 'Animales',
    nameEn: 'Animals',
    icon: 'Dog',
    color: 'from-amber-500 to-emerald-500',
    description: 'Vocabulario del reino animal'
  },
  {
    id: 'school',
    nameEs: 'Útiles Escolares',
    nameEn: 'School Supplies',
    icon: 'Pencil',
    color: 'from-blue-500 to-cyan-500',
    description: 'Objetos que usas todos los días en IE MOVA'
  },
  {
    id: 'family',
    nameEs: 'Familia',
    nameEn: 'Family',
    icon: 'Users',
    color: 'from-purple-500 to-indigo-500',
    description: 'Miembros de la familia'
  },
  {
    id: 'verbs',
    nameEs: 'Verbos Comunes',
    nameEn: 'Common Verbs',
    icon: 'Zap',
    color: 'from-orange-500 to-amber-500',
    description: 'Acciones básicas que realizamos diariamente'
  },
  {
    id: 'general',
    nameEs: 'Vocabulario General',
    nameEn: 'General Words',
    icon: 'Sparkles',
    color: 'from-teal-500 to-emerald-500',
    description: 'Palabras clave para grado sexto'
  }
];

export const WORD_BANK: Word[] = [
  // --- EASY WORDS (3-4 letters) ---
  {
    id: 'cat',
    word: 'CAT',
    translation: 'Gato',
    category: 'animals',
    difficulty: 'easy',
    phonetics: 'KÁT',
    clue: 'Mascota felina que dice miau',
    icon: 'Cat'
  },
  {
    id: 'dog',
    word: 'DOG',
    translation: 'Perro',
    category: 'animals',
    difficulty: 'easy',
    phonetics: 'DÓG',
    clue: 'Mascota canina, el mejor amigo del hombre',
    icon: 'Dog'
  },
  {
    id: 'sun',
    word: 'SUN',
    translation: 'Sol',
    category: 'general',
    difficulty: 'easy',
    phonetics: 'SÁN',
    clue: 'Estrella que ilumina y calienta la Tierra',
    icon: 'Sun'
  },
  {
    id: 'red',
    word: 'RED',
    translation: 'Rojo',
    category: 'colors',
    difficulty: 'easy',
    phonetics: 'RÉD',
    clue: 'El color de la manzana o el corazón',
    icon: 'Palette'
  },
  {
    id: 'pen',
    word: 'PEN',
    translation: 'Bolígrafo / Esfero',
    category: 'school',
    difficulty: 'easy',
    phonetics: 'PÉN',
    clue: 'Instrumento de tinta para escribir',
    icon: 'PenTool'
  },
  {
    id: 'book',
    word: 'BOOK',
    translation: 'Libro',
    category: 'school',
    difficulty: 'easy',
    phonetics: 'BÚK',
    clue: 'Objeto con páginas para leer y aprender',
    icon: 'BookOpen'
  },
  {
    id: 'desk',
    word: 'DESK',
    translation: 'Escritorio',
    category: 'school',
    difficulty: 'easy',
    phonetics: 'DÉSK',
    clue: 'Mesa de estudio en el salón de clases',
    icon: 'Layout'
  },
  {
    id: 'blue',
    word: 'BLUE',
    translation: 'Azul',
    category: 'colors',
    difficulty: 'easy',
    phonetics: 'BLÚ',
    clue: 'El color del cielo y del mar',
    icon: 'Palette'
  },
  {
    id: 'pink',
    word: 'PINK',
    translation: 'Rosado',
    category: 'colors',
    difficulty: 'easy',
    phonetics: 'PÍNK',
    clue: 'Color suave muy común en flores',
    icon: 'Palette'
  },
  {
    id: 'read',
    word: 'READ',
    translation: 'Leer',
    category: 'verbs',
    difficulty: 'easy',
    phonetics: 'RÍD',
    clue: 'Acción de interpretar texto en un libro',
    icon: 'BookOpenCheck'
  },
  {
    id: 'walk',
    word: 'WALK',
    translation: 'Caminar',
    category: 'verbs',
    difficulty: 'easy',
    phonetics: 'UÓK',
    clue: 'Mover los pies para avanzar',
    icon: 'Footprints'
  },
  {
    id: 'bear',
    word: 'BEAR',
    translation: 'Oso',
    category: 'animals',
    difficulty: 'easy',
    phonetics: 'BÉR',
    clue: 'Animal grande de pelaje denso que hiberna',
    icon: 'PawPrint'
  },
  {
    id: 'fish',
    word: 'FISH',
    translation: 'Pez / Pescado',
    category: 'animals',
    difficulty: 'easy',
    phonetics: 'FÍSH',
    clue: 'Animal acuático con escamas y aletas',
    icon: 'Fish'
  },
  {
    id: 'mom',
    word: 'MOM',
    translation: 'Mamá',
    category: 'family',
    difficulty: 'easy',
    phonetics: 'MÁM',
    clue: 'Forma cariñosa de llamar a la madre',
    icon: 'Heart'
  },
  {
    id: 'dad',
    word: 'DAD',
    translation: 'Papá',
    category: 'family',
    difficulty: 'easy',
    phonetics: 'DÁD',
    clue: 'Forma cariñosa de llamar al padre',
    icon: 'UserCheck'
  },
  {
    id: 'star',
    word: 'STAR',
    translation: 'Estrella',
    category: 'general',
    difficulty: 'easy',
    phonetics: 'STÁR',
    clue: 'Cuerpo celeste brillante en el cielo nocturno',
    icon: 'Star'
  },
  {
    id: 'frog',
    word: 'FROG',
    translation: 'Rana',
    category: 'animals',
    difficulty: 'easy',
    phonetics: 'FRÓG',
    clue: 'Anfibio verde que salta y croa',
    icon: 'Bug'
  },
  {
    id: 'bag',
    word: 'BAG',
    translation: 'Bolso / Maleta',
    category: 'school',
    difficulty: 'easy',
    phonetics: 'BÁG',
    clue: 'Objeto donde llevas tus pertenencias',
    icon: 'Briefcase'
  },

  // --- MEDIUM WORDS (5-7 letters) ---
  {
    id: 'school',
    word: 'SCHOOL',
    translation: 'Escuela / Colegio',
    category: 'school',
    difficulty: 'medium',
    phonetics: 'SKÚL',
    clue: 'Lugar donde estudias, como IE MOVA',
    icon: 'GraduationCap'
  },
  {
    id: 'yellow',
    word: 'YELLOW',
    translation: 'Amarillo',
    category: 'colors',
    difficulty: 'medium',
    phonetics: 'IÉLOU',
    clue: 'El color del sol y del banano',
    icon: 'Sun'
  },
  {
    id: 'orange',
    word: 'ORANGE',
    translation: 'Naranja',
    category: 'colors',
    difficulty: 'medium',
    phonetics: 'ÓRINSH',
    clue: 'Color y fruta cítrica jugosa',
    icon: 'CircleDot'
  },
  {
    id: 'green',
    word: 'GREEN',
    translation: 'Verde',
    category: 'colors',
    difficulty: 'medium',
    phonetics: 'GRÍN',
    clue: 'El color de las plantas y pasto',
    icon: 'Leaf'
  },
  {
    id: 'monkey',
    word: 'MONKEY',
    translation: 'Mono / Mico',
    category: 'animals',
    difficulty: 'medium',
    phonetics: 'MÁNKI',
    clue: 'Primate ágil que vive en árboles',
    icon: 'Smile'
  },
  {
    id: 'rabbit',
    word: 'RABBIT',
    translation: 'Conejo',
    category: 'animals',
    difficulty: 'medium',
    phonetics: 'RÁBIT',
    clue: 'Animal con orejas largas que come zanahorias',
    icon: 'Rabbit'
  },
  {
    id: 'tiger',
    word: 'TIGER',
    translation: 'Tigre',
    category: 'animals',
    difficulty: 'medium',
    phonetics: 'TÁIGUER',
    clue: 'Gran felino con rayas anaranjadas y negras',
    icon: 'Cat'
  },
  {
    id: 'father',
    word: 'FATHER',
    translation: 'Padre',
    category: 'family',
    difficulty: 'medium',
    phonetics: 'FÁDER',
    clue: 'Hombre en relación a sus hijos',
    icon: 'User'
  },
  {
    id: 'mother',
    word: 'MOTHER',
    translation: 'Madre',
    category: 'family',
    difficulty: 'medium',
    phonetics: 'MÁDER',
    clue: 'Mujer en relación a sus hijos',
    icon: 'Heart'
  },
  {
    id: 'cousin',
    word: 'COUSIN',
    translation: 'Primo / Prima',
    category: 'family',
    difficulty: 'medium',
    phonetics: 'KÁSING',
    clue: 'Hijo o hija de tus tíos',
    icon: 'Users'
  },
  {
    id: 'sister',
    word: 'SISTER',
    translation: 'Hermana',
    category: 'family',
    difficulty: 'medium',
    phonetics: 'SÍSTER',
    clue: 'Hija de tus mismos padres',
    icon: 'UserPlus'
  },
  {
    id: 'listen',
    word: 'LISTEN',
    translation: 'Escuchar',
    category: 'verbs',
    difficulty: 'medium',
    phonetics: 'LÍSEN',
    clue: 'Prestar atención con los oídos',
    icon: 'Headphones'
  },
  {
    id: 'write',
    word: 'WRITE',
    translation: 'Escribir',
    category: 'verbs',
    difficulty: 'medium',
    phonetics: 'RÁIT',
    clue: 'Trazar letras o símbolos con un lápiz',
    icon: 'FileText'
  },
  {
    id: 'speak',
    word: 'SPEAK',
    translation: 'Hablar',
    category: 'verbs',
    difficulty: 'medium',
    phonetics: 'SPÍK',
    clue: 'Comunicarse mediante palabras audibles',
    icon: 'Volume2'
  },
  {
    id: 'eraser',
    word: 'ERASER',
    translation: 'Borrador',
    category: 'school',
    difficulty: 'medium',
    phonetics: 'IRÉISER',
    clue: 'Objeto para borrar trazos de lápiz',
    icon: 'Eraser'
  },
  {
    id: 'ruler',
    word: 'RULER',
    translation: 'Regla',
    category: 'school',
    difficulty: 'medium',
    phonetics: 'RÚLER',
    clue: 'Instrumento para medir o trazar líneas rectas',
    icon: 'Ruler'
  },
  {
    id: 'pencil',
    word: 'PENCIL',
    translation: 'Lápiz',
    category: 'school',
    difficulty: 'medium',
    phonetics: 'PÉNSIL',
    clue: 'Útil de grafito para escribir y dibujar',
    icon: 'Pencil'
  },
  {
    id: 'family',
    word: 'FAMILY',
    translation: 'Familia',
    category: 'family',
    difficulty: 'medium',
    phonetics: 'FÁMILI',
    clue: 'Grupo de personas unidas por vínculos afectivos',
    icon: 'Users'
  },

  // --- HARD WORDS (8+ letters or tricky combinations) ---
  {
    id: 'backpack',
    word: 'BACKPACK',
    translation: 'Morral / Mochila',
    category: 'school',
    difficulty: 'hard',
    phonetics: 'BÁKPAK',
    clue: 'Maleta que llevas en la espalda al colegio',
    icon: 'Backpack'
  },
  {
    id: 'notebook',
    word: 'NOTEBOOK',
    translation: 'Cuaderno',
    category: 'school',
    difficulty: 'hard',
    phonetics: 'NÓUTBUK',
    clue: 'Libreta de hojas donde tomas apuntes',
    icon: 'Book'
  },
  {
    id: 'elephant',
    word: 'ELEPHANT',
    translation: 'Elefante',
    category: 'animals',
    difficulty: 'hard',
    phonetics: 'ÉLEFANT',
    clue: 'El animal terrestre más grande con trompa',
    icon: 'Globe'
  },
  {
    id: 'dolphin',
    word: 'DOLPHIN',
    translation: 'Delfín',
    category: 'animals',
    difficulty: 'hard',
    phonetics: 'DÓLFIN',
    clue: 'Mamífero marino inteligente y juguetón',
    icon: 'Waves'
  },
  {
    id: 'brother',
    word: 'BROTHER',
    translation: 'Hermano',
    category: 'family',
    difficulty: 'hard',
    phonetics: 'BRÁDER',
    clue: 'Hijo varón de tus mismos padres',
    icon: 'UserCheck'
  },
  {
    id: 'teacher',
    word: 'TEACHER',
    translation: 'Profesor / Docente',
    category: 'school',
    difficulty: 'hard',
    phonetics: 'TÍCHER',
    clue: 'Persona que te enseña, como el profe Jose Jorge',
    icon: 'GraduationCap'
  },
  {
    id: 'english',
    word: 'ENGLISH',
    translation: 'Inglés',
    category: 'general',
    difficulty: 'hard',
    phonetics: 'ÍNGLISH',
    clue: 'El idioma que estamos practicando hoy',
    icon: 'Languages'
  },
  {
    id: 'student',
    word: 'STUDENT',
    translation: 'Estudiante',
    category: 'school',
    difficulty: 'hard',
    phonetics: 'STIÚDENT',
    clue: 'Persona que asiste a clases para aprender',
    icon: 'User'
  },
  {
    id: 'spelling',
    word: 'SPELLING',
    translation: 'Deletreo',
    category: 'general',
    difficulty: 'hard',
    phonetics: 'SPÉLING',
    clue: 'Escribir o decir una palabra letra por letra',
    icon: 'Sparkles'
  },
  {
    id: 'classroom',
    word: 'CLASSROOM',
    translation: 'Salón de clases',
    category: 'school',
    difficulty: 'hard',
    phonetics: 'KLÁSRUM',
    clue: 'Espacio físico donde se dictan las clases',
    icon: 'Home'
  },
  {
    id: 'computer',
    word: 'COMPUTER',
    translation: 'Computador / Ordenador',
    category: 'general',
    difficulty: 'hard',
    phonetics: 'KOMPIÚTER',
    clue: 'Máquina electrónica con pantalla y teclado',
    icon: 'Monitor'
  },
  {
    id: 'umbrella',
    word: 'UMBRELLA',
    translation: 'Sombrilla / Paraguas',
    category: 'general',
    difficulty: 'hard',
    phonetics: 'AMBRÉLA',
    clue: 'Objeto para protegerte de la lluvia en Medellín',
    icon: 'Umbrella'
  }
];

export const INITIAL_WARMUP_WORDS: Word[] = [
  {
    id: 'cat-warm',
    word: 'CAT',
    translation: 'Gato',
    category: 'animals',
    difficulty: 'easy',
    phonetics: 'KÁT',
    clue: 'Animal doméstico felino que caza ratones',
    icon: 'Cat'
  },
  {
    id: 'dog-warm',
    word: 'DOG',
    translation: 'Perro',
    category: 'animals',
    difficulty: 'easy',
    phonetics: 'DÓG',
    clue: 'El compañero fiel que ladra',
    icon: 'Dog'
  },
  {
    id: 'sun-warm',
    word: 'SUN',
    translation: 'Sol',
    category: 'general',
    difficulty: 'easy',
    phonetics: 'SÁN',
    clue: 'Aparece de día en el cielo',
    icon: 'Sun'
  },
  {
    id: 'pen-warm',
    word: 'PEN',
    translation: 'Esfero',
    category: 'school',
    difficulty: 'easy',
    phonetics: 'PÉN',
    clue: 'Para escribir en tu cuaderno',
    icon: 'PenTool'
  },
  {
    id: 'red-warm',
    word: 'RED',
    translation: 'Rojo',
    category: 'colors',
    difficulty: 'easy',
    phonetics: 'RÉD',
    clue: 'Color de la manzana o de las fresas',
    icon: 'Palette'
  }
];

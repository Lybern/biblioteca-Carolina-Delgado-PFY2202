// ---------------------------------------------------------------------------
// Catálogo semilla de libros de la Biblioteca "Lecturas para Todos".
// Incluye 32 títulos distribuidos en los 6 géneros literarios oficiales.
// El género "Ficción" contiene 12 libros en origen para verificar y demostrar
// explícitamente el límite máximo de 10 libros por género en el catálogo.
// Las copias prestadas y disponibles se derivan dinámicamente desde
// prestamosSemilla.js para asegurar consistencia exacta entre REST y GraphQL.
// ---------------------------------------------------------------------------

export const LIBROS_SEMILLA = Object.freeze([
  // --- Ficción (12 libros -> demuestra límite máximo de 10 por género) ---
  {
    id: 'cien-anos-de-soledad',
    titulo: 'Cien años de soledad',
    autor: 'Gabriel García Márquez',
    isbn: '978-84-376-0494-7',
    genero: 'Ficción',
    anio: 1967,
    editorial: 'Sudamericana',
    copiasTotales: 2,
    sinopsis:
      'Crónica multigeneracional de la familia Buendía en el pueblo mítico de Macondo, obra cumbre del realismo mágico latinoamericano.',
  },
  {
    id: 'la-casa-de-los-espiritus',
    titulo: 'La casa de los espíritus',
    autor: 'Isabel Allende',
    isbn: '978-84-013-5283-6',
    genero: 'Ficción',
    anio: 1982,
    editorial: 'Plaza & Janés',
    copiasTotales: 4,
    sinopsis:
      'Relato familiar que entrelaza la historia de cuatro generaciones de la familia Trueba con los cambios sociales y políticos de Chile.',
  },
  {
    id: 'pedro-paramo',
    titulo: 'Pedro Páramo',
    autor: 'Juan Rulfo',
    isbn: '978-84-376-0418-3',
    genero: 'Ficción',
    anio: 1955,
    editorial: 'Cátedra',
    copiasTotales: 3,
    sinopsis:
      'Juan Preciado viaja al pueblo fantasmal de Comala en busca de su padre, descubriendo un territorio suspendido entre la memoria y los ecos.',
  },
  {
    id: 'rayuela',
    titulo: 'Rayuela',
    autor: 'Julio Cortázar',
    isbn: '978-84-204-3132-1',
    genero: 'Ficción',
    anio: 1963,
    editorial: 'Alfaguara',
    copiasTotales: 3,
    sinopsis:
      'Novela emblemática de estructura abierta que sigue las búsquedas existenciales de Horacio Oliveira entre París y Buenos Aires.',
  },
  {
    id: 'el-tunel',
    titulo: 'El túnel',
    autor: 'Ernesto Sabato',
    isbn: '978-84-322-1715-9',
    genero: 'Ficción',
    anio: 1948,
    editorial: 'Seix Barral',
    copiasTotales: 3,
    sinopsis:
      'Confesión psicológica del pintor Juan Pablo Castel sobre su obsesión y aislamiento existencial en el Buenos Aires de mediados de siglo.',
  },
  {
    id: 'ficciones',
    titulo: 'Ficciones',
    autor: 'Jorge Luis Borges',
    isbn: '978-84-990-8950-8',
    genero: 'Ficción',
    anio: 1944,
    editorial: 'Debolsillo',
    copiasTotales: 4,
    sinopsis:
      'Colección magistral de relatos breves sobre laberintos, bibliotecas infinitas, espejos y paradojas filosóficas.',
  },
  {
    id: 'la-ciudad-y-los-perros',
    titulo: 'La ciudad y los perros',
    autor: 'Mario Vargas Llosa',
    isbn: '978-84-204-7183-9',
    genero: 'Ficción',
    anio: 1963,
    editorial: 'Alfaguara',
    copiasTotales: 3,
    sinopsis:
      'Retrato crudo de la vida adolescente y la disciplina interna dentro del Colegio Militar Leoncio Prado en Lima.',
  },
  {
    id: 'como-agua-para-chocolate',
    titulo: 'Como agua para chocolate',
    autor: 'Laura Esquivel',
    isbn: '978-60-731-1623-7',
    genero: 'Ficción',
    anio: 1989,
    editorial: 'Debolsillo',
    copiasTotales: 4,
    sinopsis:
      'Historia de amor y tradición familiar narrada mes a mes a través de recetas de la cocina mexicana tradicional.',
  },
  {
    id: 'los-detectives-salvajes',
    titulo: 'Los detectives salvajes',
    autor: 'Roberto Bolaño',
    isbn: '978-84-339-6663-6',
    genero: 'Ficción',
    anio: 1998,
    editorial: 'Anagrama',
    copiasTotales: 3,
    sinopsis:
      'Búsqueda coral a través de décadas y continentes tras el rastro de la poeta desaparecida Cesárea Tinajero.',
  },
  {
    id: 'el-amor-en-los-tiempos-del-colera',
    titulo: 'El amor en los tiempos del cólera',
    autor: 'Gabriel García Márquez',
    isbn: '978-84-975-9245-1',
    genero: 'Ficción',
    anio: 1985,
    editorial: 'Debolsillo',
    copiasTotales: 3,
    sinopsis:
      'Relato de perseverancia afectiva que recorre más de cincuenta años en una ciudad portuaria del Caribe.',
  },
  {
    id: 'la-tregua',
    titulo: 'La tregua',
    autor: 'Mario Benedetti',
    isbn: '978-84-206-7421-6',
    genero: 'Ficción',
    anio: 1960,
    editorial: 'Alianza Editorial',
    copiasTotales: 2,
    sinopsis:
      'Diario íntimo de Martín Santomé, un oficinista viudo próximo a jubilarse cuya rutina cambia al conocer a Laura Avellaneda.',
  },
  {
    id: 'el-obsceno-pajaro-de-la-noche',
    titulo: 'El obsceno pájaro de la noche',
    autor: 'José Donoso',
    isbn: '978-84-204-8312-2',
    genero: 'Ficción',
    anio: 1970,
    editorial: 'Alfaguara',
    copiasTotales: 2,
    sinopsis:
      'Obra fundamental de la narrativa chilena contemporánea ambientada en la Casa de Ejercicios Espirituales de la Encarnación de la Chimba.',
  },

  // --- Ciencia Ficción (5 libros) ---
  {
    id: 'dune',
    titulo: 'Dune',
    autor: 'Frank Herbert',
    isbn: '978-84-663-5377-9',
    genero: 'Ciencia Ficción',
    anio: 1965,
    editorial: 'Debolsillo',
    copiasTotales: 3,
    sinopsis:
      'Epopeya ecológica y política en el planeta desértico Arrakis, única fuente de la especia melange en el universo conocido.',
  },
  {
    id: 'fundacion',
    titulo: 'Fundación',
    autor: 'Isaac Asimov',
    isbn: '978-84-975-9924-5',
    genero: 'Ciencia Ficción',
    anio: 1951,
    editorial: 'Debolsillo',
    copiasTotales: 4,
    sinopsis:
      'El psicohistoriador Hari Seldon predice la caída del Imperio Galáctico y crea una institución científica para preservar el conocimiento.',
  },
  {
    id: 'fahrenheit-451',
    titulo: 'Fahrenheit 451',
    autor: 'Ray Bradbury',
    isbn: '978-84-979-3005-5',
    genero: 'Ciencia Ficción',
    anio: 1953,
    editorial: 'Debolsillo',
    copiasTotales: 3,
    sinopsis:
      'En una sociedad futura donde los libros están prohibidos, el bombero Guy Montag comienza a cuestionar su labor de censura.',
  },
  {
    id: 'un-mundo-feliz',
    titulo: 'Un mundo feliz',
    autor: 'Aldous Huxley',
    isbn: '978-84-975-9425-7',
    genero: 'Ciencia Ficción',
    anio: 1932,
    editorial: 'Debolsillo',
    copiasTotales: 3,
    sinopsis:
      'Distopía clásica sobre una civilización tecnológicamente condicionada para maximizar la estabilidad y suprimir el pensamiento crítico.',
  },
  {
    id: 'la-mano-izquierda-de-la-oscuridad',
    titulo: 'La mano izquierda de la oscuridad',
    autor: 'Ursula K. Le Guin',
    isbn: '978-84-450-0746-4',
    genero: 'Ciencia Ficción',
    anio: 1969,
    editorial: 'Minotauro',
    copiasTotales: 2,
    sinopsis:
      'Un enviado diplomático llega al helado planeta Gueden para invitar a sus habitantes a unirse a la liga interplanetaria del Ekumen.',
  },

  // --- Fantasía (4 libros) ---
  {
    id: 'el-hobbit',
    titulo: 'El Hobbit',
    autor: 'J. R. R. Tolkien',
    isbn: '978-84-450-0065-6',
    genero: 'Fantasía',
    anio: 1937,
    editorial: 'Minotauro',
    copiasTotales: 4,
    sinopsis:
      'Bilbo Bolsón abandona la tranquilidad de la Comarca para acompañar a trece enanos en la expedición hacia la Montaña Solitaria.',
  },
  {
    id: 'el-nombre-del-viento',
    titulo: 'El nombre del viento',
    autor: 'Patrick Rothfuss',
    isbn: '978-84-013-3720-8',
    genero: 'Fantasía',
    anio: 2007,
    editorial: 'Plaza & Janés',
    copiasTotales: 3,
    sinopsis:
      'Kvothe relata en primera persona su infancia itinerante, su ingreso a la Universidad y el origen de su leyenda como músico y arcanista.',
  },
  {
    id: 'un-mago-de-terramar',
    titulo: 'Un mago de Terramar',
    autor: 'Ursula K. Le Guin',
    isbn: '978-84-450-0819-5',
    genero: 'Fantasía',
    anio: 1968,
    editorial: 'Minotauro',
    copiasTotales: 2,
    sinopsis:
      'El joven aprendiz Ged descubre el verdadero alcance del equilibrio mágico tras liberar involuntariamente una sombra en el archipiélago.',
  },
  {
    id: 'el-imperio-final',
    titulo: 'El Imperio Final',
    autor: 'Brandon Sanderson',
    isbn: '978-84-666-5889-8',
    genero: 'Fantasía',
    anio: 2006,
    editorial: 'Nova',
    copiasTotales: 3,
    sinopsis:
      'En un mundo cubierto de ceniza, una banda de rebeldes alománticos planea desafiar un imperio milenario.',
  },

  // --- Historia (4 libros) ---
  {
    id: 'sapiens',
    titulo: 'Sapiens: De animales a dioses',
    autor: 'Yuval Noah Harari',
    isbn: '978-84-999-2622-3',
    genero: 'Historia',
    anio: 2011,
    editorial: 'Debate',
    copiasTotales: 4,
    sinopsis:
      'Recorrido panorámico por la evolución cultural, agrícola y científica de la humanidad desde los primeros Homo sapiens hasta la era moderna.',
  },
  {
    id: 'historia-minima-de-chile',
    titulo: 'Historia mínima de Chile',
    autor: 'Rafael Sagredo Baeza',
    isbn: '978-95-684-1091-9',
    genero: 'Historia',
    anio: 2014,
    editorial: 'El Colegio de México',
    copiasTotales: 3,
    sinopsis:
      'Síntesis rigurosa de los procesos sociales, económicos, geográficos y políticos que moldearon a Chile hasta el siglo XXI.',
  },
  {
    id: 'las-venas-abiertas-de-america-latina',
    titulo: 'Las venas abiertas de América Latina',
    autor: 'Eduardo Galeano',
    isbn: '978-84-323-1145-1',
    genero: 'Historia',
    anio: 1971,
    editorial: 'Siglo XXI',
    copiasTotales: 3,
    sinopsis:
      'Crónica histórica sobre los ciclos económicos y la transformación de los recursos naturales en el continente latinoamericano.',
  },
  {
    id: 'armas-germenes-y-acero',
    titulo: 'Armas, gérmenes y acero',
    autor: 'Jared Diamond',
    isbn: '978-84-830-6667-6',
    genero: 'Historia',
    anio: 1997,
    editorial: 'Debolsillo',
    copiasTotales: 2,
    sinopsis:
      'Investigación interdisciplinaria sobre los factores geográficos y medioambientales que influyeron en el desarrollo de las sociedades humanas.',
  },

  // --- Misterio (4 libros) ---
  {
    id: 'el-nombre-de-la-rosa',
    titulo: 'El nombre de la rosa',
    autor: 'Umberto Eco',
    isbn: '978-84-264-1848-7',
    genero: 'Misterio',
    anio: 1980,
    editorial: 'Lumen',
    copiasTotales: 3,
    sinopsis:
      'En una abadía benedictina del siglo XIV, Guillermo de Baskerville investiga una serie de muertes ligadas a una biblioteca laberíntica.',
  },
  {
    id: 'asesinato-en-el-orient-express',
    titulo: 'Asesinato en el Orient Express',
    autor: 'Agatha Christie',
    isbn: '978-84-670-4540-6',
    genero: 'Misterio',
    anio: 1934,
    editorial: 'Espasa',
    copiasTotales: 4,
    sinopsis:
      'El detective Hércules Poirot debe descifrar un enigma criminal a bordo de un tren detenido por una tormenta de nieve.',
  },
  {
    id: 'la-sombra-del-viento',
    titulo: 'La sombra del viento',
    autor: 'Carlos Ruiz Zafón',
    isbn: '978-84-081-6335-0',
    genero: 'Misterio',
    anio: 2001,
    editorial: 'Planeta',
    copiasTotales: 3,
    sinopsis:
      'En la Barcelona de posguerra, el joven Daniel Sempere rescata un libro maldito del Cementerio de los Libros Olvidados.',
  },
  {
    id: 'el-sabueso-de-los-baskerville',
    titulo: 'El sabueso de los Baskerville',
    autor: 'Arthur Conan Doyle',
    isbn: '978-84-910-5133-6',
    genero: 'Misterio',
    anio: 1902,
    editorial: 'Penguin Clásicos',
    copiasTotales: 2,
    sinopsis:
      'Sherlock Holmes y el doctor Watson investigan una antigua leyenda familiar en los páramos brumosos de Dartmoor.',
  },

  // --- Ensayo (3 libros) ---
  {
    id: 'el-infinito-en-un-junco',
    titulo: 'El infinito en un junco',
    autor: 'Irene Vallejo',
    isbn: '978-84-178-6079-0',
    genero: 'Ensayo',
    anio: 2019,
    editorial: 'Siruela',
    copiasTotales: 3,
    sinopsis:
      'Ensayo narrativo sobre la invención de los libros, los papiros y las bibliotecas en el mundo antiguo.',
  },
  {
    id: 'una-habitacion-propia',
    titulo: 'Una habitación propia',
    autor: 'Virginia Woolf',
    isbn: '978-84-322-1444-8',
    genero: 'Ensayo',
    anio: 1929,
    editorial: 'Seix Barral',
    copiasTotales: 3,
    sinopsis:
      'Reflexión fundamental sobre las condiciones materiales y culturales necesarias para la creación literaria.',
  },
  {
    id: 'el-laberinto-de-la-soledad',
    titulo: 'El laberinto de la soledad',
    autor: 'Octavio Paz',
    isbn: '978-84-376-1197-6',
    genero: 'Ensayo',
    anio: 1950,
    editorial: 'Cátedra',
    copiasTotales: 2,
    sinopsis:
      'Análisis cultural y filosófico sobre la identidad, los mitos y la historia moderna de México y América Latina.',
  },
]);

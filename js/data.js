// =============================================================================
// BANCO DE DATOS PEDAGÓGICOS · SCIENCE 4.º PRIMARIA · TEMA 2
// «La vida de las plantas» · Proyecto CLAVES Santillana / Grazalema
// Diseñado para Olivia · Preguntas conceptuales, misiones, exámenes y juegos
// =============================================================================

const SCIENCE_DATA = {
  // ---------------------------------------------------------------------------
  // METADATOS DEL TEMA
  // ---------------------------------------------------------------------------
  meta: {
    unit: 2,
    subject: "Ciencias de la Naturaleza / Science",
    title: "La vida de las plantas",
    subtitle: "Entrenador de Olivia (4.º de Primaria)",
    author: "Fran Guerrero",
    bookCollection: "CLAVES / Construyendo Mundos (Grazalema-Santillana)"
  },

  // ---------------------------------------------------------------------------
  // MISIONES TEMÁTICAS DE APRENDIZAJE (ENTRENAMIENTO PASO A PASO)
  // ---------------------------------------------------------------------------
  missions: [
    {
      id: "mision-1",
      title: "Misión 1: Anatomía Secreta de las Plantas",
      icon: "🌱",
      badge: "Maestra de Tallos y Raíces",
      description: "Descubre cómo son por dentro las raíces, los diferentes tipos de tallos y los secretos de las hojas.",
      questions: [
        {
          id: "m1-q1",
          type: "single",
          question: "¿Cuáles son las DOS funciones principales que realiza la raíz en las plantas?",
          options: [
            "Fabricar las flores y captar la luz del sol.",
            "Sujetar la planta al suelo y absorber agua y sales minerales.",
            "Producir frutos carnosos y repartir savia elaborada.",
            "Expulsar dióxido de carbono y sostener las ramas."
          ],
          correct: 1,
          explanation: "¡Exacto! La raíz cumple una doble misión vital: ancla firmemente la planta al terreno para que no se caiga y absorbe el agua y las sales minerales de la tierra a través de sus finos pelos absorbentes."
        },
        {
          id: "m1-q2",
          type: "single",
          question: "¿En qué se diferencia un árbol de un arbusto?",
          options: [
            "El árbol tiene tallo blando y el arbusto tiene tallo de madera.",
            "El árbol tiene un tronco leñoso alto del que salen las ramas a cierta altura; el arbusto tiene ramas que nacen casi a ras de suelo.",
            "Los árboles siempre dan frutos carnosos y los arbustos solo dan piñas.",
            "Los árboles no tienen raíces y los arbustos sí."
          ],
          correct: 1,
          explanation: "¡Muy bien! Ambos tienen tallo leñoso (de madera), pero el árbol tiene un único tronco alto que se ramifica arriba (como el pino o el roble), mientras que el arbusto tiene varios tallos que se ramifican desde la base del suelo (como el romero o la jara)."
        },
        {
          id: "m1-q3",
          type: "single",
          question: "Observa estas cuatro plantas: amapola, manzano, césped y trigo. ¿Cuáles de ellas tienen tallo herbáceo?",
          options: [
            "Solo el manzano.",
            "La amapola, el césped y el trigo.",
            "El manzano y el trigo únicamente.",
            "Ninguna, todas tienen tallo leñoso."
          ],
          correct: 1,
          explanation: "¡Genial! Los tallos herbáceos son delgados, verdes, blandos y flexibles. La amapola, el trigo y el césped son hierbas con tallo herbáceo. El manzano, en cambio, es un árbol con tronco leñoso."
        },
        {
          id: "m1-q4",
          type: "single",
          question: "En una hoja completa distinguimos el limbo y el peciolo. ¿Qué es el ENVÉS de la hoja?",
          options: [
            "El rabillo verde que une la hoja a la rama.",
            "La cara superior de la hoja que recibe el sol directo.",
            "La cara inferior (de abajo) de la hoja, donde suelen situarse los estomas.",
            "La punta afilada por donde gotea el agua de lluvia."
          ],
          correct: 2,
          explanation: "¡Correctísimo! El limbo tiene dos caras: el haz (la cara superior, más brillante y expuesta al sol) y el envés (la cara inferior, más protegida, donde están los estomas que dejan entrar y salir los gases)."
        },
        {
          id: "m1-q5",
          type: "single",
          question: "¿Por qué el tallo es tan importante para la nutrición de la planta?",
          options: [
            "Porque sostiene la planta y contiene conductos para transportar la savia bruta hacia las hojas y la savia elaborada al resto del cuerpo.",
            "Porque absorbe directamente las sales minerales del aire.",
            "Porque en él se produce todo el polen de la floración.",
            "Porque es el encargado de enterrar las semillas en otoño."
          ],
          correct: 0,
          explanation: "¡Exacto! El tallo no solo sostiene erguida la planta, sino que funciona como una autopista con dos direcciones de tubitos conductores: unos suben la savia bruta y otros reparten la savia elaborada."
        },
        {
          id: "m1-q6",
          type: "single",
          question: "La lechuga y las espinacas que comemos en la ensalada, ¿qué parte de la planta son principalmente?",
          options: [
            "Son las raíces subterráneas.",
            "Son los frutos secos.",
            "Son las hojas de la planta.",
            "Son las semillas del tallo."
          ],
          correct: 2,
          explanation: "¡Brillante! Cuando comemos lechuga, acelgas o espinacas nos alimentamos de las hojas de la planta. Cuando comemos zanahorias comemos la raíz, y cuando comemos apio comemos el tallo."
        }
      ]
    },

    {
      id: "mision-2",
      title: "Misión 2: El Laboratorio de la Fotosíntesis",
      icon: "☀️",
      badge: "Alquimista de la Clorofila",
      description: "Domina la transformación de la savia bruta en savia elaborada y el misterio del oxígeno.",
      questions: [
        {
          id: "m2-q1",
          type: "single",
          question: "¿Qué es exactamente la SAVIA BRUTA y de dónde procede?",
          options: [
            "Es el líquido azucarado fabricado en las hojas con la luz solar.",
            "Es la mezcla de agua y sales minerales absorbida del suelo por las raíces.",
            "Es el polen disuelto en el agua de la lluvia.",
            "Es el aceite que desprenden las flores para oler bien."
          ],
          correct: 1,
          explanation: "¡Eso es! La savia bruta es el agua y las sales minerales que las raíces toman de la tierra. Sube por el tallo hasta las hojas para servir de ingrediente a la fotosíntesis."
        },
        {
          id: "m2-q2",
          type: "single",
          question: "Para realizar la FOTOSÍNTESIS en sus hojas, ¿qué cuatro elementos necesita indispensablemente una planta?",
          options: [
            "Oxígeno, tierra seca, insectos y frío.",
            "Agua con sales minerales (savia bruta), dióxido de carbono (CO2), luz solar y clorofila.",
            "Azúcar refinado, abono artificial, viento y oscuridad.",
            "Savia elaborada, polen, frutos secos y lluvia torrencial."
          ],
          correct: 1,
          explanation: "¡Perfecto! La receta mágica de la fotosíntesis necesita: 1) Agua y sales (savia bruta), 2) Dióxido de carbono del aire, 3) Luz del sol, y 4) Clorofila (la sustancia verde que atrapa la luz en las hojas)."
        },
        {
          id: "m2-q3",
          type: "single",
          question: "¿Qué gas vital LIBERAN las plantas a la atmósfera durante la fotosíntesis?",
          options: [
            "Dióxido de carbono (CO2).",
            "Gas helio.",
            "Oxígeno (O2).",
            "Vapor de mercurio."
          ],
          correct: 2,
          explanation: "¡Correcto! Durante la fotosíntesis, las plantas expulsan oxígeno a la atmósfera. Gracias a ese oxígeno respiramos los seres humanos y el resto de animales."
        },
        {
          id: "m2-q4",
          type: "single",
          question: "¿Es verdad que las plantas respiran durante la noche?",
          options: [
            "No, las plantas solo respiran a pleno sol.",
            "Sí, las plantas respiran día y noche (toman oxígeno y expulsan CO2), aunque de día la fotosíntesis produce mucho más oxígeno del que consumen.",
            "No, las plantas nunca respiran, solo hacen fotosíntesis.",
            "Solo respiran las plantas que dan flores carnosas."
          ],
          correct: 1,
          explanation: "¡Pregunta de 10! Como todos los seres vivos, las plantas necesitan respirar continuamente (día y noche) tomando oxígeno. Pero de día hacen además la fotosíntesis, generando muchísimo más oxígeno del que gastan."
        },
        {
          id: "m2-q5",
          type: "single",
          question: "¿En qué se diferencia la savia BRUTA de la savia ELABORADA?",
          options: [
            "La bruta es el alimento terminado y la elaborada solo tiene agua.",
            "La bruta contiene agua y sales que suben desde la raíz; la elaborada es el alimento rico en nutrientes fabricado en las hojas que se reparte por toda la planta.",
            "Son exactamente lo mismo, solo cambia el color según la estación.",
            "La savia elaborada solo existe en las raíces de los árboles viejos."
          ],
          correct: 1,
          explanation: "¡Clarísimo! La savia bruta son los ingredientes iniciales (agua + sales). La savia elaborada es el «plato preparado» (alimento nutritivo fabricado en las hojas) que nutre a toda la planta."
        },
        {
          id: "m2-q6",
          type: "single",
          question: "¿Cómo se llama el pigmento de color verde presente en las hojas que atrapa la energía del sol?",
          options: [
            "Melanina.",
            "Clorofila.",
            "Hemoglobina.",
            "Polenina."
          ],
          correct: 1,
          explanation: "¡Genial! La clorofila es la sustancia verde presente en las hojas y tallos verdes. Es la responsable del color de la vegetación y la clave para capturar la energía lumínica del sol."
        }
      ]
    },

    {
      id: "mision-3",
      title: "Misión 3: Detective de la Flor y la Reproducción",
      icon: "🌸",
      badge: "Inspectora Polinizadora",
      description: "Aprende las 4 partes de la flor, cómo viaja el polen y el nacimiento de frutos y semillas.",
      questions: [
        {
          id: "m3-q1",
          type: "single",
          question: "¿Cuáles son las cuatro partes principales de una flor completa?",
          options: [
            "Raíz, tronco, ramas y corteza.",
            "Cáliz (sépalos), corola (pétalos), estambres y pistilo.",
            "Limbo, peciolo, haz y envés.",
            "Savia bruta, savia elaborada, estoma y clorofila."
          ],
          correct: 1,
          explanation: "¡Excelente! Una flor completa consta de: Cáliz (formado por sépalos verdes), Corola (formada por pétalos de colores), Estambres (órganos masculinos) y Pistilo (órgano femenino)."
        },
        {
          id: "m3-q2",
          type: "single",
          question: "¿Qué parte de la flor es el órgano FEMENINO y qué forma suele tener?",
          options: [
            "Los estambres, que parecen bastoncillos con polvo amarillo.",
            "La corola, que tiene forma de corona plana.",
            "El pistilo, que tiene forma de botella o matraz en el centro de la flor.",
            "El cáliz, que tiene forma de estrella verde."
          ],
          correct: 2,
          explanation: "¡Correcto! El pistilo es el órgano reproductor femenino. En su base ensanchada (el ovario) se encuentran los óvulos esperando a ser fecundados por el polen."
        },
        {
          id: "m3-q3",
          type: "single",
          question: "¿Dónde se fabrica y almacena el POLEN en la flor?",
          options: [
            "En el ovario del pistilo.",
            "En las anteras de los estambres (órgano masculino).",
            "En los sépalos del cáliz.",
            "En el envés de las hojas verdes."
          ],
          correct: 1,
          explanation: "¡Muy bien! Los estambres son los órganos masculinos. En su extremo tienen unos saquitos llamados anteras, donde se producen miles de granos de polen."
        },
        {
          id: "m3-q4",
          type: "single",
          question: "Tras la fecundación, los pétalos se marchitan y caen. ¿En qué se transforman el OVARIO y los ÓVULOS?",
          options: [
            "El ovario se convierte en una nueva raíz y los óvulos en hojas.",
            "El ovario madura y se convierte en el FRUTO, y los óvulos en las SEMILLAS.",
            "El ovario se convierte en corteza de árbol y los óvulos en ramas.",
            "El ovario desaparece por completo y no queda nada."
          ],
          correct: 1,
          explanation: "¡Impresionante! Esta es una regla de oro de la botánica: el ovario fecundado crece y se convierte en el fruto jugoso o seco, y los óvulos de su interior se convierten en las semillas."
        },
        {
          id: "m3-q5",
          type: "single",
          question: "¿Por qué los pétalos de la corola suelen tener colores tan llamativos y aromas agradables?",
          options: [
            "Para asustar a los pájaros herbívoros.",
            "Para atraer a los insectos polinizadores (como abejas y mariposas) que transportarán el polen.",
            "Para no enfriarse durante la noche de invierno.",
            "Para absorber más sales minerales de las gotas de lluvia."
          ],
          correct: 1,
          explanation: "¡Cierto! La naturaleza es ingeniosa: los colores brillantes y los olores dulces de los pétalos invitan a abejas y mariposas a beber néctar. Al hacerlo, se les pega el polen al cuerpo y lo llevan a otra flor."
        },
        {
          id: "m3-q6",
          type: "single",
          question: "¿Qué contiene en su interior toda semilla?",
          options: [
            "Solamente agua pura congelada.",
            "Un embrión (una plantita en miniatura) y una reserva de sustancias nutritivas.",
            "Un grano de arena y una gota de clorofila.",
            "Una flor diminuta con pétalos ya abiertos."
          ],
          correct: 1,
          explanation: "¡Exacto! La semilla es como una cuna mágica: guarda un embrión vivo y una despensa de alimentos para que la pequeña plantita pueda germinar y crecer hasta tener sus primeras raíces y hojas."
        }
      ]
    },

    {
      id: "mision-4",
      title: "Misión 4: Clasificación del Reino Vegetal",
      icon: "🌲",
      badge: "Guardiana de la Biodiversidad",
      description: "Distingue plantas con semillas de las que no las tienen, y gimnospermas de angiospermas.",
      questions: [
        {
          id: "m4-q1",
          type: "single",
          question: "¿En qué dos grupos se clasifican las plantas según su forma de reproducirse?",
          options: [
            "Plantas acuáticas y plantas aéreas.",
            "Plantas con semillas y plantas sin semillas.",
            "Plantas con frutos carnosos y plantas venenosas.",
            "Plantas comestibles y plantas decorativas."
          ],
          correct: 1,
          explanation: "¡Así es! El gran criterio científico de clasificación de las plantas es su reproducción: plantas sin semillas (que se reproducen por esporas) y plantas con semillas (espermatofitas)."
        },
        {
          id: "m4-q2",
          type: "single",
          question: "¿Cuáles de los siguientes son ejemplos de plantas SIN SEMILLAS que se reproducen mediante esporas?",
          options: [
            "El manzano y el limonero.",
            "Los musgos y los helechos.",
            "El pino piñonero y el abeto.",
            "El trigo y la amapola."
          ],
          correct: 1,
          explanation: "¡Perfecto! Los musgos y los helechos son plantas sin flores ni semillas. Producen esporas diminutas y ligeras que el viento o el agua dispersan en ambientes húmedos."
        },
        {
          id: "m4-q3",
          type: "single",
          question: "¿Qué caracteriza a las plantas GIMNOSPERMAS como los pinos y los cipreses?",
          options: [
            "Tienen flores muy vistosas con pétalos de colores y frutos con pulpa dulce.",
            "No producen frutos; sus semillas se forman al descubierto dentro de piñas o conos, y suelen tener hojas con forma de aguja o escama.",
            "Son plantas acuáticas que no tienen raíces.",
            "Solo crecen en el fondo del mar."
          ],
          correct: 1,
          explanation: "¡Muy bien! Las gimnospermas (palabra que significa 'semilla desnuda') tienen semillas en piñas leñosas, nunca en frutos carnosos, y sus hojas suelen tener forma de aguja (acículas) perennes."
        },
        {
          id: "m4-q4",
          type: "single",
          question: "¿Por qué el almendro, la tomatera y el rosal pertenecen al grupo de las ANGIOSPERMAS?",
          options: [
            "Porque tienen flores verdaderas y sus semillas están protegidas dentro de un fruto.",
            "Porque no necesitan agua para sobrevivir.",
            "Porque se reproducen únicamente por esporas.",
            "Porque sus hojas son siempre agujas afiladas que pinchan."
          ],
          correct: 0,
          explanation: "¡Exacto! Las angiospermas son las plantas con flores completas cuyas semillas se desarrollan y maduran protegidas en el interior de un fruto."
        },
        {
          id: "m4-q5",
          type: "single",
          question: "Si paseas por un bosque cerca de un arroyo sombrío y encuentras plantas con hojas grandes divididas (frondes) y puntos marrones (soros) por detrás, ¿qué planta estás observando?",
          options: [
            "Un pino carrasco.",
            "Un helecho.",
            "Un rosal silvestre.",
            "Un naranjo."
          ],
          correct: 1,
          explanation: "¡De película botánica! Se trata de un helecho. Sus hojas características se llaman frondes y en su envés tienen soros, que son los saquitos que albergan miles de esporas."
        },
        {
          id: "m4-q6",
          type: "single",
          question: "¿Por qué los musgos son plantas tan pequeñas y viven siempre en rocas o troncos húmedos y a la sombra?",
          options: [
            "Porque son muy sencillos, carecen de vasos conductores verdaderos y necesitan absorber humedad directamente por toda su superficie.",
            "Porque les da miedo la luz del sol.",
            "Porque sus raíces miden más de diez metros bajo tierra.",
            "Porque son parásitos de los pájaros."
          ],
          correct: 0,
          explanation: "¡Excelente razonamiento! Los musgos son plantas microscópicas o milimétricas sin tallos leñosos ni vasos complejos. Como no tienen raíces profundas, necesitan vivir pegados a lugares con humedad constante."
        }
      ]
    },

    {
      id: "mision-5",
      title: "Misión 5: Frutos, Ecosistemas y Utilidades",
      icon: "🍎",
      badge: "Defensora del Bosque",
      description: "Clasifica frutos carnosos y secos, y descubre por qué las plantas salvan nuestro planeta.",
      questions: [
        {
          id: "m5-q1",
          type: "single",
          question: "Observa estos alimentos: melocotón, nuez, sandía y almendra. ¿Cuáles son FRUTOS SECOS?",
          options: [
            "El melocotón y la sandía.",
            "La nuez y la almendra.",
            "Todos ellos son frutos carnosos.",
            "Solo la sandía es un fruto seco."
          ],
          correct: 1,
          explanation: "¡Correcto! La nuez y la almendra tienen cáscaras duras y leñosas y apenas contienen agua: son frutos secos. El melocotón y la sandía son jugosos y carnosos."
        },
        {
          id: "m5-q2",
          type: "single",
          question: "¿Por qué los frutos carnosos son tan jugosos y dulces?",
          options: [
            "Para atraer a los animales que, al comérselos, transportan y dispersan las semillas a otros lugares lejos de la planta madre.",
            "Para que la planta pueda beber de su propio jugo si hay sequía.",
            "Para hacer que el árbol pese más y se caiga.",
            "Es una casualidad, no tiene ninguna función."
          ],
          correct: 0,
          explanation: "¡Genial! Es una maravillosa estrategia de dispersión de semillas: los pájaros o mamíferos comen el fruto jugoso y expulsan la semilla intacta en otro sitio, permitiendo que la especie conquiste nuevos territorios."
        },
        {
          id: "m5-q3",
          type: "single",
          question: "¿Cómo ayudan las raíces de los árboles y plantas a prevenir la EROSIÓN del suelo?",
          options: [
            "Haciendo que la tierra se vuelva de cristal.",
            "Sujetando la tierra con una densa red de raíces para que las lluvias fuertes y el viento no se lleven el suelo fértil.",
            "Calentando el terreno como una estufa.",
            "Atrayendo a los topos."
          ],
          correct: 1,
          explanation: "¡Muy importante! En los montes sin vegetación, las tormentas arrastran la tierra y crean desiertos. Los bosques con sus millones de raíces entrelazadas actúan como una malla que sujeta y protege el suelo fértil."
        },
        {
          id: "m5-q4",
          type: "single",
          question: "¿Cuál de estos materiales de uso cotidiano procede DIRECTAMENTE del reino vegetal?",
          options: [
            "El plástico sintético de las botellas.",
            "El papel de tus cuadernos, la madera de las mesas y el hilo de algodón de tu camiseta.",
            "El hierro de las tijeras y las cucharas.",
            "El vidrio de las ventanas."
          ],
          correct: 1,
          explanation: "¡Exacto! El papel se elabora a partir de la celulosa de los árboles, los muebles de madera proceden de los troncos y el algodón es una fibra que envuelve las semillas de la planta del algodón."
        },
        {
          id: "m5-q5",
          type: "single",
          question: "¿Qué planta medicinal es comúnmente utilizada en infusión para aliviar el dolor de estómago o ayudar a la digestión?",
          options: [
            "La manzanilla.",
            "El ciprés.",
            "El pino piñonero.",
            "El musgo de las rocas."
          ],
          correct: 0,
          explanation: "¡De diez! La manzanilla es una planta con flores parecidas a margaritas muy apreciada por sus propiedades calmantes y digestivas desde hace siglos."
        },
        {
          id: "m5-q6",
          type: "single",
          question: "¿Por qué decimos que las plantas son la 'base de la cadena trófica' en todos los ecosistemas terrestres?",
          options: [
            "Porque son los productores primarios capaces de fabricar su propio alimento y alimentar a los animales herbívoros.",
            "Porque son los animales más rápidos cazando presas.",
            "Porque solo comen carne en la selva.",
            "Porque viven debajo de las piedras de los ríos."
          ],
          correct: 0,
          explanation: "¡Sobresaliente! Sin las plantas, ningún animal terrestre podría vivir: los herbívoros no tendrían qué comer, y los carnívoros tampoco tendrían presas. ¡Toda la vida animal depende del reino vegetal!"
        }
      ]
    }
  ],

  // ---------------------------------------------------------------------------
  // SIMULADOR DE EXAMEN (PRUEBAS A Y B CON PREGUNTAS ESCRITAS, HUECOS Y TEST)
  // ---------------------------------------------------------------------------
  exams: {
    // PRUEBA A: Caso Práctico Competencial (Sofía, Mateo y Olivia en la Sierra)
    testA: {
      id: "test-a",
      name: "Prueba A: La Gran Expedición Botánica en la Sierra",
      badge: "Exploradora de Campo",
      subtitle: "10 preguntas competenciales que combinan clasificación, huecos, escritura y razonamiento",
      intro: "Sofía, Mateo y Olivia han salido de excursión científica con su clase de 4.º de Primaria por la Sierra. Llevan lupas, cuaderno de campo y bolsas para observar los pinares, las matas aromáticas, el arroyo sombrío y un pequeño huerto ecológico.",
      questions: [
        {
          id: "pa-1",
          type: "classify_inputs",
          question: "En el sendero del parque, Sofía y Mateo anotan cuatro especies distintas. Escribe o selecciona si cada planta tiene tallo «herbáceo» o «leñoso»:",
          quickOptions: ["Herbáceo", "Leñoso"],
          items: [
            { name: "Amapola silvestre de pétalos rojos", placeholder: "herbáceo o leñoso...", accepted: ["herbáceo", "herbaceo", "tallo herbáceo", "tallo herbaceo"] },
            { name: "Pino piñonero de 18 metros", placeholder: "herbáceo o leñoso...", accepted: ["leñoso", "lenoso", "tallo leñoso", "tallo lenoso"] },
            { name: "Romero aromático junto al camino", placeholder: "herbáceo o leñoso...", accepted: ["leñoso", "lenoso", "tallo leñoso", "tallo lenoso"] },
            { name: "Trigo dorado del sembrado", placeholder: "herbáceo o leñoso...", accepted: ["herbáceo", "herbaceo", "tallo herbáceo", "tallo herbaceo"] }
          ],
          hint: "Recuerda que tanto los árboles como los arbustos tienen tallos duros de madera.",
          explanation: "¡Muy bien! Las amapolas y el trigo son hierbas con tallo herbáceo (blando, verde y flexible). Tanto los pinos (árboles) como el romero (arbusto) poseen tallo leñoso."
        },
        {
          id: "pa-2",
          type: "multiple_choice",
          question: "Mateo señala un roble gigante y una mata de romero y pregunta: «Si ambos tienen tallo leñoso, ¿qué los diferencia?» Elige la explicación correcta:",
          options: [
            "El árbol tiene un tronco alto que se divide en ramas a cierta altura del suelo; el arbusto tiene tallos cortos cuyas ramas salen casi desde la base.",
            "El árbol tiene hojas todo el año y el arbusto nunca tiene hojas.",
            "El arbusto no tiene raíces y el árbol sí.",
            "El árbol es siempre una gimnosperma y el arbusto es un helecho."
          ],
          correct: 0,
          hint: "Fíjate a qué altura del suelo empiezan a salir las ramas.",
          explanation: "¡Exacto! La gran diferencia entre árbol y arbusto está en su tronco: el árbol presenta un tronco único alto que se ramifica arriba, mientras que el arbusto se ramifica muy cerca del suelo."
        },
        {
          id: "pa-3",
          type: "fill_blanks",
          question: "Al visitar el huerto ecológico, recogen zanahorias, apio y espinacas. Completa las funciones de estas partes de la planta:",
          template: "La zanahoria es la {0} de la planta, encargada de sujetarla al terreno y absorber agua y sales minerales. El apio es un {1} que sostiene la planta y transporta la savia. Y las espinacas son las {2}, donde se fabrica el alimento.",
          blanks: [
            { placeholder: "parte...", accepted: ["raíz", "raiz", "la raíz", "la raiz"] },
            { placeholder: "parte...", accepted: ["tallo", "el tallo"] },
            { placeholder: "parte...", accepted: ["hojas", "las hojas", "hoja"] }
          ],
          wordBank: ["raíz", "tallo", "hojas", "flor", "semilla", "espora"],
          hint: "Piensa qué parte crece bajo tierra, cuál sostiene erguida a la planta y cuál hace de cocina.",
          explanation: "¡Excelente! Comemos distintas partes vegetales: la raíz (zanahoria) fija y absorbe, el tallo (apio) sostiene y transporta, y las hojas (espinacas) elaboran el alimento."
        },
        {
          id: "pa-4",
          type: "fill_blanks",
          question: "Sofía observa un roble bañándose en la luz del sol y explica en su cuaderno cómo fabrica su alimento. Rellena los huecos del proceso:",
          template: "Las raíces absorben agua y sales minerales formando la {0}. Esta sube por el tallo hasta las hojas, donde la sustancia verde llamada {1} atrapa la luz solar. Allí ocurre la {2}, transformándola en savia elaborada y liberando {3} al aire.",
          blanks: [
            { placeholder: "savia...", accepted: ["savia bruta", "la savia bruta"] },
            { placeholder: "pigmento...", accepted: ["clorofila", "la clorofila"] },
            { placeholder: "proceso...", accepted: ["fotosíntesis", "fotosintesis", "la fotosíntesis", "la fotosintesis"] },
            { placeholder: "gas...", accepted: ["oxígeno", "oxigeno", "el oxígeno", "el oxigeno", "o2"] }
          ],
          wordBank: ["savia bruta", "clorofila", "fotosíntesis", "oxígeno", "polen", "esporas"],
          hint: "Primero sube el agua con sales (bruta), la clorofila capta el sol y al final se expulsa el gas que respiramos.",
          explanation: "¡Impecable! La savia bruta sube hasta las hojas; gracias a la clorofila, la luz solar y el CO2 se produce la fotosíntesis, generando savia elaborada y oxígeno."
        },
        {
          id: "pa-5",
          type: "text_input",
          question: "Con su lupa, Olivia examina una flor silvestre de jara. Escribe el nombre de la parte de la flor que corresponde a cada observación:",
          inputs: [
            { label: "Hojas blancas vistosas que forman la corola y atraen insectos", placeholder: "Escribe el nombre...", accepted: ["pétalos", "petalos", "los pétalos", "los petalos", "pétalo", "petalo"] },
            { label: "Órganos masculinos con polvo amarillo (polen)", placeholder: "Escribe el nombre...", accepted: ["estambres", "los estambres", "estambre"] },
            { label: "Órgano femenino central en forma de botella con óvulos", placeholder: "Escribe el nombre...", accepted: ["pistilo", "el pistilo"] }
          ],
          wordBank: ["pétalos", "estambres", "pistilo", "sépalos", "soros", "frondes"],
          hint: "La corola tiene pétalos, la parte masculina son los estambres y la femenina es el pistilo.",
          explanation: "¡De matrícula! Los pétalos forman la corola colorida; los estambres producen el polen en sus anteras; y el pistilo contiene el ovario con los óvulos."
        },
        {
          id: "pa-6",
          type: "text_input",
          question: "Junto al arroyo fresco y sombrío encuentran dos grupos de plantas sin flores ni semillas alfombrando las rocas húmedas. Escribe sus nombres y cómo se reproducen:",
          inputs: [
            { label: "Plantitas diminutas y sencillas pegadas a las rocas húmedas", placeholder: "Nombre del grupo...", accepted: ["musgos", "musgo", "los musgos"] },
            { label: "Plantas de hojas grandes divididas (frondes) en la orilla", placeholder: "Nombre del grupo...", accepted: ["helechos", "helecho", "los helechos"] },
            { label: "Células reproductoras que utilizan en lugar de semillas", placeholder: "Se reproducen por...", accepted: ["esporas", "espora", "las esporas"] }
          ],
          wordBank: ["musgos", "helechos", "esporas", "piñas", "flores", "semillas"],
          hint: "Son los dos grupos de plantas sin semillas; en el envés de los helechos hay puntitos con esporas.",
          explanation: "¡Genial! Los musgos y los helechos no producen flores ni semillas; viven en lugares húmedos y umbríos y se reproducen mediante esporas."
        },
        {
          id: "pa-7",
          type: "classify_inputs",
          question: "Clasifica estos cuatro árboles de la ruta escribiendo si son «angiosperma» (flores y frutos) o «gimnosperma» (piñas sin fruto):",
          quickOptions: ["Angiosperma", "Gimnosperma"],
          items: [
            { name: "Pino piñonero (con hojas en aguja y piñas)", placeholder: "angiosperma o gimnosperma...", accepted: ["gimnosperma", "gimnospermas"] },
            { name: "Manzano del huerto (flores blancas y manzanas)", placeholder: "angiosperma o gimnosperma...", accepted: ["angiosperma", "angiospermas"] },
            { name: "Abeto blanco de montaña (conos leñosos)", placeholder: "angiosperma o gimnosperma...", accepted: ["gimnosperma", "gimnospermas"] },
            { name: "Almendro en flor (flores rosas y almendras)", placeholder: "angiosperma o gimnosperma...", accepted: ["angiosperma", "angiospermas"] }
          ],
          hint: "Si forma piñas y no frutos verdaderos es gimnosperma; si tiene flores completas y frutos es angiosperma.",
          explanation: "¡Perfecto! El pino y el abeto son gimnospermas (semillas en piñas). El manzano y el almendro son angiospermas porque sus semillas maduran dentro de un fruto."
        },
        {
          id: "pa-8",
          type: "classify_inputs",
          question: "En la merienda sacan varios frutos de sus mochilas. Escribe o selecciona si cada fruto es «carnoso» o «seco»:",
          quickOptions: ["Carnoso", "Seco"],
          items: [
            { name: "Manzana roja jugosa", placeholder: "carnoso o seco...", accepted: ["carnoso", "carnosos", "fruto carnoso"] },
            { name: "Nuez con cáscara leñosa dura", placeholder: "carnoso o seco...", accepted: ["seco", "secos", "fruto seco"] },
            { name: "Melocotón tierno y dulce", placeholder: "carnoso o seco...", accepted: ["carnoso", "carnosos", "fruto carnoso"] },
            { name: "Almendra con poca agua en su interior", placeholder: "carnoso o seco...", accepted: ["seco", "secos", "fruto seco"] }
          ],
          hint: "Carnoso = pulpa tierna con mucha agua; Seco = paredes duras y muy poca agua.",
          explanation: "¡Muy bien! La manzana y el melocotón son frutos carnosos llenos de agua y pulpa. La nuez y la almendra son frutos secos de paredes duras."
        },
        {
          id: "pa-9",
          type: "multiple_choice",
          question: "El guarda forestal les muestra una ladera que sufrió un incendio el año pasado y explica que la lluvia está arrastrando la tierra. ¿Qué función vital de las plantas se perdió?",
          options: [
            "La sujeción del terreno mediante la red de raíces, que evita la erosión del suelo.",
            "El brillo verde de las rocas del río.",
            "La capacidad de los árboles para producir sal mineral.",
            "La evaporación de los estambres durante la noche."
          ],
          correct: 0,
          hint: "Piensa en la red subterránea que forman las raíces bajo el bosque.",
          explanation: "¡Fundamental! Las raíces de árboles y arbustos sujetan la tierra fértil como una malla natural; sin vegetación, el agua y el viento erosionan el suelo."
        },
        {
          id: "pa-10",
          type: "multiple_choice",
          question: "Antes de volver al colegio, Mateo y Sofía redactan un decálogo para proteger el reino vegetal. ¿Qué acción es la correcta?",
          options: [
            "Arrancar flores silvestres para hacer ramos grandes en cada ruta.",
            "No abandonar basuras ni vidrios en el monte para evitar incendios, respetar las plantas sin pisarlas y participar en plantaciones de especies autóctonas.",
            "Talar todos los arbustos secos porque no dan frutos carnosos.",
            "Regar los helechos del río con refrescos azucarados."
          ],
          correct: 1,
          hint: "El respeto y la prevención de incendios son esenciales.",
          explanation: "¡Sobresaliente! Cuidar la flora evitando residuos que causen incendios, no arrancar plantas silvestres y reforestar son las medidas clave para proteger los ecosistemas."
        }
      ]
    },

    // PRUEBA B: Dominio de Conceptos y Saberes Clave (Equivalente curricular Santillana)
    testB: {
      id: "test-b",
      name: "Prueba B: Dominio de Conceptos y Saberes Clave",
      badge: "Catedrática de Botánica",
      subtitle: "10 preguntas de rigor escolar: rellenar definiciones, escribir términos y detectar trampas",
      intro: "Esta prueba evalúa los saberes esenciales de 4.º de Primaria con el formato real del control: completar definiciones exactas, nombrar órganos, clasificar grupos vegetales y detectar errores.",
      questions: [
        {
          id: "pb-1",
          type: "fill_blanks",
          question: "1. Completa las siguientes definiciones sobre las partes de la planta utilizando las palabras del banco de ayuda:",
          template: "La raíz es la encargada de {0} la planta al terreno y absorber del {1} agua y sales minerales. El tallo se encarga de sostener la planta y {2} el agua y otras sustancias a todas sus partes. Las hojas son las encargadas de {3} el alimento de la planta.",
          blanks: [
            { placeholder: "verbo...", accepted: ["sujetar", "fijar", "anclar"] },
            { placeholder: "lugar...", accepted: ["suelo", "terreno"] },
            { placeholder: "verbo...", accepted: ["transportar", "llevar", "repartir", "conducir"] },
            { placeholder: "verbo...", accepted: ["fabricar", "elaborar", "producir", "crear"] }
          ],
          wordBank: ["sujetar", "suelo", "transportar", "fabricar", "polinizar", "germinar"],
          explanation: "¡Definición oficial perfecta! Raíz: sujeta y absorbe del suelo; Tallo: sostiene y transporta; Hojas: fabrican el alimento."
        },
        {
          id: "pb-2",
          type: "text_input",
          question: "2. Escribe el nombre de cada parte de la hoja que corresponde a estas definiciones:",
          inputs: [
            { label: "Parte ancha y plana de la hoja", placeholder: "Escribe el término...", accepted: ["limbo", "el limbo"] },
            { label: "Rabillo que une la hoja al tallo o rama", placeholder: "Escribe el término...", accepted: ["peciolo", "pecíolo", "el peciolo", "el pecíolo"] },
            { label: "Cara inferior de la hoja donde están los estomas", placeholder: "Escribe el término...", accepted: ["envés", "enves", "el envés", "el enves"] }
          ],
          wordBank: ["limbo", "peciolo", "envés", "haz", "cáliz", "estambre"],
          explanation: "Las hojas constan de peciolo (rabillo) y limbo (lámina), cuya cara superior se llama haz y la inferior envés."
        },
        {
          id: "pb-3",
          type: "fill_blanks",
          question: "3. Completa cómo se llama el proceso de fabricación del alimento en las plantas, qué sustancia produce y en qué órgano sucede:",
          template: "El proceso mediante el cual las plantas transforman la savia bruta en {0} gracias a la luz solar y al dióxido de carbono se denomina {1}, y tiene lugar principalmente en las {2}.",
          blanks: [
            { placeholder: "savia...", accepted: ["savia elaborada", "la savia elaborada"] },
            { placeholder: "proceso...", accepted: ["fotosíntesis", "fotosintesis", "la fotosíntesis", "la fotosintesis"] },
            { placeholder: "órgano...", accepted: ["hojas", "las hojas", "hojas verdes"] }
          ],
          wordBank: ["savia elaborada", "fotosíntesis", "hojas", "savia bruta", "raíces", "polinización"],
          explanation: "La fotosíntesis ocurre en las hojas y transforma la savia bruta + CO2 + luz solar en savia elaborada."
        },
        {
          id: "pb-4",
          type: "text_input",
          question: "4. Relaciona cada descripción con las 4 partes de una flor completa escribiendo su nombre exacto:",
          inputs: [
            { label: "Formado por hojitas verdes llamadas sépalos", placeholder: "Parte de la flor...", accepted: ["cáliz", "caliz", "el cáliz", "el caliz"] },
            { label: "Compuesta por hojas de colores llamadas pétalos", placeholder: "Parte de la flor...", accepted: ["corola", "la corola"] },
            { label: "Órgano masculino de la flor donde se forma el polen", placeholder: "Parte de la flor...", accepted: ["estambres", "estambre", "los estambres", "el estambre"] },
            { label: "Órgano femenino con forma de botella que guarda los óvulos", placeholder: "Parte de la flor...", accepted: ["pistilo", "el pistilo"] }
          ],
          wordBank: ["Cáliz", "Corola", "Estambres", "Pistilo", "Limbo", "Frondes"],
          explanation: "Una flor completa tiene: cáliz (sépalos), corola (pétalos), estambres (órgano masculino) y pistilo (órgano femenino)."
        },
        {
          id: "pb-5",
          type: "fill_blanks",
          question: "5. Completa el texto sobre la reproducción sexual de las plantas con semillas:",
          template: "En los estambres se produce el {0}. Cuando llega al pistilo y fecunda el óvulo, el ovario madura y se transforma en el {1}, mientras que el óvulo se transforma en la {2}. Esta guarda en su interior una plantita muy pequeña llamada {3} y reservas nutritivas.",
          blanks: [
            { placeholder: "polvo...", accepted: ["polen", "el polen"] },
            { placeholder: "estructura...", accepted: ["fruto", "el fruto"] },
            { placeholder: "estructura...", accepted: ["semilla", "la semilla"] },
            { placeholder: "plantita...", accepted: ["embrión", "embrion", "el embrión", "el embrion"] }
          ],
          wordBank: ["polen", "fruto", "semilla", "embrión", "espora", "sépalo"],
          explanation: "¡Regla de oro! Polen -> fecundación -> el ovario se transforma en fruto y el óvulo en semilla (que contiene el embrión y alimento)."
        },
        {
          id: "pb-6",
          type: "multiple_choice",
          question: "6. ¡Cuidado con la trampa de examen! Señala cuál de estas cuatro afirmaciones sobre flores y frutos es FALSA:",
          options: [
            "En las anteras de los estambres se produce el polen.",
            "El ovario fecundado madura y se transforma en el fruto que protege las semillas.",
            "Los frutos secos son jugosos porque acumulan gran cantidad de agua en su interior.",
            "La semilla contiene en su interior un embrión y alimento para germinar."
          ],
          correct: 2,
          explanation: "¡Trampa detectada! Los frutos secos NO son jugosos: tienen paredes duras y muy poca agua (nuez, almendra). Los frutos jugosos con mucha agua son los carnosos."
        },
        {
          id: "pb-7",
          type: "text_input",
          question: "7. Lee las siguientes características y escribe a qué grupo de plantas se refiere cada una (angiospermas, gimnospermas, helechos o musgos):",
          inputs: [
            { label: "Plantas muy pequeñas y sencillas sin semillas ni vasos desarrollados", placeholder: "Grupo...", accepted: ["musgos", "musgo", "los musgos"] },
            { label: "No producen frutos y sus semillas se forman en piñas", placeholder: "Grupo...", accepted: ["gimnospermas", "gimnosperma", "las gimnospermas"] },
            { label: "Tienen hojas grandes llamadas frondes y no tienen semillas", placeholder: "Grupo...", accepted: ["helechos", "helecho", "los helechos"] },
            { label: "Tienen flores vistosas y producen frutos con las semillas dentro", placeholder: "Grupo...", accepted: ["angiospermas", "angiosperma", "las angiospermas"] }
          ],
          wordBank: ["musgos", "helechos", "gimnospermas", "angiospermas"],
          explanation: "Musgos y helechos se reproducen por esporas; gimnospermas tienen semillas en piñas; angiospermas tienen flores completas y frutos."
        },
        {
          id: "pb-8",
          type: "text_input",
          question: "8. Responde con precisión a estas dos preguntas cortas del tema:",
          inputs: [
            { label: "¿Qué gas fundamental para los animales producen las plantas durante la fotosíntesis?", placeholder: "Escribe el gas...", accepted: ["oxígeno", "oxigeno", "el oxígeno", "el oxigeno", "o2"] },
            { label: "¿En qué función vital nos basamos principalmente para clasificar las plantas (con o sin semillas)?", placeholder: "Escribe la función...", accepted: ["reproducción", "reproduccion", "la reproducción", "la reproduccion", "función de reproducción"] }
          ],
          wordBank: ["oxígeno", "dióxido de carbono", "reproducción", "nutrición", "relación"],
          explanation: "Las plantas liberan oxígeno durante la fotosíntesis y se clasifican según su función de reproducción (con semillas o por esporas)."
        },
        {
          id: "pb-9",
          type: "multiple_choice",
          question: "9. Ordena cronológicamente los 5 momentos clave en la nutrición de una planta:",
          options: [
            "1. Absorción de savia bruta -> 2. Transporte por el tallo -> 3. Captación de luz solar y CO2 -> 4. Transformación en savia elaborada -> 5. Distribución por toda la planta.",
            "1. Fotosíntesis -> 2. Absorción de savia elaborada -> 3. Formación de polen -> 4. Caída de hojas -> 5. Subida de savia bruta.",
            "1. Distribución de savia elaborada -> 2. Absorción de tierra -> 3. Respiración -> 4. Producción de piñas -> 5. Fotosíntesis.",
            "1. Transporte -> 2. Distribución -> 3. Absorción -> 4. Evaporación -> 5. Fecundación."
          ],
          correct: 0,
          explanation: "¡Orden perfecto! Raíz absorbe agua/sales (savia bruta) -> tallo transporta -> hojas captan luz y CO2 -> fotosíntesis crea savia elaborada -> reparto a toda la planta."
        },
        {
          id: "pb-10",
          type: "multiple_choice",
          question: "10. Selecciona la opción que recoge tres utilidades fundamentales de las plantas para las personas:",
          options: [
            "Alimentación directa (frutas, verduras, cereales), producción de oxígeno y obtención de materias primas y medicamentos (madera, papel, algodón, manzanilla).",
            "Solo sirven para decorar jarrones los fines de semana.",
            "Exclusivamente para dar sombra a los coches aparcados en verano.",
            "Únicamente para que aniden los pájaros en primavera."
          ],
          correct: 0,
          explanation: "¡Excelente! Las plantas son vitales: aportan oxígeno, alimentos, materiales (madera, papel, fibras textiles) y principios medicinales."
        }
      ]
    }
  },

  // ---------------------------------------------------------------------------
  // BANCO EXTENDIDO PARA EL DESAFÍO EXPRESS (22 PREGUNTAS VARIADAS)
  // ---------------------------------------------------------------------------
  expressQuestions: [
    {
      q: "¿Cómo se llama el rabillo que une la lámina de la hoja con la rama?",
      options: ["Limbo", "Peciolo", "Estambre", "Cáliz"],
      correct: 1,
      exp: "El peciolo es el rabillo vegetal que conecta el limbo de la hoja con el tallo."
    },
    {
      q: "¿En qué cara de la hoja se encuentran habitualmente los estomas para intercambiar gases?",
      options: ["En el haz (cara superior)", "En la punta de la espina", "En el envés (cara inferior)", "En la corteza de la raíz"],
      correct: 2,
      exp: "Los estomas están principalmente en el envés (cara inferior) para estar protegidos del sol directo y evitar que la planta pierda demasiada agua."
    },
    {
      q: "El roble y el naranjo son árboles. ¿Qué tipo de tallo tienen?",
      options: ["Tallo leñoso (tronco de madera)", "Tallo herbáceo blando", "Tallo acuático", "No tienen tallo"],
      correct: 0,
      exp: "Tienen un tallo leñoso fuerte, rígido y grueso llamado tronco."
    },
    {
      q: "¿Qué parte de la planta es la encargada de fabricar la savia elaborada?",
      options: ["Las raíces profundas", "La corteza del árbol", "Los pétalos marchitos", "Las hojas"],
      correct: 3,
      exp: "Las hojas son los laboratorios de la fotosíntesis donde se elabora el alimento de la planta."
    },
    {
      q: "Las esporas de los helechos se guardan en unos puntitos marrones en el envés llamados...",
      options: ["Estambres", "Soros", "Cálices", "Sépalos"],
      correct: 1,
      exp: "Los soros son los pequeños saquitos marrones del envés de los frondes donde maduran las esporas."
    },
    {
      q: "¿Cuál de estos árboles produce semillas en piñas y tiene hojas en forma de aguja?",
      options: ["El manzano", "El cerezo", "El pino", "El almendro"],
      correct: 2,
      exp: "El pino es una gimnosperma con hojas en forma de aguja (acículas) y semillas desnudas dentro de piñas."
    },
    {
      q: "¿Qué parte de la flor protege al capullo antes de abrirse?",
      options: ["Los sépalos (que forman el cáliz)", "Los pétalos de la corola", "El estigma del pistilo", "El polen de la antera"],
      correct: 0,
      exp: "Los sépalos son las pequeñas hojas verdes que envuelven y cuidan la flor tierna antes de su apertura."
    },
    {
      q: "¿Qué fruto de los siguientes es CARNOSO?",
      options: ["La avellana", "La nuez", "El melocotón", "La castaña"],
      correct: 2,
      exp: "El melocotón es carnoso porque posee una pulpa tierna muy jugosa cargada de agua y azúcares."
    },
    {
      q: "¿Qué gas absorben las hojas del aire durante el día para hacer la fotosíntesis?",
      options: ["Gas helio", "Oxígeno puro", "Nitrógeno líquido", "Dióxido de carbono (CO2)"],
      correct: 3,
      exp: "Durante la fotosíntesis, las hojas toman dióxido de carbono (CO2) del aire y devuelven oxígeno limpio."
    },
    {
      q: "¿Cómo se llama la pequeña plantita en miniatura que duerme protegida dentro de una semilla?",
      options: ["Pistilo", "Embrión", "Limbo", "Yema"],
      correct: 1,
      exp: "El embrión es el ser vivo en miniatura que empezará a crecer cuando la semilla germine."
    },
    {
      q: "El algodón con el que se tejen camisetas suaves procede de...",
      options: ["Las fibras que envuelven las semillas de la planta del algodón", "La corteza del pino", "Las raíces de la lechuga", "La savia bruta del roble"],
      correct: 0,
      exp: "El algodón es una fibra vegetal pura que rodea a las semillas de la planta de algodón."
    },
    {
      q: "¿A qué reino biológico pertenecen los pinos, helechos, musgos y rosales?",
      options: ["Reino de los Hongos", "Reino Animal", "Reino de las Plantas", "Reino Protoctista"],
      correct: 2,
      exp: "Pertenecen al reino de las Plantas: son pluricelulares, autótrofas y viven fijas al suelo."
    },
    {
      q: "Si una planta tiene tallo leñoso pero sus ramas nacen desde el mismo suelo sin un tronco alto, es...",
      options: ["Un árbol gigante", "Una hierba flexible", "Un hongo", "Un arbusto"],
      correct: 3,
      exp: "Es un arbusto (como el romero o la jara), caracterizado por ramificarse desde la misma base."
    },
    {
      q: "¿Qué líquido nutritivo viaja desde las hojas hacia toda la planta para alimentarla?",
      options: ["Savia bruta", "Savia elaborada", "Agua destilada", "Clorofila"],
      correct: 1,
      exp: "La savia elaborada es el alimento ya transformado que reparte energía por toda la planta."
    },
    {
      q: "Durante la polinización por insectos, ¿qué animales ayudan a transportar el polen de flor en flor?",
      options: ["Abejas y mariposas", "Peces de río", "Topos subterráneos", "Lombrices de tierra"],
      correct: 0,
      exp: "Las abejas, mariposas y abejorros buscan néctar y transportan el polen pegado a su cuerpo hasta otras flores."
    },
    {
      q: "¿En qué momento del día respiran las plantas?",
      options: ["Solo por la mañana", "Solo por la noche", "Día y noche, de forma continua", "Únicamente cuando llueve"],
      correct: 2,
      exp: "Como todo ser vivo, las plantas respiran día y noche tomando oxígeno y expulsando CO2, aunque de día producen mucho más oxígeno con la fotosíntesis."
    },
    {
      q: "¿Cómo se llaman las hojas grandes y muy divididas características de los helechos?",
      options: ["Acículas", "Frondes", "Sépalos", "Pelos absorbentes"],
      correct: 1,
      exp: "Las hojas de los helechos se llaman frondes y en su envés tienen soros con esporas."
    },
    {
      q: "¿En qué estructura de la flor se transforma el OVARIO tras la fecundación?",
      options: ["En el pétalo", "En el tallo", "En la raíz", "En el fruto"],
      correct: 3,
      exp: "Tras la fecundación, el ovario madura y se transforma en el fruto que protege las semillas."
    },
    {
      q: "¿Cuál de estas plantas pertenece al grupo de las ANGIOSPERMAS?",
      options: ["El pino piñonero", "El abeto blanco", "El naranjo", "El ciprés"],
      correct: 2,
      exp: "El naranjo tiene flores completas (azahar) y sus semillas están encerradas en un fruto (la naranja)."
    },
    {
      q: "¿Qué parte de la raíz permite absorber con eficacia el agua y las sales minerales del suelo?",
      options: ["Los pelos absorbentes", "Los pétalos", "Los estomas", "Las anteras"],
      correct: 0,
      exp: "Los pelos absorbentes multiplican la superficie de la raíz para absorber agua y sales minerales."
    },
    {
      q: "¿Cómo ayuda una cubierta vegetal densa a cuidar las laderas de las montañas?",
      options: ["Vuelve las piedras más ligeras", "Sus raíces sujetan la tierra evitando la erosión", "Impide que llueva", "Hace que desaparezcan los insectos"],
      correct: 1,
      exp: "Las raíces actúan como una red que retiene la tierra fértil frente a lluvias torrenciales y viento."
    },
    {
      q: "¿Cuál de estos cuatro alimentos es un FRUTO SECO?",
      options: ["La cereza", "La naranja", "El tomate", "La avellana"],
      correct: 3,
      exp: "La avellana tiene cáscara dura y muy poca agua en su interior; es un fruto seco."
    }
  ],

  // ---------------------------------------------------------------------------
  // MINI-JUEGOS ARCADE BOTÁNICOS (30+ ÍTEMS Y FOTOSÍNTESIS)
  // ---------------------------------------------------------------------------
  arcade: {
    classifierItems: [
      // 1. Por Tipo de Planta (10 ítems: Musgo, Helecho, Gimnosperma, Angiosperma)
      { name: "Pino piñonero", category: "Gimnosperma", hint: "Tiene piñas y hojas en aguja", icon: "🌲" },
      { name: "Musgo común", category: "Musgo", hint: "Diminuto, sobre rocas húmedas", icon: "🌱" },
      { name: "Helecho de ribera", category: "Helecho", hint: "Hojas grandes llamadas frondes", icon: "🌿" },
      { name: "Tomatera de huerto", category: "Angiosperma", hint: "Flor amarilla y fruto jugoso", icon: "🍅" },
      { name: "Abeto blanco", category: "Gimnosperma", hint: "Árbol de montaña con piñas", icon: "🎄" },
      { name: "Manzano", category: "Angiosperma", hint: "Flores blancas y manzanas dulces", icon: "🍏" },
      { name: "Ciprés de jardín", category: "Gimnosperma", hint: "Hojas en forma de escama y piñas", icon: "🌲" },
      { name: "Amapola silvestre", category: "Angiosperma", hint: "Pétalos rojos y cápsula con semillas", icon: "🌺" },
      { name: "Helecho real de arroyo", category: "Helecho", hint: "Soros con esporas en el envés", icon: "🌿" },
      { name: "Musgo de tronco sombrío", category: "Musgo", hint: "Sin flores, absorbe humedad por toda su superficie", icon: "🌱" },

      // 2. Por Fruto (10 ítems: Carnoso vs Seco)
      { name: "Nuez de nogal", fruitType: "Seco", hint: "Cáscara leñosa muy dura", icon: "🥜" },
      { name: "Naranja dulce", fruitType: "Carnoso", hint: "Pulpa jugosa llena de zumo", icon: "🍊" },
      { name: "Almendra", fruitType: "Seco", hint: "Cáscara dura y poca agua", icon: "🌰" },
      { name: "Melocotón", fruitType: "Carnoso", hint: "Tierno y con mucha agua", icon: "🍑" },
      { name: "Avellana", fruitType: "Seco", hint: "Fruto seco tradicional", icon: "🌰" },
      { name: "Uva moscatel", fruitType: "Carnoso", hint: "Baya jugosa y dulce", icon: "🍇" },
      { name: "Castaña", fruitType: "Seco", hint: "Se asa en otoño, cáscara dura", icon: "🌰" },
      { name: "Cereza", fruitType: "Carnoso", hint: "Rojita, jugosa y dulce", icon: "🍒" },
      { name: "Pistacho", fruitType: "Seco", hint: "Cáscara abierta dura y poca agua", icon: "🥜" },
      { name: "Sandía de verano", fruitType: "Carnoso", hint: "Pulpa roja muy rica en agua", icon: "🍉" },

      // 3. Por Tallo (10 ítems: Herbáceo vs Leñoso)
      { name: "Roble centenario", stemType: "Leñoso", hint: "Tronco ancho de madera resistente", icon: "🌳" },
      { name: "Brizna de césped", stemType: "Herbáceo", hint: "Verde, blanda y flexible", icon: "🌾" },
      { name: "Romero aromático", stemType: "Leñoso", hint: "Arbusto leñoso con ramitas duras", icon: "🌿" },
      { name: "Trigo dorado", stemType: "Herbáceo", hint: "Tallo fino de hierba", icon: "🌾" },
      { name: "Encina mediterránea", stemType: "Leñoso", hint: "Árbol con tronco duro y bellotas", icon: "🌳" },
      { name: "Margarita del prado", stemType: "Herbáceo", hint: "Tallo verde fino que se dobla fácil", icon: "🌼" },
      { name: "Jara de monte", stemType: "Leñoso", hint: "Arbusto ramificado desde el suelo", icon: "🌿" },
      { name: "Amapola del campo", stemType: "Herbáceo", hint: "Hierba tierna y flexible", icon: "🌺" },
      { name: "Almendro en flor", stemType: "Leñoso", hint: "Árbol frutal de tronco leñoso", icon: "🌸" },
      { name: "Trébol de cuatro hojas", stemType: "Herbáceo", hint: "Pequeña hierba blanda", icon: "☘️" }
    ],

    // Desafío de Ordenar la Fotosíntesis (5 pasos)
    photosynthesisSteps: [
      { step: 1, text: "Las raíces absorben agua y sales minerales de la tierra formando la savia bruta." },
      { step: 2, text: "La savia bruta asciende por los finos conductos del tallo hasta las hojas." },
      { step: 3, text: "Las hojas capturan la luz solar gracias a la clorofila y absorben CO2 por los estomas." },
      { step: 4, text: "En las hojas ocurre la fotosíntesis: se crea la savia elaborada y se expulsa oxígeno (O2)." },
      { step: 5, text: "La savia elaborada se distribuye por toda la planta para nutrir raíces, tronco, flores y frutos." }
    ]
  },

  // ---------------------------------------------------------------------------
  // DATOS PARA EL EXPLORADOR VISUAL ANATÓMICO (SVG INTERACTIVO)
  // ---------------------------------------------------------------------------
  anatomy: {
    plantParts: [
      {
        id: "flower",
        name: "Flor y Fruto",
        role: "Órgano de Reproducción",
        details: "Contiene los estambres y el pistilo. Tras ser polinizada, se transforma en fruto para proteger a las semillas.",
        curiosity: "¡El girasol no es una sola flor, sino cientos de flores diminutas agrupadas!"
      },
      {
        id: "leaves",
        name: "Hojas Verdes",
        role: "La Cocina (Fotosíntesis y Respiración)",
        details: "Atrapan la luz del sol con su clorofila y toman CO2 del aire para fabricar el alimento de la planta y liberar oxígeno.",
        curiosity: "Tienen dos caras: el haz (mira al sol) y el envés (donde se esconden los estomas para respirar)."
      },
      {
        id: "stem",
        name: "El Tallo",
        role: "Sostén y Transporte de Savias",
        details: "Sostiene erguida la planta y alberga los conductos por donde sube la savia bruta y baja la savia elaborada.",
        curiosity: "Puede ser herbáceo (blando y verde como el trigo) o leñoso (de madera dura como los árboles y arbustos)."
      },
      {
        id: "roots",
        name: "Las Raíces",
        role: "Fijación y Absorción",
        details: "Fijan la planta firmemente al suelo y absorben del terreno agua con sales minerales a través de sus pelos absorbentes.",
        curiosity: "¡Las raíces de un árbol maduro pueden medir cientos de kilómetros sumando todos sus pelillos!"
      }
    ],

    flowerParts: [
      {
        id: "calyx",
        name: "El Cáliz (Sépalos)",
        description: "Hojitas verdes en la base que protegen a la flor tierna antes de que se abra el capullo.",
        color: "Verde esmeralda"
      },
      {
        id: "corolla",
        name: "La Corola (Pétalos)",
        description: "Hojas de vistosos colores y aromas agradables diseñadas para atraer a insectos polinizadores como abejas.",
        color: "Colores vivos (rosa, rojo, amarillo)"
      },
      {
        id: "stamens",
        name: "Los Estambres (Órgano Masculino)",
        description: "Filamentos que terminan en las anteras, unos saquitos donde se produce y madura el polen amarillo.",
        color: "Amarillo dorado"
      },
      {
        id: "pistil",
        name: "El Pistilo (Órgano Femenino)",
        description: "Estructura con forma de botella en el centro. En su base está el ovario con los óvulos, que darán lugar a las semillas.",
        color: "Verde botella en el centro"
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // GUÍA VISUAL RESUMIDA (ESQUEMAS PARA REPASAR ANTES DEL EXAMEN)
  // ---------------------------------------------------------------------------
  summaryGuide: [
    {
      title: "1. Órganos de la Planta",
      points: [
        "**Raíz:** ancla al terreno y absorbe agua + sales minerales con sus pelos absorbentes.",
        "**Tallo:** sostiene la planta y transporta las dos savias. Puede ser **herbáceo** (verde, blando) o **leñoso** (madera).",
        "**Árbol vs. Arbusto:** el árbol tiene tronco alto que se divide arriba; el arbusto se ramifica desde el suelo.",
        "**Hojas:** hacen la fotosíntesis. Tienen **peciolo** (rabillo) y **limbo** (lámina con haz brillante y envés con estomas)."
      ]
    },
    {
      title: "2. La Nutrición y Fotosíntesis",
      points: [
        "**Savia bruta:** agua + sales minerales tomadas de la tierra por las raíces.",
        "**Fotosíntesis:** ocurre en las hojas con luz del sol + clorofila verde + dióxido de carbono (CO<sub>2</sub>) + savia bruta.",
        "**Savia elaborada:** alimento nutritivo con azúcares obtenido tras la fotosíntesis, repartido por toda la planta.",
        "**Gas expulsado:** la fotosíntesis libera **oxígeno (O<sub>2</sub>)** limpio a la atmósfera.",
        "**Respiración:** las plantas respiran día y noche (toman O<sub>2</sub> y desprenden CO<sub>2</sub>), pero de día producen mucho más oxígeno del que consumen."
      ]
    },
    {
      title: "3. Clasificación de las Plantas",
      points: [
        "**Sin semillas (por esporas):**",
        "**Musgos:** diminutos, sin vasos complejos, sobre rocas húmedas y umbrías.",
        "**Helechos:** mayores, hojas grandes llamadas *frondes* con *soros* en el envés.",
        "**Con semillas:**",
        "**Gimnospermas:** semillas desnudas en **piñas/conos**, hojas en acículas o escamas perennes (pinos, abetos, cipreses). Sin frutos carnosos.",
        "**Angiospermas:** flores verdaderas y semillas protegidas dentro de un **fruto** (manzano, tomatera, trigo, encina)."
      ]
    },
    {
      title: "4. Las Partes de la Flor",
      points: [
        "**Cáliz:** hojitas verdes (**sépalos**) que protegen la flor en capullo.",
        "**Corola:** hojas coloridas (**pétalos**) para llamar a los polinizadores.",
        "**Estambres:** órgano **masculino** con antera donde se forma el polen.",
        "**Pistilo:** órgano **femenino** en forma de botella. El estigma atrapa el polen y el ovario guarda los óvulos.",
        "**Fecundación:** el ovario se transforma en el **fruto** y el óvulo en la **semilla** (con embrión y reservas)."
      ]
    },
    {
      title: "5. Tipos de Frutos y Beneficios",
      points: [
        "**Frutos carnosos:** jugosos, con agua y pulpa dulce (manzana, naranja, tomate, melocotón).",
        "**Frutos secos:** duros, leñosos y con poca agua (nuez, almendra, avellana, bellota).",
        "**Importancia:** producen oxígeno, alimento para seres vivos, madera, papel, algodón y medicinas, además de sujetar el suelo evitando la erosión."
      ]
    }
  ]
};

// Exportar en window para uso modular en el navegador
window.SCIENCE_DATA = SCIENCE_DATA;

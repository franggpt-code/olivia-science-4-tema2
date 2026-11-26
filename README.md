# 🌿 Science 4.º de Primaria · Tema 2: «La vida de las plantas»

Aplicación web interactiva, pedagógica y lúdica diseñada especialmente para **Olivia (4.º de Educación Primaria)** para repasar, comprender a fondo los conceptos y sacar un 10 en el examen de Ciencias de la Naturaleza / Conocimiento del Medio sobre el **Tema 2: «La vida de las plantas»** (Colección *CLAVES · World Makers*, Grazalema–Santillana).

> 🌐 **Aplicación publicada en Vercel:** [https://olivia-science-4-tema2.vercel.app](https://olivia-science-4-tema2.vercel.app)

---

## 🌟 Características Principales

1. **🎒 5 Misiones de Aprendizaje Temático (Paso a Paso):**
   - **Misión 1: Anatomía Secreta de las Plantas:** funciones de la raíz (sujeción y absorción), tallos herbáceos vs. leñosos, diferencia entre árbol y arbusto, y anatomía de la hoja (peciolo, limbo, haz y envés).
   - **Misión 2: El Laboratorio de la Fotosíntesis:** diferencia entre savia bruta (agua + sales) y savia elaborada (alimento azucarado), los 4 ingredientes de la fotosíntesis, la clorofila, liberación de oxígeno (O<sub>2</sub>) y la respiración día y noche.
   - **Misión 3: Detective de la Flor y la Reproducción:** las 4 partes de la flor (cáliz/sépalos, corola/pétalos, estambres masculinos con polen y pistilo femenino con ovario y óvulos), polinización, fecundación y formación del fruto y semillas.
   - **Misión 4: Clasificación del Reino Vegetal:** plantas sin semillas (musgos y helechos con esporas) vs. plantas con semillas (gimnospermas con piñas y acículas vs. angiospermas con flores y frutos).
   - **Misión 5: Frutos, Ecosistemas y Utilidades:** frutos carnosos vs. secos, dispersión de semillas, oxígeno, madera, papel, algodón, medicinas y prevención de la erosión del suelo.

2. **🏆 Simulador de Examen (Formato Real Escrito y Competencial):**
   - **Prueba A: La Gran Expedición Botánica en la Sierra:** 10 preguntas competenciales con personajes originales (Sofía, Mateo y Olivia) combinando clasificación escrita, rellenar huecos con banco de palabras, escritura de términos y razonamiento.
   - **Prueba B: Dominio de Conceptos y Saberes Clave:** 10 preguntas de rigor curricular para completar definiciones oficiales, nombrar órganos y detectar afirmaciones falsas.
   - **Corrección flexible:** tolera mayúsculas/minúsculas, palabras con o sin tilde y otorga puntuación parcial equitativa por hueco acertado, con desglose formativo detallado.

3. **⚡ Desafío Express (Entrenamiento Infinito):**
   - Generador aleatorio de tandas de 10 preguntas extraídas de un banco de 22 cuestiones conceptuales con opciones barajadas dinámicamente, contador de racha y puntuación.

4. **🕹️ Arcade Botánico (Contrarreloj 45s + Fotosíntesis):**
   - **3 modos contrarreloj de 45 segundos** (con más de 30 elementos reales y racha multiplicadora):
     - 🌲 *Tipo de Planta* (Musgo, Helecho, Gimnosperma, Angiosperma).
     - 🍎 *Fruto* (Carnoso vs. Seco).
     - 🌿 *Tallo* (Herbáceo vs. Leñoso).
   - **☀️ Ordena la Fotosíntesis:** reto interactivo para ordenar paso a paso del 1 al 5 el ciclo completo de la nutrición vegetal.

5. **🔬 Explorador Anatómico Interactivo (Diagramas SVG):**
   - Ilustraciones vectoriales interactivas donde Olivia puede tocar directamente cada órgano de la **planta completa** (Raíz, Tallo, Hojas, Flor/Fruto) y de la **flor** (Cáliz, Corola, Estambres, Pistilo) para descubrir sus funciones, curiosidades y escucharlas en voz alta.

6. **📖 Esquemas Visuales de Repaso (Imprimibles):**
   - Resumen estructurado en 5 bloques esenciales con formato de lectura rápida y diseño optimizado para imprimir antes del examen.

7. **🎓 Diploma Oficial Imprimible de Olivia:**
   - Diploma de «Honor en Botánica» con campo editable en vivo para el nombre, calificación del último control, fecha y sellos oficiales, listo para imprimir o guardar en PDF (`Ctrl + P`).

8. **🔊 Efectos de Sonido y Voz Lectora (SpeechSynthesis):**
   - Efectos sonoros sintetizados nativos con **Web Audio API** (sin dependencias de archivos de audio externos).
   - Botón **«🗣️ Escuchar pregunta»** en cada reto y modo de lectura automática opcional en español.
   - Celebración con lluvia de confeti en logros y notas sobresalientes.

---

## 🚀 Cómo Ejecutar en Local

No requiere instalaciones complejas ni `node_modules`. Funciona de manera nativa en cualquier navegador (Chrome, Edge, Safari, Firefox):

### Opción 1: Con Python (Recomendado)
```bash
cd c:\99_CODIGOFUENTE\Personal\Olivia_4\Science_Tema2
python -m http.server 3000
```
Abre en tu navegador: [http://localhost:3000](http://localhost:3000)

### Opción 2: Doble clic directo
Haz doble clic sobre el archivo `index.html` en cualquier ordenador, portátil o tablet.

---

## ☁️ Despliegue en Vercel

La aplicación está configurada con `vercel.json` para despliegue automático continuo desde GitHub:

- **Repositorio GitHub:** `https://github.com/franggpt-code/olivia-science-4-tema2`
- **URL de Producción:** [https://olivia-science-4-tema2.vercel.app](https://olivia-science-4-tema2.vercel.app)

Cada `git push origin main` actualiza automáticamente el sitio en Vercel.

---

## 📁 Estructura del Proyecto

```text
├── index.html                           # Interfaz SPA interactiva con SVG anatómicos
├── css/
│   ├── tailwind.min.css                 # Framework CSS base precompilado
│   └── style.css                        # Estilos botánicos, WCAG AAA, polyfill v3 y print
├── js/
│   ├── confetti.min.js                  # Motor local de partículas de celebración
│   ├── audio.js                         # Web Audio API y síntesis de voz (Text-to-Speech)
│   ├── data.js                          # Banco pedagógico (Misiones, Exámenes A/B, Express, Arcade, Esquemas)
│   └── app.js                           # Lógica SPA, corrección escrita flexible, arcade 45s y diploma
├── Science_4_Tema2_Claves_Santillana.md # Resumen curricular y base conceptual
├── vercel.json                          # Configuración de despliegue y cabeceras de seguridad
├── package.json                         # Metadatos del proyecto
└── README.md                            # Documentación completa
```

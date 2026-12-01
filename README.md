# 🌐 Portfolio Web Personal | Israel Lozano

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

> Portfolio personal desarrollado desde cero como carta de presentación profesional, enfocado en mostrar proyectos, habilidades técnicas y trayectoria formativa mediante código limpio, semántico y sin dependencias externas.

---

## 📌 Tabla de Contenidos

- [Sobre el Proyecto](#-sobre-el-proyecto)
- [Tecnologías y Enfoque](#-tecnologías-y-enfoque)
- [Estructura y Secciones](#-estructura-y-secciones)
- [Características Principales](#-características-principales)
- [Estructura de Archivos](#-estructura-de-archivos)
- [Instalación y Despliegue Local](#-instalación-y-despliegue-local)
- [Contacto](#-contacto)

---

## 🎯 Sobre el Proyecto

Este portfolio ha sido diseñado y maquetado con una estética tecnológica oscura (*dark-tech mode*) inspirada en entornos de desarrollo modernos. El objetivo principal es ofrecer una experiencia de usuario rápida, accesible y atractiva que comunique de manera clara mi perfil como **Desarrollador Web Junior** con base sólida tanto en frontend como en backend.

---

## 🛠️ Tecnologías y Enfoque

El proyecto apuesta por los fundamentos de la web moderna (**Vanilla Stack**), demostrando dominio en la arquitectura de estilos y programación funcional sin recurrir a frameworks ni librerías externas:

- **HTML5 Semántico**: Estructuración accesible y optimizada para SEO (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, microformatos con atributos `data-*`).
- **CSS3 Moderno**:
  - Sistema de **Variables CSS (Custom Properties)** para coherencia de colores, tipografías y sombras.
  - Maquetación híbrida con **Flexbox** y **CSS Grid**.
  - Efectos visuales de **Glassmorphism** (`backdrop-filter: blur()`), gradientes radiales e iluminaciones neón.
  - Animaciones y transiciones fluidas basadas en microinteracciones.
  - Diseño **100% Responsivo** adaptado mediante Media Queries (`1024px`, `768px`, `575px`).
- **JavaScript Vanilla**:
  - Manipulación eficiente del DOM mediante eventos (`DOMContentLoaded`, `click`).
  - Lógica de filtrado dinámico en tiempo real para el catálogo tecnológico.
- **Tipografías & Recursos**:
  - *Outfit* (Google Fonts) como tipografía base limpia y legible.
  - *Bangers* para efectos temáticos dinámicos.
  - *Font Awesome* para iconografía auxiliar.

---

## 🧭 Estructura y Secciones

1. **Header & Navegación**:
   - Barra superior fija con efecto *frosted glass* (desenfoque de cristal).
   - Logotipo identitario interactivo y enlaces de salto suave (*smooth scroll*) a las secciones.

2. **Hero (Presentación)**:
   - Tarjeta principal con fotografía de perfil, etiqueta con inclinación estilo *sticker* y síntesis biográfica.
   - Pestañas tipo marcapáginas (*hero tabs*) con accesos directos rápidos hacia proyectos y contacto.
   - Widgets informativos de **Idiomas** (ES / EN) y **Ubicación** (Málaga, España / Remoto & Híbrido) con microanimaciones *peek-a-boo* al interactuar.

3. **Sobre Mí (Trayectoria & Perfil)**:
   - **Línea de tiempo cronológica (*Timeline*)**: Hitos formativos (DAW, Telecomunicaciones) y experiencia laboral profesional, con indicadores visuales y etiquetas tecnológicas.
   - **Certificaciones**: Tarjetas destacadas de acreditaciones oficiales (*C1 Trinity College London*, *Responsive Web Design de freeCodeCamp*).
   - **Hobbies & Intereses**: Mosaico interactivo de intereses personales con iconos dinámicos que se deslizan en hover.

4. **Habilidades & Stack Tecnológico**:
   - Clasificación por categorías: **IDEs** (VS Code, Antigravity IDE), **Lenguajes & Frameworks**, y **Agentes de Inteligencia Artificial** (Gemini, Claude Code, OpenAI, OpenCode).
   - **Sistema de Filtro Interactivo**: Botones que permiten filtrar tecnologías en tiempo real (*Mi Stack*, *Aprendiendo*, *Me interesan*, *Todos*).

5. **Proyectos**:
   - Showcase de proyectos destacados, incluyendo **ComicLook** (TFG grupal) con transición tipográfica cruzada estilo cómic y fondo *dot-matrix*.
   - Tarjetas de próximos proyectos con estados visuales bloqueados.

6. **Contacto & Footer**:
   - Vías directas de comunicación mediante tarjetas interactivas (E-mail con enlace `mailto:`, perfil de LinkedIn y cuenta de GitHub).
   - Pie de página con créditos y botón flotante de retorno rápido al inicio (*Back to Top*).

---

## ✨ Características Principales

- ⚡ **Carga ultrarrápida**: Cero dependencias pesadas ni tiempo de compilación.
- 📱 **Mobile First & Responsive**: Experiencia cuidada desde pantallas ultra anchas hasta smartphones pequeños.
- 🎨 **Paleta Dark Slate & Electric Blue**: Contraste óptimo y estética inspirada en herramientas dev.
- ♿ **Accesibilidad & Semántica**: Navegación por teclado, contraste verificado y etiquetas descriptivas.

---

## 📂 Estructura de Archivos

```plaintext
portfolio/
├── index.html          # Estructura semántica principal
├── styles.css          # Hojas de estilo y reglas responsivas
├── main.js             # Lógica JavaScript (filtros interactivos)
├── README.md           # Documentación del proyecto
└── img/                # Recursos multimedia organizados por sección
    ├── about-me/       # Imágenes e iconos de trayectoria y hobbies
    ├── contact/        # Logotipos de plataformas de contacto
    ├── hero/           # Fotografía, stickers e iconos de cabecera
    ├── projects/       # Miniaturas e iconos de proyectos
    └── stack/          # Logos oficiales de tecnologías, IDEs e IA
```

---

## 🚀 Instalación y Despliegue Local

Al tratarse de un desarrollo estático nativo, no requiere `npm`, `node_modules` ni gestores de paquetes.

### 1. Clonar el repositorio
```bash
git clone https://github.com/isralfp14/portfolio.git
cd portfolio
```

### 2. Ejecutar localmente
Puedes abrir el archivo directamente en cualquier navegador moderno:
- **Opción A**: Haz doble clic en `index.html`.
- **Opción B (Recomendada con Live Server en VS Code / Antigravity IDE)**:
  Haz clic derecho sobre `index.html` y selecciona **"Open with Live Server"**.

---

## 📬 Contacto

Israel Lozano Fernández-Pacheco &middot; **Desarrollador Web Junior** (Málaga, España)

- 💼 **LinkedIn**: [Israel Lozano](https://www.linkedin.com/in/israel-lozano-fern%C3%A1ndez-pacheco-1201771b8/)
- 🐙 **GitHub**: [@isralfp14](https://github.com/isralfp14)
- ✉️ **Correo electrónico**: [isralozano14@gmail.com](mailto:isralozano14@gmail.com)

---

⭐ *Si te ha resultado interesante este proyecto, ¡no dudes en dejarle una estrella en GitHub!*

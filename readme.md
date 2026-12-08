# 🌤️ App del Clima - Argentina

Aplicación web desarrollada con **TypeScript (Vanilla TS)** que permite consultar el clima actual de distintas provincias y localidades de Argentina en tiempo real.

El proyecto fue desarrollado desde cero como parte de mi **portafolio personal**, con el objetivo de poner en práctica conocimientos de desarrollo frontend moderno, consumo de APIs externas, tipado estático y manipulación del DOM.

## 🚀 Tecnologías utilizadas

- **TypeScript:** tipado estático, interfaces y modularización del código.
- **Vite:** entorno de desarrollo rápido y herramienta de construcción.
- **HTML5:** estructura semántica de la aplicación.
- **CSS3:** diseño responsivo, variables CSS, Flexbox y animaciones.
- **OpenWeather API:** obtención de información meteorológica mediante peticiones `fetch`.
- **Git & GitHub:** control de versiones y alojamiento del repositorio.



## ✨ Características principales

- **Búsqueda geográfica:** selección de provincias argentinas y búsqueda de localidades.
- **Consulta meteorológica:** obtención de información climática actualizada en tiempo real.
- **Validación de formularios:** control de campos vacíos y manejo de errores.
- **Prevención de duplicados:** control de elementos repetidos en la interfaz.
- **Conversión de temperaturas:** transformación automática de Kelvin a grados Celsius (°C).
- **Optimización del DOM:** utilización de `DocumentFragment` para mejorar el rendimiento durante la renderización de elementos dinámicos.
- **Variables de entorno:** protección de la API Key mediante `import.meta.env` de Vite.



## ⚙️ Instalación y ejecución

Si deseas clonar y ejecutar el proyecto en tu entorno local, sigue estos pasos:

### 1. Clonar el repositorio
```bash
git clone https://github.com/SashaZubiria20/app-Clima.git
```

Ingresar al directorio del proyecto:
```bash
cd app-Clima
```

### 2. Instalar dependencias
Asegúrate de tener instalado [Node.js](https://nodejs.org/).
Luego, ejecuta:
```bash
npm install
```

### 3. Configurar las variables de entorno
El archivo `.env` no está incluido en el repositorio por motivos de seguridad. Para utilizar la aplicación, debes configurar tu propia API Key.

1. Regístrate en [OpenWeather](https://openweathermap.org/) y genera una API Key.
2. Crea un archivo llamado `.env` en la raíz del proyecto.
3. Agrega la siguiente variable:

```env
VITE_API_KEY=tu_api_key_aqui
```
Reemplaza `tu_api_key_aqui` por tu clave personal.


### 4. Ejecutar el proyecto
Inicia el servidor de desarrollo con:
```bash
npm run dev
```

Abre en tu navegador la dirección local que Vite mostrará en la terminal.


## 🧑‍💻 Autor

**Sasha Zubiria**

- GitHub: [@SashaZubiria20](https://github.com/SashaZubiria20)

---

Desarrollado como parte de mi aprendizaje y crecimiento profesional en el desarrollo frontend.
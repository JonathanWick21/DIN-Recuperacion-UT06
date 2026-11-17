# Archivo del Cosmere — Web

Wiki interactiva del **Cosmere** de Brandon Sanderson: un catálogo de personajes, mundos y habilidades que consume una API REST propia y que también se puede empaquetar como **aplicación de escritorio** con Electron.

🔗 **Demo:** https://din-recuperacion-ut-06.vercel.app
🔗 **API:** [API-Cosmere](https://github.com/JonathanWick21/API-Cosmere)

## Funcionalidades

- **Catálogo** de personajes con tarjetas reutilizables y página de **detalle** por personaje (`/detalle/:id`).
- **Búsqueda por voz**: filtra el catálogo diciendo el nombre del personaje, usando la Web Speech API del navegador (`es-ES`).
- **Panel de administración** con formulario para dar de alta nuevos personajes, con validación por campo y mensajes de error accesibles (`aria-invalid`, `aria-describedby`, `aria-live`).
- **Página 404** propia para rutas que no existen.
- **Versión de escritorio** con Electron, que genera un ejecutable portable para Windows.

## Stack

| Capa | Tecnología |
|---|---|
| UI | React 19 + React Router 7 |
| Estilos | Tailwind CSS 4 |
| Build | Vite |
| Escritorio | Electron + electron-builder |
| Datos | [API-Cosmere](https://github.com/JonathanWick21/API-Cosmere) (Express + MongoDB) |

## Estructura

```
src/
├── components/   # Header, Footer, CharacterCard
├── hooks/        # useApi (datos + alta), useVoiceRecognition (voz)
├── pages/        # Home, Catalogue, Detail, AdminPage, NotFoundPage
├── services/     # api.js: llamadas a la API REST
└── data/         # datos de ejemplo
main.cjs          # proceso principal de Electron
```

La lógica está separada en **hooks propios**: `useApi` gestiona la carga, los errores y el alta de personajes, y `useVoiceRecognition` encapsula el reconocimiento de voz para que cualquier página pueda usarlo.

## Puesta en marcha

Requisitos: Node.js 20+ y la [API](https://github.com/JonathanWick21/API-Cosmere) en marcha (en local o desplegada).

```bash
npm install
```

Crea un archivo `.env` en la raíz con la URL de la API:

```
VITE_API_URL=http://localhost:3000/api
```

```bash
npm run dev        # servidor de desarrollo
npm run build      # build de producción
```

### Aplicación de escritorio

```bash
npm run electron   # abre la app en una ventana de Electron
npm run dist       # genera el ejecutable portable en dist_electron/
```

## Autor

Jonathan Villalba Moran — [GitHub](https://github.com/JonathanWick21)

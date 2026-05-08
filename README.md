# Ejercicio 2 - Programación II (M1)

Catálogo de películas en TypeScript que muestra información como: título, género, país, año; junto con portadas. Combina una interfaz de consola y una web.

## Estructura

```
├── src/index.ts        # Código principal: enums, interfaz Pelicula, listado
├── index.html           # Página web con las películas en formato card
├── static/              # Imágenes de portada (JPG)
├── dist/                # Compilación JS (generado por tsc)
├── package.json         # Scripts: build (tsc) y start (node dist/index.js)
└── tsconfig.json        # Configuración de TypeScript
```

## Compatibilidad de terminal

Las portadas se muestran con la librería `terminal-image`. El nivel de calidad depende del terminal:

| Terminal | Calidad |
|---|---|
| Kitty, Konsole, WezTerm | Imagen nativa a resolución completa (Kitty Graphics Protocol) |
| iTerm2 | Imagen nativa a resolución completa (Inline Images Protocol) |
| Cualquier terminal con color (GNOME Terminal, Windows Terminal, Alacritty, xterm, etc.) | Renderizado ANSI con caracteres de bloque y color de 24 bits |

## Uso

```bash
npx ts-node src/index.ts   # Ejecutar directamente
npm run build              # Compilar a JS
npm start                  # Ejecutar JS compilado
```

```bash
xdg-open index.html        # Abrir versión web en el navegador
```

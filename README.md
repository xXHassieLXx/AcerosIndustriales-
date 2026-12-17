# Aceros Industriales de León
Demo de Aceros Industriales de León

Sitio web estático de presentación, catálogo y contacto de Aceros Industriales de León. Está hecho con HTML, CSS y JavaScript; no necesita instalación de dependencias ni proceso de compilación.

## Estructura

```text
.
├── index.html                 # Página principal
├── assets/
│   ├── css/styles.css         # Estilos del sitio
│   ├── fonts/anton.ttf        # Tipografía incluida
│   ├── images/                # Fotografías, logo y mapas
│   ├── js/main.js             # Interacciones y mapa
│   └── vendor/leaflet/        # Leaflet 1.9.4
└── README.md
```

## Ver el sitio en local

Abre `index.html` en un navegador. Para probar funciones como la ubicación del visitante, sirve la carpeta con un servidor local:

```bash
python -m http.server 8000
```

Después visita `http://localhost:8000/`.

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta a la raíz de un repositorio de GitHub. Conserva el nombre `index.html` y la carpeta `assets/`. Si es un repositorio nuevo, puedes hacerlo desde la terminal:

   ```bash
   git init
   git add .
   git commit -m "Preparar sitio web"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

   Sustituye la URL por la de tu repositorio. Si ya existe uno con historial, copia estos archivos a ese repositorio y usa su flujo habitual de Git.
2. En **Settings → Pages**, selecciona **Deploy from a branch** y elige la rama que contiene los archivos, con la carpeta **/(root)**.
3. Guarda la configuración y abre la dirección que GitHub Pages indique cuando termine la publicación.

Como todas las rutas de los recursos son relativas, el sitio puede publicarse tanto en un repositorio de proyecto como en la raíz de un dominio.

## Contacto y mapa

- El formulario valida los campos y abre la aplicación de correo del visitante con un mensaje dirigido a `acerosil@hotmail.com`. No envía datos a un servidor ni guarda solicitudes.
- El mapa local funciona con Leaflet y las imágenes incluidas. La opción de distancia solicita permiso de ubicación al visitante y requiere un contexto seguro, como HTTPS o `localhost`.
- Mapbox es opcional. Para activarlo, coloca un token público en el atributo `content` de `<meta name="mapbox-public-token">` en `index.html`. Si el campo queda vacío, se usa el mapa local.

## Recursos de terceros

Leaflet 1.9.4 conserva su aviso de licencia BSD en `assets/vendor/leaflet/leaflet.js`. La tipografía Anton incluye su licencia SIL Open Font License 1.1 en `assets/css/styles.css`. Los demás textos e imágenes del sitio no tienen una licencia pública declarada en este repositorio.

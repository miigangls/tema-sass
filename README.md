# Tema SASS — Tema base con SASS y gulp

Tema base para sitios web escrito con **SASS**: variables, mixins (border-radius, transiciones, sombras, media queries, botones) y componentes (botones y tarjetas), compilado a CSS con **gulp**.

## Stack

- **SASS** (node-sass vía gulp-sass 2.x)
- **gulp 3.8** como automatizador de tareas
- HTML5 + CSS3
- **Docker** (opcional, para ver la demo hoy)

## Estructura

```
├── scss/
│   ├── _variables.scss   # Paleta, tipografía, espaciados, breakpoints
│   ├── _mixins.scss      # border-radius, transicion, sombra, boton
│   ├── _botones.scss     # .btn-primario, .btn-secundario, .btn-linea
│   ├── _tarjetas.scss    # .tarjeta con sombra y precio
│   └── style.scss        # Hoja principal (imports + layout)
├── css/
│   └── style.css         # Compilado con gulp-sass
├── gulpfile.js           # Tareas: sass, watch, default
├── package.json
└── index.html            # Página demo del tema
```

## Compilar

```bash
npm install
gulp sass    # compila una vez
gulp         # compila y vigila cambios
```

## Ver la demo con Docker

```bash
docker compose up -d
```

| Servicio | URL                    |
|----------|------------------------|
| Demo     | http://localhost:8106/ |

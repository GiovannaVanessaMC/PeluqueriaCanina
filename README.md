# 🐾 Vanessa's Mimitos — Static Site

**Desarrollado por:** Giovanna Vanessa Milla Cano  
**Stack:** HTML5 · CSS3 · Bootstrap 5 · JavaScript Vanilla · Bootstrap Icons

---

## Estructura del proyecto

```
vanessas-mimitos-static/
├── index.html          ← Página de inicio
├── css/
│   └── style.css       ← Todos los estilos personalizados
├── js/
│   └── app.js          ← Lógica de datos y componentes
└── pages/
    ├── servicios.html  ← Catálogo de servicios
    ├── mascotas.html   ← Gestión de mascotas (CRUD)
    └── citas.html      ← Reserva y gestión de citas
```

---

## Cómo abrir en local

Simplemente abre `index.html` en tu navegador.  
No necesita servidor, compilación ni dependencias instaladas.

**O en IntelliJ IDEA:**
1. Abre la carpeta del proyecto: `File` → `Open`
2. Haz clic derecho en `index.html` → `Open in` → `Browser`

---

## Cómo subir a GitHub Pages

1. Crea un repositorio en GitHub (ej: `vanessas-mimitos`)
2. Sube todos los archivos:
```bash
git init
git add .
git commit -m "✨ Vanessa's Mimitos - Peluquería Canina"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/vanessas-mimitos.git
git push -u origin main
```
3. En GitHub → Settings → Pages → Source: **main branch / root**
4. Tu sitio estará en: `https://TU_USUARIO.github.io/vanessas-mimitos/`

---

## Funcionalidades

- **Inicio** — Hero animado, servicios destacados, galería de fotos, CTA
- **Servicios** — Catálogo completo de 6 servicios con precios y duración
- **Mascotas** — CRUD completo con modal: añadir, editar y eliminar mascotas
- **Citas** — Formulario de reserva + tabla con cambio de estado en tiempo real
- Datos persistidos en `localStorage` — sobreviven al recargar la página
- Diseño 100% responsive (móvil, tablet, escritorio)
- Navbar sticky con efecto glassmorphism y menú hamburguesa
- Barra de progreso de scroll

---

*Desarrollado con 💙 por Giovanna Vanessa Milla Cano*

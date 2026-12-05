# Delizia Bolivia — Sistema de Planificación y Gestión

Prototipo web para **Delizia**, empresa boliviana de helados, lácteos y bebidas (planta en El Alto). Su módulo principal recomienda cuánto producir cada mes con un **árbol de decisión y el criterio del Valor Monetario Esperado (VME)**.

## 🚀 Cómo usar

Abre `login.html` en tu navegador. No requiere instalar nada ni levantar un servidor.

- **Con internet:** los datos se guardan en **Firebase Firestore** y se comparten entre computadoras.
- **Sin internet:** el sistema sigue funcionando con los datos guardados en el navegador (`localStorage`).

Opcional, con servidor local: `python -m http.server 8765` y abrir `http://localhost:8765/login.html`.

## 🔐 Cuentas de demostración

| Rol | Usuario | Contraseña |
|-----|---------|-----------|
| Administrador | alexander@delizia.bo | admin123 |
| Empleado (jefa de producción) | paty@delizia.bo | paty123 |
| Empleado (ventas) | alan@delizia.bo | emp123 |
| Cliente (agencia) | Crea tu cuenta desde el login | — |

## 📋 Funcionalidades

- **Planificación (VME)** — admin y empleado: datos del mes, validaciones (datos faltantes, probabilidades que no suman 100 %, capacidad de cámara fría), matriz de ganancias, árbol de decisión, VEIP, orden de producción y cierre del mes con ventas reales y merma.
- **Seguridad:** contraseñas cifradas con SHA-256 (las antiguas en texto plano se cifran solas al ingresar), bloqueo de 60 s tras 3 intentos fallidos, menús por rol.
- **Admin**: Dashboard, empleados, clientes, proveedores, productos, categorías, pedidos, bitácora y reportes.
- **Empleado**: Planificación, pedidos (actualizar estado), catálogo, clientes y cambio de contraseña.
- **Cliente**: Catálogo, realizar pedidos, historial y perfil.

## 🛠 Tecnologías

- HTML5 + CSS3 (Vanilla), colores y tipografía de la marca (delizia.bo)
- JavaScript (ES6+)
- Firebase Firestore (SDK compat 10.7.1) con respaldo en `localStorage`; sesión en `sessionStorage`

## 📁 Archivos

| Archivo | Descripción |
|---------|-------------|
| `login.html` | Inicio de sesión, bloqueo por intentos y registro de clientes |
| `index.html` | App principal (paneles por rol) |
| `style.css` | Estilos globales |
| `app.js` | Lógica de negocio (CRUD, bitácora, reportes, datos de ejemplo) |
| `planificacion.js` | Modelo de decisión: estimación de demanda, lotes, VME y órdenes de producción |
| `seguridad.js` | Cifrado SHA-256 de contraseñas |
| `firebase-db.js` | Adaptador de Firestore con respaldo local |
| `subir-github.ps1` | Script para subir los archivos a GitHub con un token personal |
| `logo.jpg` | Logo anterior (ya no se usa en las pantallas) |
| `bg-login.jpg` | Fondo de pantalla de login |

> Los precios, costos y vida útil del catálogo y los datos de ejemplo de la planificación son **referenciales**.

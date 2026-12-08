# Delizia Bolivia — Sistema de Gestión

Sistema de gestión empresarial para **Delizia Bolivia**, empresa láctea boliviana.

## 🚀 Cómo usar

Abre `login.html` en tu navegador. No requiere servidor.

## 🔐 Cuentas de demostración

| Rol | Usuario | Contraseña |
|-----|---------|-----------|
| Administrador | alexander@delizia.bo | admin123 |
| Empleado | alan@delizia.bo | emp123 |
| Empleado | paty@delizia.bo | paty123 |
| Cliente | Crea tu cuenta desde el login | — |

> El correo no distingue mayúsculas. Si una cuenta demo no existe en Firestore, el login la crea sola.
> Si cambiaste la contraseña de una cuenta demo desde la app, vale la nueva.

## 📋 Funcionalidades

- **Admin**: Dashboard con KPIs, gestión de empleados, clientes, proveedores, productos, categorías, pedidos, bitácora y reportes.
- **Empleado**: Panel de pedidos (actualizar estado), catálogo y lista de clientes.
- **Cliente**: Catálogo, realizar pedidos, historial y perfil.

## 🛠 Tecnologías

- HTML5 + CSS3 (Vanilla)
- JavaScript (ES6+)
- `localStorage` + Firebase Firestore (sincronización)

## 📁 Archivos

| Archivo | Descripción |
|---------|-------------|
| `login.html` | Pantalla de inicio de sesión / registro |
| `index.html` | App principal (dashboard por roles) |
| `style.css` | Estilos globales |
| `app.js` | Lógica de negocio completa |
| `logo.jpg` | Logo Delizia |
| `bg-login.jpg` | Fondo de pantalla de login |

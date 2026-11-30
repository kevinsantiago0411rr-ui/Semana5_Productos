# Gestión de Productos — Angular + .NET 8 (Semana 5)

Aplicación full-stack CRUD con autenticación segura basada en cookies (`HttpOnly`, `SameSite=Lax`) y protección XSRF/CSRF.

## Estructura del Repositorio

```text
Semana5_Productos/
├── backend/                                    # API REST en .NET 8 (Controllers, Services, Models)
├── frontend/                                   # Aplicación SPA en Angular (Guards, Interceptors, Views)
├── pruebas.http                                # Pruebas HTTP directas para endpoints
├── Semana5_Productos.postman_collection.json   # Colección de Postman (Login, Listar y Crear Producto)
├── .gitignore                                  # Exclusión de bin/, obj/, node_modules/
└── README.md                                   # Documentación del proyecto
```

## Puertos y Configuración

- **Backend (.NET 8):** `http://localhost:5247` (configurado en `backend/Properties/launchSettings.json` y `backend/Program.cs`).
- **Frontend (Angular):** `http://localhost:4200` (configurado en `frontend/angular.json` y servicios/interceptors de `frontend/src/app`).
- **Seguridad y Cookies:** autenticación con cookie `Semana5.AuthCookie` (`HttpOnly`, `SameSite=Lax`), envío de credenciales (`withCredentials: true`) y tokens antiforgery (`Semana5.Antiforgery` / `XSRF-TOKEN`).
- **Variables de entorno:** en desarrollo local no se requieren variables obligatorias externas; si se definen, se gestionan mediante `appsettings.Development.json` o variables de entorno de `.NET` (`ASPNETCORE_ENVIRONMENT=Development`) y el entorno de Angular.

## Cómo Ejecutar el Proyecto

### Backend (.NET 8)

1. Abre una terminal y entra a la carpeta del backend:
   ```bash
   cd backend
   ```
2. Ejecuta la API:
   ```bash
   dotnet run
   ```
   Quedará disponible en `http://localhost:5247`.

### Frontend (Angular)

1. Abre otra terminal y entra a la carpeta del frontend:
   ```bash
   cd frontend
   ```
2. Instala dependencias (si es la primera vez) e inicia el servidor de desarrollo:
   ```bash
   npm install
   ng serve
   ```
   Quedará disponible en `http://localhost:4200`.

## Pruebas de API (`.http` y Postman)

- **`pruebas.http`:** contiene peticiones HTTP listas para probar los endpoints directamente desde VS Code.
- **`Semana5_Productos.postman_collection.json`:** colección importable en Postman con los flujos principales de **Login**, **Listar** y **Crear Producto**.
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
cd backend
dotnet restore
dotnet run


















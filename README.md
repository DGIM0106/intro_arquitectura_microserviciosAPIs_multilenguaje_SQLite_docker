# Guía para levantar el proyecto con Docker en otra máquina

Pasos necesarios para clonar y ejecutar la arquitectura de microservicios con Docker Compose en cualquier equipo.

## 1. Requisitos previos

- **Git** instalado.
- **Docker** y **Docker Compose** instalados (en Windows o macOS, instalar y abrir **Docker Desktop**).
- Tener disponibles los puertos locales `8000`, `8001`, `8002` y `8003`.

Comprobar que Docker está instalado y activo:

```bash
docker --version
docker compose version
```

## 2. Clonar el repositorio

```bash
git clone https://github.com/DGIM0106/intro_arquitectura_microserviciosAPIs_multilenguaje_SQLite_docker.git
cd intro_arquitectura_microserviciosAPIs_multilenguaje_SQLite_docker
```

## 3. (Opcional) Verificar variables de entorno

Si el archivo `.env` no existe en la raíz del proyecto, créalo con los puertos por defecto:

```env
USERS_PORT=8000
AUTH_PORT=8001
ORDERS_PORT=8002
PRODUCTS_PORT=8003
```

*(Si no existe, `docker-compose.yml` igual usará esos mismos puertos por defecto).*

## 4. Construir imágenes y levantar los contenedores

Desde la raíz del repositorio ejecutar:

```bash
docker compose up -d --build
```

> La primera vez descargará las imágenes base y dependencias de Python, Java, Go y Node.js, por lo que puede tardar unos minutos.

## 5. Verificar que los 4 servicios estén corriendo

Ver estado de los contenedores:

```bash
docker compose ps
```

Ver logs en tiempo real:

```bash
docker compose logs -f
```

Servicios disponibles una vez iniciados:

- **Users API (Python):** `http://localhost:8000`
- **Auth API (Java):** `http://localhost:8001`
- **Orders API (Go):** `http://localhost:8002`
- **Products API (JavaScript):** `http://localhost:8003`

## 6. Detener y volver a levantar (conservando las bases de datos)

Para detener y eliminar los contenedores **sin perder los datos** de SQLite (los volúmenes persistentes se conservan):

```bash
docker compose down
```

Para volver a levantarlos después:

```bash
docker compose up -d
```

Si en algún momento se desea reiniciar todo desde cero borrando también los volúmenes y bases de datos SQLite:

```bash
docker compose down -v
```

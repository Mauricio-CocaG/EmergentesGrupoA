# README_laboratorio.md

## Módulo: Laboratorio - SEDES Mosquito Laboratorio

Este módulo forma parte del sistema web de gestión epidemiológica SEDES Mosquito Laboratorio. Permite registrar, editar, consultar y reportar información relacionada con los laboratorios.

---

## Requisitos

- Node.js v18 o superior  
- NPM  
- MongoDB Atlas o MongoDB local  
- Navegador actualizado (Chrome, Firefox, Edge)  
- Visual Studio Code  

---

## Pasos de Instalación

1. Clona el repositorio principal:
   ```bash
   git clone https://github.com/tu_usuario/SedesMosquitoLaboratorio.git
   ```

2. Entra a la carpeta del frontend:
   ```bash
   cd SedesMosquitoLaboratorio/SedesMosquitoLaboratorio_react
   npm install
   ```

3. En una nueva terminal, entra a la carpeta del backend:
   ```bash
   cd ../SedesMosquitoLaboratorio_rest
   npm install
   ```

---

## 🔧 Configuración Necesaria

1. Edita según tus credenciales el archivo `.env` en la carpeta `SedesMosquitoLaboratorio_rest` con las variables necesarias:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/<dbname>
   ```
   Reemplaza los valores por tus credenciales reales.

2. Asegúrate de que MongoDB Atlas esté accesible o tengas un servidor local ejecutándose.

---

## 🚀 Ejecución

### Backend
```bash
cd SedesMosquitoLaboratorio_rest
npm run dev
```

### Frontend
```bash
cd SedesMosquitoLaboratorio_react
npm run dev
```

Luego, accede a la aplicación en:  
`http://localhost:7011`

---

##  Cómo Verificar que Funciona

1. Inicia sesión con tu usuario asignado. El por defecto es:  
   **Usuario:** `admin`  
   **Contraseña:** `admin1234`  

2. Ve al módulo **"Laboratorio"** desde el menú lateral.  
3. Realiza una de las siguientes acciones:
   - Agrega un nuevo laboratorio.
   - Edita uno existente.
   - Elimina o consulta registros.
4. Genera un reporte seleccionando rango de fechas.  
5. Verifica que puedes exportar en PDF, Excel o imprimir.

Si todo esto funciona correctamente, el módulo está operativo 



© Proyecto SEDES Mosquito Laboratorio – Universidad Privada del Valle, 2025

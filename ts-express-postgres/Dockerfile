# Usar Node.js 18 como base
FROM node:18-alpine

# Establecer directorio de trabajo
WORKDIR /app

# Copiar solo los archivos necesarios primero
COPY package*.json ./
COPY tsconfig.json ./
COPY src ./src

# Instalar dependencias
RUN npm install

# Compilar TypeScript
RUN npm run build

# Verificar la compilación
RUN test -f dist/index.js

# Exponer puerto 3000
EXPOSE 3000

# Añadir el script para verificar y ejecutar
CMD ["node", "/app/dist/index.js"]
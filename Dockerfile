#Un Dockerfile est un fichier qui contient une suite d'instructions que Docker va exécuter pour construire une image.

# Image de base
FROM node:26-alpine

# Répertoire de travail
WORKDIR /app

# Copier les fichiers de configuration
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le code source
COPY . .

# Exposer le port 3000
EXPOSE 3000

# Lancer le serveur
CMD ["npm", "start"]
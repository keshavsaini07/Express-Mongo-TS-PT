# ---- Base image ----
FROM node:18-alpine

# ---- App directory ----
WORKDIR /app

# ---- Install dependencies ----
COPY package*.json ./
RUN npm install --production

# ---- Copy source ----
COPY . .

# ---- Build TypeScript ----
RUN npm run build

# ---- Expose port ----
EXPOSE 3000

# ---- Start app ----
CMD ["npm", "run", "start"]

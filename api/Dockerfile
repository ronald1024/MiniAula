FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY .sequelizerc ./
COPY src ./src

ENV NODE_ENV=production
EXPOSE 3000

USER node

CMD ["npm", "run", "start:docker"]

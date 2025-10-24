FROM node:20 AS build
WORKDIR /react-event-hub
COPY package.json ./
RUN npm install
COPY . .
RUN npm run build


FROM node:20 AS dev
WORKDIR /react-event-hub
COPY package.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
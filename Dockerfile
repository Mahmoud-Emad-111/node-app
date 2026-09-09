FROM node:24 AS build
WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "start"]

FROM build AS development
RUN npm install
CMD ["npm", "run", "start-dev"]

FROM build AS production
RUN npm ci
CMD ["npm", "start"]



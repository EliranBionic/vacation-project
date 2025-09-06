FROM node:20-alpine3.19
WORKDIR /app
COPY package.json /app
RUN npm i 
COPY . /app

# -----------------------------

# when containers starts - which command runs app
ENTRYPOINT npm start    
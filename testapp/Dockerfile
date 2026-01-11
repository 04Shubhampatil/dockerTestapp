FROM node

ENV MONGO_DB_USERNAME=admin
ENV MONGO_DB_PASSWORD=qwerty

WORKDIR /app

RUN mkdir -p  testapp

COPY . /testapp

CMD ["node", "/testapp/server.js"]



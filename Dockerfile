FROM node:14

RUN mkdir /inco_frontend

WORKDIR /inco_frontend

COPY ./package.json /inco_frontend

RUN npm install

COPY . /inco_frontend

RUN npm run build

CMD ["npm","start"]

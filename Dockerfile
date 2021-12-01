FROM node:14

RUN mkdir /antapacay_frontend

WORKDIR /antapacay_frontend

COPY ./package.json /antapacay_frontend

RUN npm install

COPY . /antapacay_frontend

RUN npm run build

CMD ["npm","start"]

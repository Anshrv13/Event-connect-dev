FROM node:16-alpine AS client

WORKDIR /app

COPY ./client/package.json ./client/package-lock.json .

RUN npm install 

COPY ./client/ .

RUN npm run build

FROM nginx:alpine

COPY --from=client /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx","-g","daemon off;"]
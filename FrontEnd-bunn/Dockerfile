FROM node:20 AS build


WORKDIR /FrontEnd-bunn


COPY package*.json ./


RUN npm install


COPY . .


RUN npm run build --prod


FROM nginx:alpine


COPY --from=build /FrontEnd-bunn/dist/front-end-bunn/browser /usr/share/nginx/html


COPY nginx.conf /etc/nginx/conf.d/default.conf


EXPOSE 4200


CMD ["nginx", "-g", "daemon off;"]

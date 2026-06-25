FROM node:20
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install
RUN mkdir -p public/upload && chown -R node:node public/upload
VOLUME ["/usr/src/app/public/upload"]
COPY . .
EXPOSE 5008
CMD ["npm", "start"]
# docker build -t product-service:latest .
# docker run -d --name product-service -p 5002:5002 product-service:latest
# docker stop product-service
# docker rm -f -v product-service

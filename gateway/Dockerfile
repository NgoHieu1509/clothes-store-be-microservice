FROM node:20
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
# docker build -t gateway:latest .
# docker run -d --name gateway -p 5000:5000 gateway:latest
# docker stop gateway
# docker rm -f -v gateway

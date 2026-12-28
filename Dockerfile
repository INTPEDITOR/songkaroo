FROM node:24-slim
WORKDIR /app
COPY package.json server.mjs ./
COPY worker/index.js ./worker/index.js
RUN mkdir -p /data && chown node:node /data
USER node
ENV DB_PATH=/data/rooms.sqlite PORT=8790
EXPOSE 8790
CMD ["node","server.mjs"]

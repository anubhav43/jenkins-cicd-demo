FROM node:24-alpine
WORKDIR /app
COPY app.js test.js ./
EXPOSE 3000
CMD ["node", "app.js"]

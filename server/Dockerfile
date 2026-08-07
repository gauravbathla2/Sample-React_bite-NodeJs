FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY . .

ENV PORT=3000
EXPOSE 3000

# Allow an arbitrary non-root UID (e.g. OpenShift) to read/write app files via group 0
RUN chgrp -R 0 /app && chmod -R g=u /app

USER 1000700000

CMD ["node", "index.js"]

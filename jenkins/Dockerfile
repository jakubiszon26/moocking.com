FROM node:22-slim AS node
FROM jenkins/jenkins:lts-jdk21

USER root

# Kopiujemy gotowe binarki Node.js + npm z oficjalnego obrazu (szybko i bez apt-get)
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -sf /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
    && ln -sf /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx \
    && node -v && npm -v

USER jenkins

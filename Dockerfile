FROM nginx:alpine

ENV PORT=10000

COPY 客語/index.html /usr/share/nginx/html/index.html
COPY 客語/css/ /usr/share/nginx/html/css/
COPY 客語/js/ /usr/share/nginx/html/js/
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 10000

FROM nginx:stable-alpine

# Remove default nginx config and add SPA-friendly config
RUN rm /etc/nginx/conf.d/default.conf

COPY nginx-spa.conf /etc/nginx/conf.d/
# Copy built files from the builder stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build --prod

# Copy built files (handle typical Angular dist/<projectName> output)
COPY --from=builder /app/dist/* /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
COPY --from=builder /app/dist/my-app-angular /usr/share/nginx/html
# Replace 'your-project-name' with the actual name of your Angular project

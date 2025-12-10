# Use official Nginx Alpine image as base
FROM nginx:alpine

# Install curl for healthcheck (optional)
RUN apk add --no-cache curl

# Remove default Nginx static files
RUN rm -rf /usr/share/nginx/html/*

# Copy website files to Nginx directory
COPY . /usr/share/nginx/html/

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port 80
EXPOSE 80

# Health check to ensure Nginx is running
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost/ || exit 1

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
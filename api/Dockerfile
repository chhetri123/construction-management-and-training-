# Use official Node.js runtime as base image
FROM node:18-alpine

# Set working directory inside container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production && npm cache clean --force

# Create app user for security
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

# Create uploads directory and all subdirectories (as root)
RUN mkdir -p /usr/src/app/uploads && chown -R nodejs:nodejs /usr/src/app
RUN mkdir -p /usr/src/app/src/uploads/{homepage,about,gallery,testimonial,news,constructionHome,constructionOffer,constructionProject,constructionTestimonial,thumbnail,jobs,cv,quota} && \
    chown -R nodejs:nodejs /usr/src/app/src/uploads && \
    chmod -R 755 /usr/src/app/src/uploads

# Copy source code
COPY --chown=nodejs:nodejs src/ ./src/

# Switch to non-root user
USER nodejs

# Expose port
EXPOSE 3786

# Start the application
CMD ["npm", "start"] 
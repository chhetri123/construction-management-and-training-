FROM node:20-alpine

WORKDIR /app

# Copy package.json and package-lock.json to leverage Docker cache
COPY package.json package-lock.json ./
RUN npm install

# Copy the rest of the application
COPY . .

EXPOSE 3788

# Build the Next.js app
RUN npm run build

# Start the app
CMD ["npm", "start"]
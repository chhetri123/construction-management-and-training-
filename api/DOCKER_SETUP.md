# Docker Setup for AsiaVentures API

This guide explains how to run the AsiaVentures API using Docker with persistent file storage on the host machine.

## Prerequisites

- Docker and Docker Compose installed
- Your `.env` file configured with all required environment variables

## File Upload Configuration

The API uses multer for file uploads. With this Docker setup, uploaded files will be saved on your host machine (server) instead of inside the Docker container, ensuring files persist even when containers are restarted.

### Volume Mounting

The `docker-compose.yml` file includes:

```yaml
volumes:
  - ./src/uploads:/usr/src/app/src/uploads # Files saved to host machine
  - ./.env:/usr/src/app/.env:ro # Environment variables
```

## Quick Start

1. **Create the uploads directory** (if it doesn't exist):

   ```bash
   mkdir -p src/uploads
   ```

2. **Create your `.env` file** with required environment variables:

   ```bash
   # Copy from your existing .env or create new one
   cp .env.example .env  # if you have an example file
   ```

3. **Build and run with Docker Compose**:

   ```bash
   # Build and start the container
   docker-compose up --build

   # Or run in detached mode
   docker-compose up -d --build
   ```

4. **Access the API**:
   - API will be available at: `http://localhost:8000`

## Manual Docker Commands

If you prefer using Docker directly instead of Docker Compose:

```bash
# Build the image
docker build -t asiaventures-api .

# Run the container with volume mounting
docker run -d \
  --name asiaventures-api \
  -p 8000:8000 \
  -v $(pwd)/src/uploads:/usr/src/app/src/uploads \
  -v $(pwd)/.env:/usr/src/app/.env:ro \
  --restart unless-stopped \
  asiaventures-api
```

## Environment Variables

Make sure your `.env` file includes these essential variables:

```env
# Server
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb://your-mongodb-host:27017/asiaventures

# JWT
JWT_SECRET=your-secure-secret-key
JWT_EXPIRES_IN=7d
JWT_ISSUER=asiaventure

# CORS
CORS_ORIGIN=http://your-frontend-domain.com

# Email (if using email features)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@asiaventures.com

# Add other variables as needed for Firebase, Twilio, etc.
```

## File Upload Directory Structure

After running, your file structure will look like:

```
api/
├── uploads/          # Files uploaded via multer (on host machine)
│   ├── documents/
│   ├── images/
│   └── ...
├── src/
├── Dockerfile
├── docker-compose.yml
└── .env
```

## Management Commands

```bash
# View logs
docker-compose logs -f api

# Stop the container
docker-compose down

# Restart the container
docker-compose restart api

# Remove container and rebuild
docker-compose down
docker-compose up --build
```

## Production Considerations

1. **Security**: Ensure your `.env` file contains secure values
2. **Backup**: Regularly backup the `uploads` directory
3. **Monitoring**: Monitor disk space for the uploads directory
4. **SSL**: Use a reverse proxy (nginx) with SSL in production
5. **Database**: Consider using a managed MongoDB service

## Troubleshooting

- **Port conflicts**: Change the port mapping in `docker-compose.yml` if port 5000 is in use
- **Permission issues**: Ensure the uploads directory has proper permissions
- **Environment variables**: Verify all required variables are set in `.env`
- **Health check failures**: Check if your API has a `/health` endpoint or modify the health check

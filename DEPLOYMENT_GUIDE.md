# 🚀 VoxaAI Deployment Guide

Complete guide for deploying VoxaAI to production.

---

## 📋 Pre-Deployment Checklist

### Backend
- [ ] All dependencies installed
- [ ] Environment variables configured
- [ ] API endpoints tested
- [ ] Error handling implemented
- [ ] CORS configured properly
- [ ] Rate limiting added (recommended)
- [ ] Logging configured
- [ ] Health check endpoint working

### Frontend
- [ ] Build tested locally
- [ ] API URLs updated for production
- [ ] Environment variables set
- [ ] Browser compatibility tested
- [ ] Mobile responsiveness checked
- [ ] Performance optimized
- [ ] Error boundaries added
- [ ] Analytics configured (optional)

---

## 🔧 Environment Setup

### Backend Environment Variables

Create `.env` file in `backend/` directory:

```bash
# Server Configuration
HOST=0.0.0.0
PORT=8000
ENVIRONMENT=production

# CORS Settings
ALLOWED_ORIGINS=https://your-frontend-domain.com

# API Keys (if needed)
# GOOGLE_API_KEY=your_key_here

# Logging
LOG_LEVEL=INFO
```

### Frontend Environment Variables

Create `.env.production` in `frontend/` directory:

```bash
VITE_API_URL=https://your-backend-domain.com
VITE_APP_NAME=VoxaAI
VITE_APP_VERSION=1.0.0
```

---

## 🏗️ Build Process

### Backend Build

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Test the application
python -m pytest  # if tests exist

# Run production server
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

### Frontend Build

```bash
cd frontend

# Install dependencies
npm install

# Build for production
npm run build

# Preview build locally
npm run preview
```

Build output will be in `frontend/dist/` directory.

---

## ☁️ Deployment Options

### Option 1: Docker Deployment (Recommended)

#### Create Dockerfile for Backend

```dockerfile
# backend/Dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY . .

# Expose port
EXPOSE 8000

# Run application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]
```

#### Create Dockerfile for Frontend

```dockerfile
# frontend/Dockerfile
FROM node:18-alpine as build

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Build application
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - HOST=0.0.0.0
      - PORT=8000
    restart: unless-stopped

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: unless-stopped
```

Deploy:
```bash
docker-compose up -d
```

---

### Option 2: Cloud Platform Deployment

#### A. Vercel (Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel --prod
```

#### B. Railway (Backend)

1. Create account at railway.app
2. Connect GitHub repository
3. Select backend directory
4. Add environment variables
5. Deploy automatically

#### C. Heroku (Backend)

```bash
# Install Heroku CLI
# Create Procfile in backend/
echo "web: uvicorn main:app --host 0.0.0.0 --port \$PORT" > Procfile

# Deploy
heroku create voxaai-backend
git subtree push --prefix backend heroku main
```

#### D. Netlify (Frontend)

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
cd frontend
npm run build
netlify deploy --prod --dir=dist
```

---

### Option 3: VPS Deployment (AWS EC2, DigitalOcean, etc.)

#### Backend Setup

```bash
# SSH into server
ssh user@your-server-ip

# Install Python
sudo apt update
sudo apt install python3.11 python3-pip

# Clone repository
git clone https://github.com/your-repo/voxaai.git
cd voxaai/backend

# Install dependencies
pip3 install -r requirements.txt

# Install PM2 for process management
sudo npm install -g pm2

# Create PM2 ecosystem file
cat > ecosystem.config.js << EOF
module.exports = {
  apps: [{
    name: 'voxaai-backend',
    script: 'uvicorn',
    args: 'main:app --host 0.0.0.0 --port 8000 --workers 4',
    interpreter: 'python3',
    env: {
      PORT: 8000,
      HOST: '0.0.0.0'
    }
  }]
}
EOF

# Start with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

#### Frontend Setup

```bash
# Install Nginx
sudo apt install nginx

# Build frontend
cd ../frontend
npm install
npm run build

# Copy build to Nginx
sudo cp -r dist/* /var/www/html/

# Configure Nginx
sudo nano /etc/nginx/sites-available/default
```

Nginx configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Restart Nginx
sudo systemctl restart nginx
```

---

## 🔒 SSL/HTTPS Setup

### Using Let's Encrypt (Free)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal
sudo certbot renew --dry-run
```

---

## 📊 Monitoring & Logging

### Backend Logging

Add to `backend/main.py`:

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('app.log'),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)
```

### Health Monitoring

```python
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "version": "1.0.0"
    }
```

### Uptime Monitoring

Use services like:
- UptimeRobot (free)
- Pingdom
- StatusCake
- New Relic

---

## ⚡ Performance Optimization

### Backend

1. **Enable Gzip Compression**
```python
from fastapi.middleware.gzip import GZipMiddleware
app.add_middleware(GZipMiddleware, minimum_size=1000)
```

2. **Add Caching**
```python
from fastapi_cache import FastAPICache
from fastapi_cache.backends.redis import RedisBackend
```

3. **Rate Limiting**
```python
from slowapi import Limiter
limiter = Limiter(key_func=get_remote_address)
```

### Frontend

1. **Code Splitting**
```javascript
const VoiceToText = lazy(() => import('./components/VoiceToText'))
```

2. **Image Optimization**
- Use WebP format
- Lazy load images
- Compress assets

3. **Bundle Optimization**
```javascript
// vite.config.js
export default {
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom']
        }
      }
    }
  }
}
```

---

## 🔐 Security Best Practices

### Backend Security

1. **CORS Configuration**
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-domain.com"],  # Specific domain
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
```

2. **Rate Limiting**
```python
@app.post("/api/stt")
@limiter.limit("10/minute")
async def speech_to_text():
    pass
```

3. **Input Validation**
```python
from pydantic import BaseModel, validator

class TextRequest(BaseModel):
    text: str
    
    @validator('text')
    def text_length(cls, v):
        if len(v) > 10000:
            raise ValueError('Text too long')
        return v
```

### Frontend Security

1. **Content Security Policy**
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' 'unsafe-inline'">
```

2. **Environment Variables**
- Never commit `.env` files
- Use `.env.example` for templates
- Rotate API keys regularly

---

## 📈 Scaling Strategies

### Horizontal Scaling

1. **Load Balancer**
```nginx
upstream backend {
    server backend1:8000;
    server backend2:8000;
    server backend3:8000;
}
```

2. **Multiple Workers**
```bash
uvicorn main:app --workers 4
```

### Vertical Scaling

- Increase server resources (CPU, RAM)
- Use faster storage (SSD)
- Optimize database queries

### CDN Integration

- CloudFlare
- AWS CloudFront
- Fastly

---

## 🧪 Testing in Production

### Smoke Tests

```bash
# Test backend health
curl https://api.your-domain.com/health

# Test STT endpoint
curl -X POST https://api.your-domain.com/api/stt \
  -F "audio=@test.wav"

# Test TTS endpoint
curl -X POST https://api.your-domain.com/api/tts \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello","language":"en"}'
```

### Load Testing

```bash
# Install Apache Bench
sudo apt install apache2-utils

# Run load test
ab -n 1000 -c 10 https://api.your-domain.com/health
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to server
        run: |
          ssh user@server 'cd /app && git pull && pm2 restart all'

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build and deploy
        run: |
          cd frontend
          npm install
          npm run build
          # Deploy to hosting
```

---

## 📱 Mobile Considerations

### Progressive Web App (PWA)

Add `manifest.json`:
```json
{
  "name": "VoxaAI",
  "short_name": "VoxaAI",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#4F46E5",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

---

## 🆘 Troubleshooting

### Common Issues

**Issue: CORS errors**
- Check CORS configuration
- Verify allowed origins
- Check request headers

**Issue: Slow response**
- Check server resources
- Optimize database queries
- Add caching

**Issue: 502 Bad Gateway**
- Check backend is running
- Verify port configuration
- Check firewall rules

---

## 📞 Post-Deployment

### Monitoring Checklist
- [ ] Set up uptime monitoring
- [ ] Configure error tracking
- [ ] Enable logging
- [ ] Set up alerts
- [ ] Monitor performance
- [ ] Track user analytics

### Maintenance
- Regular security updates
- Dependency updates
- Performance monitoring
- Backup strategy
- Disaster recovery plan

---

## 🎉 Congratulations!

Your VoxaAI application is now deployed and ready for users!

**Next Steps:**
1. Monitor application health
2. Gather user feedback
3. Plan feature updates
4. Optimize performance
5. Scale as needed

---

*Happy deploying! 🚀*

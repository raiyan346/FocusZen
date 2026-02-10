# FocusZen Deployment Guide

## Overview

This guide covers deploying FocusZen to production using popular platforms.

## Prerequisites

- Git repository setup
- Accounts on chosen platforms
- Environment variables configured

## Option 1: Vercel + Railway/Render

### Best For: Quick deployment with minimal configuration

### Frontend on Vercel

1. **Push to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Set root directory to `frontend`
   - Add environment variable: `VITE_API_URL=your_backend_url`
   - Click Deploy

### Backend on Railway

1. **Deploy to Railway**
   - Go to [railway.app](https://railway.app)
   - Click "New Project" > "Deploy from GitHub"
   - Select your repository
   - Select root directory: `backend`
   - Add variables:
     ```
     MONGO_URI=your_mongodb_uri
     JWT_SECRET=your_secret_key
     JWT_EXPIRE=7d
     REFRESH_TOKEN_EXPIRE=30d
     NODE_ENV=production
     PORT=5000
     CLIENT_URL=your_vercel_frontend_url
     ```
   - Deploy

2. **Configure Frontend API URL**
   - In Vercel settings, add: `VITE_API_URL=your_railway_backend_url`

## Option 2: Heroku + Heroku

### Prerequisites
- Heroku CLI installed
- Heroku account

### Backend on Heroku

```bash
# Login to Heroku
heroku login

# Create app
heroku create focuszen-api

# Set environment variables
heroku config:set MONGO_URI=your_mongodb_uri -a focuszen-api
heroku config:set JWT_SECRET=your_secret_key -a focuszen-api
heroku config:set NODE_ENV=production -a focuszen-api
heroku config:set CLIENT_URL=your_frontend_url -a focuszen-api

# Deploy
git subtree push --prefix backend heroku main

# Or setup automatic deployment from GitHub in Heroku dashboard
```

### Frontend on Netlify

1. **Build frontend**
```bash
cd frontend
npm run build
```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `frontend/dist` folder
   - Or connect GitHub for automatic deployments

3. **Configure environment**
   - Set environment variable: `VITE_API_URL=your_heroku_backend_url`

## Option 3: Docker + Any Cloud Provider

### Build Docker Image

```bash
# Build image
docker build -t focuszen:latest .

# Test locally
docker run -p 5000:5000 -p 5173:5173 focuszen:latest

# Tag for registry
docker tag focuszen:latest your-registry/focuszen:latest

# Push to registry
docker push your-registry/focuszen:latest
```

### Deploy to AWS

```bash
# Create ECS cluster
aws ecs create-cluster --cluster-name focuszen

# Create task definition, service, and deploy
# (Use AWS console for easier setup)
```

### Deploy to DigitalOcean

```bash
# Install doctl CLI
# doctl auth init

# Create app
doctl apps create --spec app.yaml

# Where app.yaml contains deployment config
```

## Database Setup

### MongoDB Atlas (Recommended)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create cluster (free tier available)
3. Create database user
4. Get connection string
5. Whitelist IP address (0.0.0.0 for testing, specific IPs for production)
6. Add to environment variables as `MONGO_URI`

### AWS DocumentDB

- Similar to MongoDB
- Requires AWS account
- Better for high-scale applications

## Environment Variables Checklist

### Backend Production

```
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/focuszen
JWT_SECRET=very_long_secret_key_with_random_chars
JWT_EXPIRE=7d
REFRESH_TOKEN_EXPIRE=30d
NODE_ENV=production
PORT=5000
CLIENT_URL=https://your-frontend-domain.com

# Optional
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=app-specific-password
```

### Frontend Production

```
VITE_API_URL=https://your-backend-api.com
```

## Domain & HTTPS Setup

### Using Vercel/Netlify
- Automatic HTTPS
- Custom domain in project settings

### Using custom domain
1. Purchase domain from registrar
2. Point DNS to hosting provider
3. Enable HTTPS certificate
4. Update `CLIENT_URL` in backend

## Performance Optimization

### Frontend
- Enable pre-compression in build
- Set appropriate cache headers
- Use CDN for static assets

### Backend
- Enable request compression
- Set CORS properly
- Implement rate limiting
- Use database indexing

## Monitoring & Logging

### Vercel
- Built-in analytics
- Real-time logs in dashboard

### Railway/Render
- Log streaming available
- Error tracking

### Heroku
- `heroku logs --tail`

### Self-hosted
- Set up ELK stack or similar
- Use PM2 for process management

## Scaling

### Horizontal Scaling
- Use load balancer
- Deploy multiple backend instances
- Use read replicas for database

### Vertical Scaling
- Upgrade server resources
- Increase database capacity

## Disaster Recovery

1. **Backups**
   - MongoDB Atlas auto-backups
   - Frontend in version control

2. **Restore**
   - Redeploy from git
   - Restore database from backup

## Security Checklist

- [ ] Use HTTPS everywhere
- [ ] Set strong JWT secret
- [ ] Enable database authentication
- [ ] Whitelist API endpoints
- [ ] Set CORS properly
- [ ] Implement rate limiting
- [ ] Use secure password practices
- [ ] Regular security audits
- [ ] Keep dependencies updated

## Cost Optimization

### Free Tier Services
- Vercel: 100GB/month bandwidth
- Netlify: 300 build minutes/month
- MongoDB Atlas: 512MB database
- Railway: $5 credit/month
- Render: 750 hours/month free

### Budget Breakdown
- Hosting: $5-20/month
- Database: $0-10/month
- Domain: $10-15/year
- **Total**: ~$100-200/year for hobby project

## Troubleshooting Deployment

### Frontend not loading
- Check environment variables
- Verify CORS settings
- Check API URL in code

### Backend not starting
- Check environment variables
- Verify MongoDB connection
- Check logs for errors

### Database connection fails
- Check connection string
- Verify IP whitelisting
- Check credentials

### CORS errors
- Add frontend URL to CORS origins
- Check Accept headers
- Verify credentials headers

## Next Steps

1. Set up CI/CD pipeline (GitHub Actions)
2. Implement automated testing
3. Set up monitoring & alerts
4. Configure backups
5. Plan scaling strategy

## Support Resources

- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://railway.app/docs)
- [MongoDB Atlas Docs](https://docs.mongodb.com/cloud/)
- [Heroku Docs](https://devcenter.heroku.com/)

## Maintenance

### Regular Tasks
- Monitor application logs
- Check error rates
- Review database usage
- Update dependencies
- Review security updates

### Monthly
- Backup data verification
- Performance analysis
- Cost review
- Security audit

---

Successfully deployed! 🚀

For updates and improvements, follow the deployment patterns outlined above.

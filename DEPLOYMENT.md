# Saundarya Beauty Studio Deployment Guide

## Prerequisites

- Node.js installed
- Vercel CLI installed globally: `npm install -g vercel`

## Manual Deployment Steps

1. **Navigate to frontend directory**:

   ```bash
   cd c:\Users\krish\Downloads\beauty-studio\beauty-studio\frontend
   ```

2. **Login to Vercel**:

   ```bash
   vercel login
   ```

3. **Deploy using CLI**:

   ```bash
   vercel --prod
   ```

4. **Follow the prompts**:
   - Project name: `saundarya-beauty-studio`
   - Directory: `./` (current directory)
   - Framework: `Vite` (auto-detected)
   - Build command: `npm run build` (auto-detected)
   - Output directory: `dist` (auto-detected)

## Environment Variables (if needed)

- VITE_APP_TITLE=Saundarya Beauty Studio
- VITE_APP_DESCRIPTION=Premium Beauty Services at Your Doorstep
- VITE_API_URL=https://your-backend-api.vercel.app/api

## Expected Deployment URL

https://saundarya-beauty-studio-[random-id].vercel.app

## Post-Deployment

1. Test all pages and functionality
2. Update API endpoints if using backend
3. Configure custom domain (optional)
4. Set up analytics (optional)

## Files Added for Deployment

- vercel.json (configuration)
- .env.production (environment variables)
- deploy.bat (Windows deployment script)

## Troubleshooting

- Ensure all dependencies are in package.json
- Check build runs successfully: `npm run build`
- Verify all assets are in public/ folder
- Check console for any errors

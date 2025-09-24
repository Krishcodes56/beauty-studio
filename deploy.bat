@echo off
echo Starting Vercel deployment for Saundarya Beauty Studio...
echo.

REM Set project settings
set PROJECT_NAME=saundarya-beauty-studio
set FRAMEWORK=vite

echo Setting up Vercel deployment...
vercel --yes --prod --name=%PROJECT_NAME% --build-env VITE_APP_TITLE="Saundarya Beauty Studio"

echo.
echo Deployment completed! Your website should be available at:
echo https://%PROJECT_NAME%.vercel.app
echo.
pause
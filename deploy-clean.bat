@echo off
echo 🚀 Deploying Aasaan Nikah to Vercel...
echo.

echo 🧹 Cleaning previous builds...
if exist .next rmdir /s /q .next
if exist out rmdir /s /q out
if exist next.config.ts del next.config.ts

echo 📦 Installing dependencies...
npm install

echo 🔨 Building project...
npm run build

echo 🌐 Deploying to Vercel...
npx vercel --prod

echo.
echo ✅ Deployment complete!
echo Your site should be live now.
pause
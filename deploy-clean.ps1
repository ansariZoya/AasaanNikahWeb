Write-Host "🚀 Deploying Aasaan Nikah to Vercel..." -ForegroundColor Green
Write-Host ""

Write-Host "🧹 Cleaning previous builds..." -ForegroundColor Yellow
if (Test-Path ".next") { Remove-Item -Recurse -Force ".next" }
if (Test-Path "out") { Remove-Item -Recurse -Force "out" }
if (Test-Path "next.config.ts") { Remove-Item "next.config.ts" }

Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host "🔨 Building project..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "🌐 Deploying to Vercel..." -ForegroundColor Yellow
    npx vercel --prod
    
    Write-Host ""
    Write-Host "✅ Deployment complete!" -ForegroundColor Green
    Write-Host "Your Aasaan Nikah site should be live now!" -ForegroundColor Green
} else {
    Write-Host "❌ Build failed. Please check the errors above." -ForegroundColor Red
}

Read-Host "Press Enter to continue"
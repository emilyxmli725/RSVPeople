# Starts both the .NET backend (http://localhost:5141) and React frontend (http://localhost:5173)
Write-Host "Starting .NET Backend and React Frontend..." -ForegroundColor Cyan

$backend = Start-Process -FilePath "dotnet" -ArgumentList "run --project backend/RSVPeople.Api.csproj" -PassThru -NoNewWindow
try {
    npm --prefix frontend run dev
} finally {
    if ($backend -and !$backend.HasExited) {
        Stop-Process -Id $backend.Id -Force -ErrorAction SilentlyContinue
    }
}

#!/usr/bin/env bash
set -e

echo "Starting .NET Backend on http://localhost:5241..."
dotnet run --project backend/RSVPeople.Api.csproj --urls "http://localhost:5241" &
BACKEND_PID=$!

trap "kill $BACKEND_PID 2>/dev/null || true" EXIT

echo "Building and serving React Frontend on port 3000..."
cd frontend
npm install
npm run build
npm run preview

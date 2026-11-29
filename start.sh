#!/usr/bin/env bash
set -e

echo "Starting .NET Backend on http://localhost:5141..."
dotnet run --project backend/RSVPeople.Api.csproj --urls "http://localhost:5141" &
BACKEND_PID=$!

trap "kill $BACKEND_PID 2>/dev/null || true" EXIT

echo "Starting React Frontend on port 3000..."
cd frontend
npm install
npm run dev

@echo off
setlocal
cd /d "%~dp0"
echo Installing project dependencies...
call npm install
call npm install --prefix backend
call npm install --prefix frontend
if not exist backend\.env copy backend\.env.example backend\.env
echo.
echo Ensure MongoDB is running and backend\.env has the correct MONGODB_URI.
echo Seeding the database (this replaces products and events in the configured database)...
call npm run seed
if errorlevel 1 goto failed
echo.
echo Starting backend and frontend...
call npm run dev
goto end
:failed
echo Setup stopped. Check MongoDB and backend\.env, then run npm run seed manually.
:end
pause

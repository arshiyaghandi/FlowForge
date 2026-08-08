@echo off
rem ------------------------------------------------------------
rem FlowForge Windows Setup Script
rem ------------------------------------------------------------
setlocal enabledelayedexpansion

rem Helper function to check command existence
:check_cmd
where %1 >nul 2>nul
if errorlevel 1 (set "%~2=0") else (set "%~2=1")
exit /b

rem ------------------------------------------------------------
rem 1. Check Docker Desktop
rem ------------------------------------------------------------
call :check_cmd docker docker_exists
if "!docker_exists!"=="0" (
  echo Docker not found. Downloading Docker Desktop installer...
  powershell -Command "Invoke-WebRequest -Uri https://desktop.docker.com/win/main/amd64/Docker%20Desktop%20Installer.exe -OutFile %TEMP%\\DockerInstaller.exe"
  echo Installing Docker Desktop (requires admin rights)...
  start /wait "" "%TEMP%\\DockerInstaller.exe" install --quiet
) else (
  echo Docker is installed.
)

rem ------------------------------------------------------------
rem 2. Check JDK 21 (AdoptOpenJDK) – bundled in tools\\jdk-21 or download
rem ------------------------------------------------------------
if exist "%~dp0tools\\jdk-21" (
  set "JDK_DIR=%~dp0tools\\jdk-21"
) else (
  echo JDK 21 not found. Downloading AdoptOpenJDK 21 (x64)...
  set "JDK_ZIP=%TEMP%\\jdk21.zip"
  powershell -Command "Invoke-WebRequest -Uri https://github.com/adoptium/temurin21-binaries/releases/download/jdk-21.0.3%2B7/OpenJDK21U-jdk_x64_windows_hotspot_21.0.3_7.zip -OutFile %JDK_ZIP%"
  powershell -Command "Expand-Archive -Path %JDK_ZIP% -DestinationPath %~dp0tools\\jdk-21 -Force"
  set "JDK_DIR=%~dp0tools\\jdk-21"
)
set "JAVA_HOME=%JDK_DIR%"
set "PATH=%JAVA_HOME%\\bin;%PATH%"

rem ------------------------------------------------------------
rem 3. Check Maven – use Maven Wrapper
rem ------------------------------------------------------------
if not exist "%~dp0mvnw.cmd" (
  echo Maven Wrapper not found. Downloading Maven Wrapper...
  powershell -Command "Invoke-WebRequest -Uri https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.1.1/maven-wrapper-3.1.1.jar -OutFile %~dp0\.mvn\\wrapper\\maven-wrapper.jar"
  echo Creating mvnw scripts...
  echo @echo off > "%~dp0mvnw.cmd"
  echo set MAVEN_PROJECTBASEDIR=%~dp0 >> "%~dp0mvnw.cmd"
  echo call "%%JAVA_HOME%%\\bin\\java" -jar "%%MAVEN_PROJECTBASEDIR%%\.mvn\\wrapper\\maven-wrapper.jar" %%* >> "%~dp0mvnw.cmd"
)

rem ------------------------------------------------------------
rem 4. Check Node.js – bundled or download
rem ------------------------------------------------------------
if exist "%~dp0tools\\node" (
  set "NODE_DIR=%~dp0tools\\node"
) else (
  echo Node.js not found. Downloading Node 20 LTS...
  set "NODE_ZIP=%TEMP%\\node.zip"
  powershell -Command "Invoke-WebRequest -Uri https://nodejs.org/dist/v20.11.0/node-v20.11.0-win-x64.zip -OutFile %NODE_ZIP%"
  powershell -Command "Expand-Archive -Path %NODE_ZIP% -DestinationPath %~dp0tools\\node -Force"
  set "NODE_DIR=%~dp0tools\\node"
)
set "PATH=%NODE_DIR%\\node.exe;%PATH%"

rem ------------------------------------------------------------
rem 5. Start the application stack
rem ------------------------------------------------------------
if not exist "docker-compose.yml" (
  echo docker-compose.yml not found in %~dp0. Please run this script from the project root.
  exit /b 1
)

rem Ensure Docker daemon is running
docker info >nul 2>&1
if errorlevel 1 (
  echo Starting Docker Desktop...
  start "Docker Desktop" "C:\\Program Files\\Docker\\Docker\\Docker Desktop.exe"
  echo Waiting for Docker to become ready (this may take a minute)...
  :waitdocker
  docker info >nul 2>&1
  if errorlevel 1 (timeout /t 5 >nul & goto waitdocker)
)

rem Build and run containers
docker-compose up --build

endlocal

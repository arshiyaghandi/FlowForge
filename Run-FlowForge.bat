@echo off
echo Starting FlowForge Desktop Application...
cd %~dp0flowforge-frontend
npm run electron:dev

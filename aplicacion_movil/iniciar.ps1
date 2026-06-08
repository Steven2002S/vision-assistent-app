# iniciar.ps1 - Script de inicio automático para la aplicación móvil
# Detecta la IP de la red local y arranca Expo con ella

$ip = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.InterfaceAlias -notmatch "Loopback|vEthernet|VirtualBox|VMware|WSL" -and $_.IPAddress -notmatch "^169\." -and $_.IPAddress -ne "127.0.0.1" } | Select-Object -First 1).IPAddress

if (-not $ip) {
    Write-Host "No se pudo detectar la IP local. Usando localhost." -ForegroundColor Red
    $ip = "127.0.0.1"
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ASISTENTE VISUAL - APP MOVIL" -ForegroundColor Cyan
Write-Host "  IP detectada: $ip" -ForegroundColor Green
Write-Host "  Expo usara: exp://${ip}:8081" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$env:REACT_NATIVE_PACKAGER_HOSTNAME = $ip
npx expo start --clear

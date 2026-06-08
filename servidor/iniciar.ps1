# iniciar.ps1 - Script de inicio automático para el servidor
# Activa el entorno virtual y arranca el servidor Python

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ASISTENTE VISUAL - SERVIDOR" -ForegroundColor Cyan
Write-Host "  Activando entorno virtual..." -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Activar entorno virtual
& "$PSScriptRoot\entorno\Scripts\Activate.ps1"

# Iniciar servidor
python "$PSScriptRoot\principal.py"

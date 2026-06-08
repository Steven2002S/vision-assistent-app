# Asistente Visual

Sistema de detección de objetos en tiempo real para personas con discapacidad visual. Utiliza la cámara del celular para identificar lo que hay alrededor y lo describe en voz alta en español.

## Tecnologías

- **Servidor:** Python, FastAPI, YOLOv8
- **App móvil:** React Native, Expo SDK 54, expo-camera, expo-speech

## Requisitos

- Python 3.10+
- Node.js 18+
- Expo Go en el celular
- Celular y computadora en la misma red Wi-Fi

## Ejecución

### Servidor

```powershell
cd servidor
python -m venv entorno
.\entorno\Scripts\Activate.ps1
pip install -r requerimientos.txt
python principal.py
```

### Aplicación móvil

```powershell
cd aplicacion_movil
npm install
.\iniciar.ps1
```

Escanear el código QR con Expo Go y tocar la pantalla para iniciar el escáner.

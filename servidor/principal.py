import io
import socket
from fastapi import FastAPI, File, UploadFile
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, ImageOps
from ultralytics import YOLO
import uvicorn
import collections

app = FastAPI(title="Asistente Visual Servidor")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Cargar modelo YOLOv8 medium (más preciso que small)
model = YOLO('yolov8m.pt')

TRADUCCIONES = {
    'person': 'persona', 'bicycle': 'bicicleta', 'car': 'coche', 'motorcycle': 'motocicleta',
    'airplane': 'avión', 'bus': 'autobús', 'train': 'tren', 'truck': 'camión', 'boat': 'barco',
    'traffic light': 'semáforo', 'fire hydrant': 'boca de incendios', 'stop sign': 'señal de stop',
    'parking meter': 'parquímetro', 'bench': 'banco', 'bird': 'pájaro', 'cat': 'gato', 'dog': 'perro',
    'horse': 'caballo', 'sheep': 'oveja', 'cow': 'vaca', 'elephant': 'elefante', 'bear': 'oso',
    'zebra': 'cebra', 'giraffe': 'jirafa', 'backpack': 'mochila', 'umbrella': 'paraguas',
    'handbag': 'bolso', 'tie': 'corbata', 'suitcase': 'maleta', 'frisbee': 'frisbee', 'skis': 'esquís',
    'snowboard': 'tabla de snowboard', 'sports ball': 'pelota', 'kite': 'cometa', 'baseball bat': 'bate de béisbol',
    'baseball glove': 'guante de béisbol', 'skateboard': 'monopatín', 'surfboard': 'tabla de surf',
    'tennis racket': 'raqueta de tenis', 'bottle': 'botella', 'wine glass': 'copa de vino', 'cup': 'taza',
    'fork': 'tenedor', 'knife': 'cuchillo', 'spoon': 'cuchara', 'bowl': 'cuenco', 'banana': 'plátano',
    'apple': 'manzana', 'sandwich': 'sándwich', 'orange': 'naranja', 'broccoli': 'brócoli', 'carrot': 'zanahoria',
    'hot dog': 'perrito caliente', 'pizza': 'pizza', 'donut': 'rosquilla', 'cake': 'pastel', 'chair': 'silla',
    'couch': 'sofá', 'potted plant': 'planta en maceta', 'bed': 'cama', 'dining table': 'mesa de comedor',
    'toilet': 'inodoro', 'tv': 'televisor', 'laptop': 'portátil', 'mouse': 'ratón', 'remote': 'mando a distancia',
    'keyboard': 'teclado', 'cell phone': 'teléfono móvil', 'microwave': 'microondas', 'oven': 'horno',
    'toaster': 'tostadora', 'sink': 'fregadero', 'refrigerator': 'nevera', 'book': 'libro', 'clock': 'reloj',
    'vase': 'jarrón', 'scissors': 'tijeras', 'teddy bear': 'oso de peluche', 'hair drier': 'secador de pelo',
    'toothbrush': 'cepillo de dientes'
}

def obtener_ip_local():
    """Detecta automáticamente la IP de la red local."""
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"

@app.get("/")
def inicio():
    return {"mensaje": "¡El servidor del Asistente Visual está funcionando correctamente!"}

@app.post("/analizar")
async def analizar_imagen(file: UploadFile = File(...)):
    try:
        contenido = await file.read()
        imagen = Image.open(io.BytesIO(contenido))
        imagen = ImageOps.exif_transpose(imagen)  # Corrige la rotación del iPhone
        
        # Procesar imagen con modelo medium y resolución alta
        resultados = model.predict(imagen, conf=0.25, imgsz=640)
        
        objetos_detectados = []
        for resultado in resultados:
            cajas = resultado.boxes
            for caja in cajas:
                id_clase = int(caja.cls[0])
                nombre_clase = model.names[id_clase]
                objetos_detectados.append(nombre_clase)
        
        conteo_objetos = collections.Counter(objetos_detectados)
        
        if not conteo_objetos:
            return JSONResponse({"descripcion": "No se detectaron objetos frente a ti."})
        
        frases = []
        for obj, cantidad in conteo_objetos.items():
            nombre_es = TRADUCCIONES.get(obj, obj)
            
            if cantidad > 1:
                if nombre_es.endswith(('a', 'e', 'i', 'o', 'u')):
                    nombre_es += 's'
                else:
                    nombre_es += 'es'
                frases.append(f"{cantidad} {nombre_es}")
            else:
                frases.append(f"un {nombre_es}" if nombre_es[-1] in ['o', 'e', 'n'] else f"una {nombre_es}")
        
        descripcion = "Hay " + ", ".join(frases) + " frente a ti."
        
        return JSONResponse({"descripcion": descripcion})

    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)

if __name__ == "__main__":
    ip = obtener_ip_local()
    print(f"\n{'='*50}")
    print(f"  ASISTENTE VISUAL - SERVIDOR")
    print(f"  IP detectada: {ip}")
    print(f"  URL: http://{ip}:8000")
    print(f"  Modelo: YOLOv8m (medium - alta precisión)")
    print(f"{'='*50}\n")
    uvicorn.run("principal:app", host="0.0.0.0", port=8000, reload=True)

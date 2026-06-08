import { useState, useRef, useEffect, useCallback } from 'react';
import * as Speech from 'expo-speech';
import { CONFIG } from '../config/env';

export const useAsistente = (cameraRef: React.RefObject<any>) => {
  const [modoContinuo, setModoContinuo] = useState<boolean>(false);
  const estaProcesandoRef = useRef<boolean>(false);
  const descripcionAnteriorRef = useRef<string>("");
  const contadorSinCambioRef = useRef<number>(0);

  const hablar = useCallback((texto: string) => {
    // Detener cualquier audio anterior para que no se acumule
    Speech.stop();
    Speech.speak(texto, {
      language: 'es-MX',
      rate: 1.1,  // Un poco más rápido para ser más útil
    });
  }, []);

  const escanearEntorno = useCallback(async () => {
    if (!cameraRef.current || estaProcesandoRef.current) return;

    estaProcesandoRef.current = true;

    try {
      const foto = await cameraRef.current.takePictureAsync({
        quality: 0.7,
        base64: false,
      });

      const formData = new FormData();
      formData.append('file', {
        uri: foto.uri,
        name: 'foto.jpg',
        type: 'image/jpeg',
      } as any);

      const respuesta = await fetch(CONFIG.URL_SERVIDOR, {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const datos = await respuesta.json();
      console.log("Servidor respondió:", datos);

      const nuevaDescripcion = datos.descripcion || "No pude reconocer nada claro.";

      if (nuevaDescripcion !== descripcionAnteriorRef.current) {
        // Cambió lo que ve → hablar de inmediato
        hablar(nuevaDescripcion);
        descripcionAnteriorRef.current = nuevaDescripcion;
        contadorSinCambioRef.current = 0;
      } else {
        // Mismo resultado → repetir cada 3 escaneos (cada ~15 seg)
        contadorSinCambioRef.current += 1;
        if (contadorSinCambioRef.current >= 3) {
          hablar("Sigo viendo: " + nuevaDescripcion);
          contadorSinCambioRef.current = 0;
        }
      }
    } catch (error) {
      console.error("Error:", error);
      hablar("No pude conectarme al servidor.");
    } finally {
      estaProcesandoRef.current = false;
    }
  }, [cameraRef, hablar]);

  useEffect(() => {
    let intervalo: ReturnType<typeof setInterval>;

    if (modoContinuo) {
      hablar("Escáner activado.");
      // Esperar 2 segundos para que la cámara se estabilice antes del primer escaneo
      const timeout = setTimeout(() => {
        escanearEntorno();
        intervalo = setInterval(() => {
          escanearEntorno();
        }, 5000);  // Cada 5 segundos
      }, 2000);

      return () => {
        clearTimeout(timeout);
        if (intervalo) clearInterval(intervalo);
      };
    } else {
      hablar("Escáner detenido.");
    }

    return () => {
      if (intervalo) clearInterval(intervalo);
    };
  }, [modoContinuo, escanearEntorno, hablar]);

  const toggleModo = () => setModoContinuo(!modoContinuo);

  return {
    modoContinuo,
    toggleModo
  };
};

import Constants from 'expo-constants';

/**
 * Detecta automáticamente la IP del servidor.
 * Como el servidor Python corre en la misma máquina que Metro (Expo),
 * extraemos la IP de la conexión de Metro y le cambiamos el puerto a 8000.
 * 
 * Así cualquier persona que clone el repo NO necesita configurar nada.
 */
function detectarIPServidor(): string {
  const hostUri = Constants.expoConfig?.hostUri || Constants.manifest?.debuggerHost;
  
  if (hostUri) {
    const ip = hostUri.split(':')[0];
    console.log(`[Auto-IP] Servidor detectado en: http://${ip}:8000`);
    return ip;
  }
  
  // Fallback por si no se detecta
  console.warn("[Auto-IP] No se pudo detectar la IP automáticamente, usando localhost");
  return "localhost";
}

const IP_AUTO = detectarIPServidor();

export const CONFIG = {
  IP_SERVIDOR: IP_AUTO,
  PUERTO: "8000",
  get URL_SERVIDOR() {
    return `http://${this.IP_SERVIDOR}:${this.PUERTO}/analizar`;
  }
};

import React, { useRef, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableWithoutFeedback, StatusBar } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Speech from 'expo-speech';

import { useAsistente } from '../hooks/useAsistente';
import { GestorPermisos } from '../components/GestorPermisos';

export const PantallaPrincipal = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);

  const { modoContinuo, toggleModo } = useAsistente(cameraRef);

  useEffect(() => {
    if (permission && permission.granted) {
      Speech.speak("Asistente visual listo. Toca cualquier parte de la pantalla para iniciar o detener el escáner.");
    }
  }, [permission]);

  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return <GestorPermisos requestPermission={requestPermission} />;
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <CameraView
        ref={cameraRef}
        style={styles.camara}
        facing="back"
        mute={true}
      />
      {/* TODA la pantalla es tocable para personas ciegas */}
      <TouchableWithoutFeedback onPress={toggleModo}>
        <View style={styles.overlay}>
          <View style={styles.indicadorContainer}>
            <View style={[
              styles.indicador,
              { backgroundColor: modoContinuo ? '#34C759' : '#FF3B30' }
            ]} />
            <Text style={styles.textoEstado}>
              {modoContinuo ? "ESCANEANDO..." : "TOCA PARA INICIAR"}
            </Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  camara: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 60,
  },
  indicadorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 30,
  },
  indicador: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 12,
  },
  textoEstado: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

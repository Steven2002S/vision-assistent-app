import React, { useRef, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  Animated 
} from 'react-native';

interface BotonEscanerProps {
  activo: boolean;
  onPress: () => void;
}

export const BotonEscaner: React.FC<BotonEscanerProps> = ({ activo, onPress }) => {
  const opacidadAnimada = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (activo) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(opacidadAnimada, {
            toValue: 0.6,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(opacidadAnimada, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      opacidadAnimada.setValue(1);
    }
  }, [activo]);

  return (
    <Animated.View style={[styles.contenedor, { opacity: opacidadAnimada }]}>
      <TouchableOpacity 
        style={[styles.botonGigante, { backgroundColor: activo ? '#34C759' : '#FF3B30' }]} 
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text style={styles.textoBoton}>
          {activo ? "DETENER ESCÁNER" : "INICIAR ESCÁNER"}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  botonGigante: {
    width: '100%',
    paddingVertical: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 2,
  },
});

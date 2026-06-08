import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';

interface GestorPermisosProps {
  requestPermission: () => void;
}

export const GestorPermisos: React.FC<GestorPermisosProps> = ({ requestPermission }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <View style={styles.permisoContainer}>
        <Text style={styles.textoInstruccion}>
          Para ayudarte a ver tu entorno, necesitamos acceso a la cámara.
        </Text>
        <TouchableOpacity style={styles.botonPermiso} onPress={requestPermission}>
          <Text style={styles.textoBotonPermiso}>Dar Permiso a la Cámara</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  permisoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  textoInstruccion: {
    color: '#FFF',
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: '600',
  },
  botonPermiso: {
    backgroundColor: '#0A84FF',
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 15,
  },
  textoBotonPermiso: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
});

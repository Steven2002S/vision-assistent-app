import React, { forwardRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { CameraView } from 'expo-camera';

export const CamaraInvisible = forwardRef<any, {}>((props, ref) => {
  return (
    <View style={styles.camaraOculta}>
      <CameraView style={styles.camara} ref={ref} facing="back" mute={true} />
    </View>
  );
});

const styles = StyleSheet.create({
  camaraOculta: {
    ...StyleSheet.absoluteFillObject,
    zIndex: -1,
    opacity: 0.01,
  },
  camara: {
    flex: 1,
  }
});

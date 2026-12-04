import React from 'react';
import { View, StyleSheet } from 'react-native';

export const ThemedView = ({ style, children, ...props }) => {
  return <View style={[styles.base, style]} {...props}>{children}</View>;
};

const styles = StyleSheet.create({
  base: {},
});
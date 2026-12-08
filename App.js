
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Video Maker</Text>
      <Text style={styles.subtitle}>
        Create Amazing AI Videos
      </Text>
      <Text style={styles.button}>
        + Create New Video
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101020',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#bbbbcc',
    margin: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#7048ff',
    color: '#ffffff',
    padding: 18,
    borderRadius: 12,
    overflow: 'hidden',
  },
});

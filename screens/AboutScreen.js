import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function AboutScreen({ goToMain }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>
          About <Text style={styles.titlePink}>Me</Text>
        </Text>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.text}>Carolyn Arevalo</Text>
        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.text}>101469655</Text>

        {/* goToMain comes from App.js and switches back to the Main screen */}
        <Pressable style={styles.button} onPress={goToMain}>
          <Text style={styles.buttonText}>Back to Calculator</Text>
        </Pressable>
      </View>
    </View>
  );
}

// colours picked from my background picture
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  card: {
    backgroundColor: 'rgba(255, 253, 248, 0.75)',
    borderWidth: 1,
    borderColor: '#EFC7B0',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
  },
  title: { fontFamily: 'sans-serif', fontSize: 24, fontWeight: 'bold', color: '#D27FB6', marginBottom: 15 },
  titlePink: { color: '#D27FB6' },
  label: {
    fontFamily: 'sans-serif',
    fontSize: 13,
    fontWeight: 'bold',
    color: '#5E9A6E',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 10,
  },
  text: { fontFamily: 'sans-serif', fontSize: 18, color: '#55663A', marginTop: 2 },
  button: {
    backgroundColor: '#B7DDB9',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 25,
  },
  buttonText: { fontFamily: 'sans-serif', color: '#3E6B4A', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
});
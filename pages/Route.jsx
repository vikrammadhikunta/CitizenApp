import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, TouchableOpacity } from 'react-native';

const RouteScreen = ({ route, navigation }) => {
  const { from, to } = route.params || {}; // safely extract params
  const [mode, setMode] = useState('Car'); // default mode

  const handleStart = () => {
    // Here you can trigger navigation, API call, or map logic
    alert(`Starting route from ${from} to ${to} by ${mode}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Route Planner</Text>

      <Text style={styles.text}>From: {from || 'N/A'}</Text>
      <Text style={styles.text}>To: {to || 'N/A'}</Text>

      <Text style={styles.modeLabel}>Select Mode of Transport:</Text>
      <View style={styles.modes}>
        {['Car', 'Bike', 'Walk'].map((m) => (
          <TouchableOpacity
            key={m}
            style={[styles.modeButton, mode === m && styles.modeSelected]}
            onPress={() => setMode(m)}
          >
            <Text style={styles.modeText}>{m}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button title="Start Route" onPress={handleStart} />
    </View>
  );
};

export default RouteScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    marginVertical: 5,
  },
  modeLabel: {
    fontSize: 16,
    marginTop: 20,
    marginBottom: 10,
    fontWeight: '600',
  },
  modes: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  modeButton: {
    padding: 10,
    marginHorizontal: 10,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#ccc',
  },
  modeSelected: {
    backgroundColor: '#ff6b6b',
    borderColor: '#ff6b6b',
  },
  modeText: {
    color: '#333',
    fontSize: 16,
  },
});

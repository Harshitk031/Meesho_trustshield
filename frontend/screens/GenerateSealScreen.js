import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { generateSeal } from '../api/apiClient';

const GenerateSealScreen = ({ route, navigation }) => {
  const { order_id, product_name } = route.params;

  const handleGenerateSeal = async () => {
    try {
      const result = await generateSeal(order_id);
      Alert.alert("Success", result.message, [
        { text: "OK", onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert("Error", "Failed to generate seal.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Generate TrustShield Seal</Text>
      <View style={styles.orderDetails}>
        <Text style={styles.orderId}>Order #{order_id}</Text>
        <Text style={styles.productName}>{product_name}</Text>
      </View>

      <View style={styles.cameraView}>
        <Text style={styles.cameraPlaceholderText}>Camera View</Text>
      </View>

      <TouchableOpacity style={styles.uploadButton} onPress={handleGenerateSeal}>
        <Text style={styles.uploadButtonText}>Upload Dispatch Video & Generate Seal</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  orderDetails: {
    alignItems: 'center',
    marginBottom: 30,
  },
  orderId: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  productName: {
    fontSize: 16,
    color: '#555',
  },
  cameraView: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: 30,
  },
  cameraPlaceholderText: {
    fontSize: 18,
    color: '#aaa',
  },
  uploadButton: {
    backgroundColor: '#28a745',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  uploadButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default GenerateSealScreen;

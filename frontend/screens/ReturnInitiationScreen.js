import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { submitReturn } from '../api/apiClient';

const ReturnInitiationScreen = ({ route, navigation }) => {
  const { order_id } = route.params;
  const [reasonSelected, setReasonSelected] = useState(false);

  const handleReasonSelection = () => {
    setReasonSelected(true);
  };

  const handleSubmitReturn = async (video_filename) => {
    try {
      await submitReturn(order_id, video_filename);
      navigation.navigate('VerificationResult', { order_id });
    } catch (error) {
      Alert.alert("Error", "Failed to submit return.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Initiate Return</Text>

      {!reasonSelected ? (
        <View style={styles.reasonContainer}>
          <Text style={styles.reasonTitle}>Why are you returning this item?</Text>
          <TouchableOpacity style={styles.reasonButton} onPress={handleReasonSelection}>
            <Text style={styles.reasonButtonText}>Received Wrong or Damaged Item</Text>
          </TouchableOpacity>
          {/* Add other reasons here if needed */}
        </View>
      ) : (
        <View style={styles.verificationContainer}>
          <Text style={styles.verificationPrompt}>
            For an instant & guaranteed refund, please complete the TrustShield verification.
          </Text>
          <View style={styles.cameraView}>
            <Text style={styles.cameraPlaceholderText}>Camera View</Text>
          </View>
          <TouchableOpacity style={styles.uploadButton} onPress={() => handleSubmitReturn('correct_item.mp4')}>
            <Text style={styles.uploadButtonText}>Upload CORRECT Item Video</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.uploadButton, styles.wrongButton]} onPress={() => handleSubmitReturn('wrong_item.mp4')}>
            <Text style={styles.uploadButtonText}>Upload WRONG Item Video</Text>
          </TouchableOpacity>
        </View>
      )}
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
  reasonContainer: {
    width: '100%',
  },
  reasonTitle: {
    fontSize: 18,
    marginBottom: 15,
  },
  reasonButton: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  reasonButtonText: {
    fontSize: 16,
  },
  verificationContainer: {
    width: '100%',
    alignItems: 'center',
  },
  verificationPrompt: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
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
    marginBottom: 10,
  },
  wrongButton: {
    backgroundColor: '#dc3545',
  },
  uploadButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ReturnInitiationScreen;

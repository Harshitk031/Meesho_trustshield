import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { getVerificationResult } from '../api/apiClient';

const VerificationResultScreen = ({ route }) => {
  const { order_id } = route.params;
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const verificationResult = await getVerificationResult(order_id);
        setResult(verificationResult);
      } catch (error) {
        setResult({ status: 'Error', message: 'Failed to get verification result.' });
      } finally {
        setLoading(false);
      }
    };

    // Simulate a delay for the "magic moment"
    setTimeout(fetchResult, 2000);
  }, [order_id]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Verifying...</Text>
      </View>
    );
  }

  const isMatch = result.status === 'Match Verified';
  const resultIcon = isMatch ? '✓' : '✗';
  const resultColor = isMatch ? '#28a745' : '#dc3545';

  return (
    <View style={styles.container}>
      <Text style={[styles.icon, { color: resultColor }]}>{resultIcon}</Text>
      <Text style={[styles.status, { color: resultColor }]}>{result.status}</Text>
      <Text style={styles.message}>{result.message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 18,
  },
  icon: {
    fontSize: 100,
    fontWeight: 'bold',
  },
  status: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
  },
  message: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
  },
});

export default VerificationResultScreen;

import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

const ProductDetailScreen = () => {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://via.placeholder.com/400' }}
        style={styles.productImage}
      />
      <View style={styles.detailsContainer}>
        <Text style={styles.productTitle}>Men's Premium Cotton T-Shirt</Text>

        <View style={styles.pramanContainer}>
          <Text style={styles.pramanTitle}>Praman Verified Quality</Text>
          <View style={styles.pramanDetails}>
            <Text style={styles.pramanText}>• A-Grade Cotton</Text>
            <Text style={styles.pramanText}>• 98% Stitch Consistency</Text>
            <Text style={styles.pramanText}>• 180 GSM Fabric Estimate</Text>
          </View>
        </View>

        <Text style={styles.productPrice}>₹350</Text>

        <TouchableOpacity style={styles.addToCartButton}>
          <Text style={styles.addToCartButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  productImage: {
    width: '100%',
    height: 300,
  },
  detailsContainer: {
    padding: 20,
  },
  productTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  pramanContainer: {
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
    padding: 15,
    marginVertical: 15,
    borderWidth: 1,
    borderColor: '#d1eaff',
  },
  pramanTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#005f9e',
    marginBottom: 10,
  },
  pramanDetails: {
    marginLeft: 10,
  },
  pramanText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#e8491d',
    marginVertical: 15,
  },
  addToCartButton: {
    backgroundColor: '#ff9900',
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
  },
  addToCartButtonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default ProductDetailScreen;

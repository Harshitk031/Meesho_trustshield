import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';

const orders = [
  {
    order_id: '12345',
    product_name: 'Premium Cotton T-Shirt',
  },
  {
    order_id: '67890',
    product_name: 'Wireless Bluetooth Headphones',
  },
];

const SupplierOrdersScreen = ({ navigation }) => {
  const renderItem = ({ item }) => (
    <View style={styles.orderContainer}>
      <View>
        <Text style={styles.orderId}>Order #{item.order_id}</Text>
        <Text style={styles.productName}>{item.product_name}</Text>
      </View>
      <TouchableOpacity 
        style={styles.sealButton}
        onPress={() => navigation.navigate('GenerateSeal', { order_id: item.order_id, product_name: item.product_name })}
      >
        <Text style={styles.sealButtonText}>Generate Seal</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Active Orders</Text>
      <FlatList
        data={orders}
        renderItem={renderItem}
        keyExtractor={(item) => item.order_id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  orderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 10,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  productName: {
    fontSize: 14,
    color: '#555',
  },
  sealButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  sealButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default SupplierOrdersScreen;

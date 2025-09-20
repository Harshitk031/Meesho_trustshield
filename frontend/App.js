import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ProductDetailScreen from './screens/ProductDetailScreen';
import SupplierOrdersScreen from './screens/SupplierOrdersScreen';
import GenerateSealScreen from './screens/GenerateSealScreen';
import CustomerOrdersScreen from './screens/CustomerOrdersScreen';
import ReturnInitiationScreen from './screens/ReturnInitiationScreen';
import VerificationResultScreen from './screens/VerificationResultScreen';
import { View, Text, TouchableOpacity } from 'react-native';

const Stack = createNativeStackNavigator();

// A root component to select which flow to show
const AppSelector = ({ navigation }) => {
  // For the demo, we can have simple buttons to navigate to each flow's entry point.
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <TouchableOpacity style={{ margin: 10, padding: 10, backgroundColor: '#ddd' }} onPress={() => navigation.navigate('ProductDetail')}>
        <Text>Pillar 1: Praman Badge</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{ margin: 10, padding: 10, backgroundColor: '#ddd' }} onPress={() => navigation.navigate('SupplierOrders')}>
        <Text>Pillar 2: Supplier Flow</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{ margin: 10, padding: 10, backgroundColor: '#ddd' }} onPress={() => navigation.navigate('CustomerOrders')}>
        <Text>Pillar 2: Customer Flow</Text>
      </TouchableOpacity>
    </View>
  );
};


const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="AppSelector">
        <Stack.Screen name="AppSelector" component={AppSelector} options={{ title: 'Select Demo Flow' }} />
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Product Details' }} />
        <Stack.Screen name="SupplierOrders" component={SupplierOrdersScreen} options={{ title: 'Supplier Orders' }} />
        <Stack.Screen name="GenerateSeal" component={GenerateSealScreen} options={{ title: 'Generate Seal' }} />
        <Stack.Screen name="CustomerOrders" component={CustomerOrdersScreen} options={{ title: 'My Orders' }} />
        <Stack.Screen name="ReturnInitiation" component={ReturnInitiationScreen} options={{ title: 'Initiate Return' }} />
        <Stack.Screen name="VerificationResult" component={VerificationResultScreen} options={{ title: 'Verification Result' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;

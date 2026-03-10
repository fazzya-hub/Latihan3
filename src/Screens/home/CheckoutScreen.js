import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const CheckoutScreen = ({ route, navigation }) => {
  const { product } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout</Text>
      {product && <Text>Produk: {product.name}</Text>}
      <Button title="Kembali" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
});

export default CheckoutScreen;
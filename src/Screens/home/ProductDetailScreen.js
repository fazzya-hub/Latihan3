import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ProductDetailScreen = ({ route, navigation }) => {
  const { product } = route.params || {};

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Tidak ada data produk.</Text>
      </View>
    );
  }

  const goToCheckout = () => {
    navigation.navigate('Checkout', { product });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{product.name}</Text>
      <Text>Harga: Rp {product.price}</Text>
      <Button title="Checkout" onPress={goToCheckout} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
});

export default ProductDetailScreen;
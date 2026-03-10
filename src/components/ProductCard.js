import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from
'react-native';
const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; // 2 kolom dengan padding
const formatPrice = (price) =>
 'Rp ' + price.toLocaleString('id-ID');
const ProductCard = ({ product, onPress }) => (
 <TouchableOpacity
 style={styles.card}
 onPress={() => onPress?.(product)}
 activeOpacity={0.9}
 >
 {/* Product Image */}
 <View style={styles.imageContainer}>
 <Image
 source={{ uri:'https://tse1.mm.bing.net/th/id/OIP._7JMNJG-hRq_qXZe2kuxwwHaE5?pid=Api&P=0&h=180'}}
 style={styles.image}
 resizeMode='cover'
 />
 {product.badge && (
 <View style={styles.badge}>
 <Text style={styles.badgeText}>{product.badge}</Text>
 </View>
 )}
 </View>
 {/* Product Info */}
 <View style={styles.info}>
 <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
 <Text style={styles.price}>{formatPrice(product.price)}</Text>
 <View style={styles.meta}>
 <Text style={styles.rating}>{product.rating}</Text>
 <Text style={styles.sold}>{product.sold} terjual</Text>
 </View>
 </View>
 </TouchableOpacity>
);
const styles = StyleSheet.create({
 card: {
 width: CARD_WIDTH,
 backgroundColor: '#fff',
 borderRadius: 12,
 overflow: 'hidden',
 elevation: 3,
 shadowColor: '#000',
 shadowOffset: { width: 0, height: 1 },
 shadowOpacity: 0.1,
 shadowRadius: 3,
 },
 imageContainer: { position: 'relative' },
 image: { width: '100%', height: 140 },
 badge: {
 position: 'absolute', top: 8, left: 8,
 backgroundColor: '#FF5252', borderRadius: 6,
 paddingHorizontal: 8, paddingVertical: 3,
 },
 badgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
 info: { padding: 10 },
 name: { fontSize: 13, fontWeight: '600', color: '#1a1a1a', lineHeight: 18 },
 price: { fontSize: 15, fontWeight: '700', color: '#2196F3', marginTop: 4 },
 meta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
 rating: { fontSize: 12, color: '#FF9800' },
 sold: { fontSize: 11, color: '#999' },
});
export default ProductCard;
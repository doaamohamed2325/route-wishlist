import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { BLUE, DARK } from '../../core/config';
import { Product } from '../../domain/Product';

type Props = {
  product: Product;
  busy: boolean;
  onRemove: () => void;
  onAdd: () => void;
};

export default function WishlistCard({ product, busy, onRemove, onAdd }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.info}>
        <View style={styles.row}>
          <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
          <Pressable style={styles.heart} onPress={onRemove} accessibilityLabel="Remove">
            <Ionicons name="heart" size={20} color={BLUE} />
          </Pressable>
        </View>
        <View style={styles.row}>
          <View style={styles.prices}>
            <Text style={styles.price}>EGP {product.price}</Text>
            {product.oldPrice && <Text style={styles.oldPrice}>EGP {product.oldPrice}</Text>}
          </View>
          <Pressable style={styles.button} onPress={onAdd} disabled={busy}>
            <Text style={styles.buttonText}>{busy ? 'Adding...' : 'Add to Cart'}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', height: 113, borderWidth: 1, borderColor: '#B0C3DA', borderRadius: 15, marginBottom: 24, overflow: 'hidden' },
  image: { width: 120, height: '100%' },
  info: { flex: 1, padding: 8, justifyContent: 'space-between' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  title: { flex: 1, fontSize: 16, fontWeight: '600', color: DARK },
  heart: { width: 30, height: 30, borderRadius: 15, backgroundColor: 'white', alignItems: 'center', justifyContent: 'center', elevation: 3 },
  prices: { flex: 1 },
  price: { fontSize: 16, fontWeight: '600', color: DARK },
  oldPrice: { fontSize: 11, color: '#6D8CB4', textDecorationLine: 'line-through' },
  button: { backgroundColor: BLUE, borderRadius: 15, paddingHorizontal: 12, paddingVertical: 9 },
  buttonText: { color: 'white', fontWeight: '500' },
});

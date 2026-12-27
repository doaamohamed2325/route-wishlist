import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BLUE } from '../core/config';
import WishlistCard from './components/WishlistCard';
import { useWishlist } from './useWishlist';

export default function WishlistScreen() {
  const { products, loading, error, busyId, load, remove, addToCart, addSamples } = useWishlist();
  const [search, setSearch] = useState('');
  const shown = products.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));

  const message = (text: string, label: string, action: () => void) => (
    <View style={styles.center}>
      <Text style={styles.message}>{text}</Text>
      <Pressable style={styles.button} onPress={action}>
        <Text style={styles.buttonText}>{label}</Text>
      </Pressable>
    </View>
  );

  const content = () => {
    if (loading) return <ActivityIndicator style={styles.center} size="large" color={BLUE} />;
    if (error) return message(error, 'Try again', load);
    if (products.length === 0) return message('Your wishlist is empty.', 'Add sample products', addSamples);
    return (
      <FlatList
        data={shown}
        keyExtractor={p => p.id}
        renderItem={({ item }) => (
          <WishlistCard
            product={item}
            busy={busyId === item.id}
            onRemove={() => remove(item.id)}
            onAdd={() => addToCart(item.id)}
          />
        )}
        ListEmptyComponent={<Text style={styles.message}>No matching products.</Text>}
        onRefresh={load}
        refreshing={false}
      />
    );
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={styles.body}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} resizeMode="contain" />
        <View style={styles.searchRow}>
          <View style={styles.search}>
            <Ionicons name="search" size={24} color={BLUE} />
            <TextInput style={styles.input} placeholder="what do you search for?" value={search} onChangeText={setSearch} />
          </View>
          <Ionicons name="cart-outline" size={28} color={BLUE} />
        </View>
        {content()}
      </View>

      <View style={styles.tabBar}>
        <Ionicons name="home-outline" size={24} color="white" />
        <Ionicons name="grid-outline" size={24} color="white" />
        <View style={styles.activeTab}>
          <Ionicons name="heart-outline" size={24} color={BLUE} />
        </View>
        <Ionicons name="person-outline" size={24} color="white" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: 'white' },
  body: { flex: 1, paddingHorizontal: 16 },
  logo: { width: 68, height: 24, tintColor: BLUE, marginVertical: 8 },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 20, marginBottom: 24 },
  search: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, height: 50, borderWidth: 1, borderColor: BLUE, borderRadius: 25, paddingHorizontal: 18 },
  input: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  message: { textAlign: 'center', color: '#444', fontSize: 16 },
  button: { backgroundColor: BLUE, borderRadius: 15, paddingHorizontal: 20, paddingVertical: 12 },
  buttonText: { color: 'white', fontWeight: '600' },
  tabBar: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', height: 56, backgroundColor: BLUE, borderTopLeftRadius: 15, borderTopRightRadius: 15 },
  activeTab: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'white', alignItems: 'center', justifyContent: 'center' },
});

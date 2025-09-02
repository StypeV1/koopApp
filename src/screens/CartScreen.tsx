import React from 'react';
import { View, Text, Pressable, FlatList } from 'react-native';
import TopBar from '../components/TopBar';
import { useAppTheme } from '../theme/ThemeProvider';
import { useCart } from '../context/CartProvider';

export default function CartScreen() {
  const { theme } = useAppTheme();
  const { items, inc, dec, remove, totalPrice } = useCart();
  const data = Object.values(items);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <TopBar title="Sepet" />
      <FlatList
        contentContainerStyle={{ padding: theme.spacing(2), gap: theme.spacing(2) as any }}
        data={data}
        keyExtractor={(it) => it.product.id}
        ListEmptyComponent={() => (
          <Text style={{ color: theme.colors.subtext }}>Sepetiniz boş.</Text>
        )}
        renderItem={({ item }) => (
          <View style={{
            backgroundColor: theme.colors.card,
            borderRadius: theme.radius.md,
            borderWidth: 1,
            borderColor: theme.colors.border,
            padding: theme.spacing(2)
          }}>
            <Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: '600' }}>
              {item.product.name}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
              <Text style={{ color: theme.colors.subtext }}>
                {item.product.price.toFixed(0)} TL
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Pressable onPress={() => dec(item.product.id)} style={{ paddingHorizontal: 10, paddingVertical: 6, borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radius.sm }}>
                  <Text style={{ color: theme.colors.text }}>−</Text>
                </Pressable>
                <Text style={{ color: theme.colors.text, marginHorizontal: 10 }}>{item.qty}</Text>
                <Pressable onPress={() => inc(item.product.id)} style={{ paddingHorizontal: 10, paddingVertical: 6, borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radius.sm }}>
                  <Text style={{ color: theme.colors.text }}>+</Text>
                </Pressable>
                <Pressable onPress={() => remove(item.product.id)} style={{ paddingHorizontal: 10, paddingVertical: 6, marginLeft: 10, borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radius.sm }}>
                  <Text style={{ color: theme.colors.text }}>🗑️</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
        ListFooterComponent={() =>
          data.length > 0 ? (
            <View style={{ marginTop: theme.spacing(2) }}>
              <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: '700' }}>
                Toplam: {totalPrice.toFixed(0)} TL
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}

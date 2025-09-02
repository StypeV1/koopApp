import React from 'react';
import { View, Text, Pressable, PressableStateCallbackType } from 'react-native';
import { Product } from '../domain/models';
import { useAppTheme } from '../theme/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartProvider';


export default function ProductCard({ item }: { item: Product }) {
const { theme } = useAppTheme();
const nav = useNavigation<any>();
const { add } = useCart();


const styleFromState = (state: PressableStateCallbackType) => {
// RN tiplerinde 'hovered' her zaman tanımlı olmayabilir; güvenli okuma:
const anyState = state as unknown as { hovered?: boolean };
const isHovered = anyState?.hovered === true;
return {
backgroundColor: isHovered ? theme.colors.surface : theme.colors.card,
padding: theme.spacing(2),
borderRadius: theme.radius.md,
borderWidth: 1,
borderColor: theme.colors.border,
marginBottom: theme.spacing(2),
} as const;
};


return (
<Pressable onPress={() => nav.navigate('ProductDetail', { id: item.id })} style={styleFromState}>
<Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: '600' }}>{item.name}</Text>
<Text style={{ color: theme.colors.subtext, marginTop: 4 }}>{item.description || '—'}</Text>
<View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: theme.spacing(1), alignItems: 'center' }}>
<Text style={{ color: theme.colors.text }}>{item.unit}</Text>
<View style={{ flexDirection: 'row', alignItems: 'center' }}>
<Text style={{ color: theme.colors.primary, fontWeight: '700', marginRight: 12 }}>{item.price.toFixed(0)} TL</Text>
<Pressable onPress={() => add(item)} style={{ backgroundColor: theme.colors.primary, paddingVertical: 8, paddingHorizontal: 12, borderRadius: theme.radius.sm }}>
<Text style={{ color: '#fff', fontWeight: '700' }}>Sepete Ekle</Text>
</Pressable>
</View>
</View>
</Pressable>
);
}
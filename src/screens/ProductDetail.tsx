import React from 'react';
import { View, Text, Pressable } from 'react-native';
import TopBar from '../components/TopBar';
import { useAppTheme } from '../theme/ThemeProvider';
import { useRoute } from '@react-navigation/native';
import { useServices } from '../services/ServiceProvider';
import { Product } from '../domain/models';
import { useCart } from '../context/CartProvider';


export default function ProductDetail() {
const { params } = useRoute<any>();
const { theme } = useAppTheme();
const { brandService } = useServices();
const { add } = useCart();
const [product, setProduct] = React.useState<Product | null>(null);


React.useEffect(() => {
brandService.getProducts().then(list => setProduct(list.find(p => p.id === params?.id) || null));
}, [brandService, params?.id]);


if (!product) {
return (
<View style={{ flex: 1, backgroundColor: theme.colors.background }}>
<TopBar title="Ürün Detayı" />
<View style={{ padding: theme.spacing(2) }}>
<Text style={{ color: theme.colors.subtext }}>Yükleniyor...</Text>
</View>
</View>
);
}


return (
<View style={{ flex: 1, backgroundColor: theme.colors.background }}>
<TopBar title={product.name} />
<View style={{ padding: theme.spacing(2) }}>
<Text style={{ color: theme.colors.text, fontSize: 20, fontWeight: '700' }}>{product.name}</Text>
<Text style={{ color: theme.colors.subtext, marginTop: 6 }}>{product.description}</Text>
<Text style={{ color: theme.colors.text, marginTop: 10 }}>{product.unit}</Text>
<Text style={{ color: theme.colors.primary, fontWeight: '800', marginTop: 6 }}>{product.price.toFixed(0)} TL</Text>
<Pressable onPress={() => add(product)} style={{ backgroundColor: theme.colors.primary, paddingVertical: 12, paddingHorizontal: 16, borderRadius: theme.radius.sm, marginTop: theme.spacing(2) }}>
<Text style={{ color: '#fff', fontWeight: '700' }}>Sepete Ekle</Text>
</Pressable>
</View>
</View>
);
}


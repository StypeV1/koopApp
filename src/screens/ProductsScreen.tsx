import React from 'react';
import { View, FlatList } from 'react-native';
import TopBar from '../components/TopBar';
import { useAppTheme } from '../theme/ThemeProvider';
import { useServices } from '../services/ServiceProvider';
import ProductCard from '../components/ProductCard';
import { Product } from '../domain/models';
import SearchBar from '../components/SearchBar';


export default function ProductsScreen() {
const { theme } = useAppTheme();
const { brandService } = useServices();
const [items, setItems] = React.useState<Product[]>([]);
const [q, setQ] = React.useState('');


React.useEffect(() => {
brandService.getProducts().then(setItems);
}, [brandService]);


const filtered = React.useMemo(() => {
const s = q.trim().toLowerCase();
if (!s) return items;
return items.filter(it => it.name.toLowerCase().includes(s) || it.description?.toLowerCase().includes(s));
}, [q, items]);


return (
<View style={{ flex: 1, backgroundColor: theme.colors.background }}>
<TopBar title="Ürünler" />
<SearchBar value={q} onChange={setQ} placeholder="Ürün ara..." />
<FlatList
contentContainerStyle={{ padding: theme.spacing(2) }}
data={filtered}
keyExtractor={(it) => it.id}
renderItem={({ item }) => <ProductCard item={item} />}
/>
</View>
);
}
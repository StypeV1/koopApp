import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import TopBar from '../components/TopBar';
import { useAppTheme } from '../theme/ThemeProvider';
import { useServices } from '../services/ServiceProvider';


export default function HomeScreen() {
const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
const { theme } = useAppTheme();
const { brandService } = useServices();


const [company, setCompany] = React.useState<{ name: string; tagline: string } | null>(null);
React.useEffect(() => {
brandService.getCompanyInfo().then((info) => setCompany({ name: info.name, tagline: info.tagline }));
}, [brandService]);


return (
<View style={{ flex: 1, backgroundColor: theme.colors.background }}>
<TopBar title={company?.name || 'Kooperatif'} />


<View style={{ padding: theme.spacing(2) }}>
<Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: '600' }}>{company?.tagline || 'Adil ve Şeffaf Tedarik'}</Text>
<View style={{ flexDirection: 'row', marginTop: theme.spacing(2) }}>
<Pressable onPress={() => nav.navigate('Products')} style={{
backgroundColor: theme.colors.primary,
paddingVertical: theme.spacing(1.5),
paddingHorizontal: theme.spacing(2),
borderRadius: theme.radius.sm,
marginRight: theme.spacing(2)
}}>
<Text style={{ color: '#fff', fontWeight: '700' }}>Ürünler</Text>
</Pressable>
<Pressable onPress={() => nav.navigate('About')} style={{
backgroundColor: theme.colors.surface,
borderWidth: 1,
borderColor: theme.colors.border,
paddingVertical: theme.spacing(1.5),
paddingHorizontal: theme.spacing(2),
borderRadius: theme.radius.sm,
}}>
<Text style={{ color: theme.colors.text, fontWeight: '600' }}>Hakkımızda</Text>
</Pressable>
</View>
</View>
</View>
);
}
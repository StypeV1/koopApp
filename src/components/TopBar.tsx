import React from 'react';
import { View, Text, Pressable, Switch } from 'react-native';
import { useAppTheme } from '../theme/ThemeProvider';
import { useCart } from '../context/CartProvider';
import { useNavigation } from '@react-navigation/native';

export default function TopBar({ title }: { title: string }) {
  const { theme, mode, setMode } = useAppTheme();
  const { totalCount } = useCart();
  const nav = useNavigation<any>();
  const canBack = nav?.canGoBack?.() === true;

  return (
    <View style={{
      paddingHorizontal: theme.spacing(2),
      paddingVertical: theme.spacing(2),
      backgroundColor: theme.colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {canBack && (
          <Pressable onPress={() => nav.goBack()} style={{ marginRight: 8, padding: 8 }}>
            <Text style={{ color: theme.colors.text }}>←</Text>
          </Pressable>
        )}
        <Text style={{ color: theme.colors.text, fontSize: 20, fontWeight: '700' }}>{title}</Text>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Switch
          value={mode === 'dark'}
          onValueChange={(v) => setMode(v ? 'dark' : 'light')}
          trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
        />
        <Pressable
          onPress={() => nav.navigate('Cart')}
          style={{
            marginLeft: 12,
            paddingHorizontal: 10,
            paddingVertical: 6,
            borderRadius: 999,
            backgroundColor: theme.colors.card,
            borderWidth: 1,
            borderColor: theme.colors.border,
          }}>
          <Text style={{ color: theme.colors.text }}>🛒 {totalCount}</Text>
        </Pressable>
      </View>
    </View>
  );
}

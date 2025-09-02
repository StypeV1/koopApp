import React from 'react';
import { View, TextInput } from 'react-native';
import { useAppTheme } from '../theme/ThemeProvider';


export default function SearchBar({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
const { theme } = useAppTheme();
return (
<View style={{ paddingHorizontal: theme.spacing(2), paddingTop: theme.spacing(2) }}>
<TextInput
value={value}
onChangeText={onChange}
placeholder={placeholder}
placeholderTextColor={theme.colors.subtext}
style={{
backgroundColor: theme.colors.surface,
borderColor: theme.colors.border,
borderWidth: 1,
borderRadius: theme.radius.sm,
paddingHorizontal: 12,
paddingVertical: 10,
color: theme.colors.text,
}}
/>
</View>
);
}
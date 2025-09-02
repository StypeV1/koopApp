import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import TopBar from '../components/TopBar';
import { useAppTheme } from '../theme/ThemeProvider';
import { useServices } from '../services/ServiceProvider';

type CompanyInfoLocal = {
  mission: string;
  vision: string;
  address: string;
  phone: string;
  email: string;
};

export default function AboutScreen() {
  const { theme } = useAppTheme();
  const { brandService } = useServices();

  const [info, setInfo] = React.useState<CompanyInfoLocal>({
    mission: '',
    vision: '',
    address: '',
    phone: '',
    email: '',
  });

  React.useEffect(() => {
    let mounted = true;
    brandService
      .getCompanyInfo()
      .then((ci) => {
        if (!mounted) return;
        setInfo({
          mission: ci.mission,
          vision: ci.vision,
          address: ci.address,
          phone: ci.phone,
          email: ci.email,
        });
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [brandService]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <TopBar title="Hakkımızda" />
      <ScrollView contentContainerStyle={{ padding: theme.spacing(2) }}>
        <Section title="Misyon" text={info.mission} />
        <Section title="Vizyon" text={info.vision} />
        <Section
          title="İletişim"
          text={`${info.address}\n${info.phone}\n${info.email}`}
        />
      </ScrollView>
    </View>
  );
}

function Section({ title, text }: { title: string; text: string }) {
  const { theme } = useAppTheme();
  return (
    <View
      style={{
        backgroundColor: theme.colors.card,
        borderRadius: theme.radius.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
        padding: theme.spacing(2),
        marginBottom: theme.spacing(2),
      }}
    >
      <Text
        style={{ color: theme.colors.text, fontSize: 16, fontWeight: '700' }}
      >
        {title}
      </Text>
      <Text style={{ color: theme.colors.subtext, lineHeight: 22 }}>
        {text}
      </Text>
    </View>
  );
}

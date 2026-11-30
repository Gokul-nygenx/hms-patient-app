import { Link, type Href } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface QuickLink {
  label: string;
  href: Href;
}

interface ModuleScreenShellProps {
  title: string;
  subtitle: string;
  badge?: string;
  links?: QuickLink[];
}

export function ModuleScreenShell({
  title,
  subtitle,
  badge = 'Patient Module',
  links = [],
}: ModuleScreenShellProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.badge}>{badge}</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>

        {links.length > 0 && (
          <View style={styles.linksSection}>
            <Text style={styles.sectionHeading}>Quick Navigation</Text>
            <View style={styles.linksGrid}>
              {links.map((item) => (
                <Link key={String(item.href)} href={item.href} asChild>
                  <Pressable style={({ pressed }) => [styles.linkCard, pressed && styles.pressed]}>
                    <Text style={styles.linkLabel}>{item.label}</Text>
                  </Pressable>
                </Link>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    padding: 16,
    gap: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    fontSize: 12,
    fontWeight: '600',
    color: '#0369a1',
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
  },
  linksSection: {
    gap: 10,
  },
  sectionHeading: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  linksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  linkCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    minWidth: '47%',
    flexGrow: 1,
  },
  pressed: {
    opacity: 0.7,
  },
  linkLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
  },
});

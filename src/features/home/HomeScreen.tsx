import { StyleSheet, Text, View } from 'react-native';

import { colors, typography } from '@/lib/theme';

export function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>모햄</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bgDefault,
  },
  title: {
    ...typography.displayMedium,
    color: colors.textPrimary,
  },
});

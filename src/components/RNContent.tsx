import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useMountNotifier } from '@/hooks/useMountNotifier';

import { COLORS } from './constants';
import { type ContentProps } from './types';

export function RNContent({ count, onMounted }: ContentProps) {
  useMountNotifier(onMounted);
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {Array.from({ length: count }, (_, i) => (
        <View key={i} style={[styles.item, { backgroundColor: COLORS[i % COLORS.length] }]}>
          <Text style={styles.itemText}>{`Item ${i}`}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8, paddingVertical: 4 },
  item: {
    height: 60,
    marginHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: { color: '#FFFFFF', fontSize: 17, fontWeight: '600' },
});

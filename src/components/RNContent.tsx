import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useMountNotifier } from '@/hooks/useMountNotifier';

import {
  COLORS,
  CONTENT_VERTICAL_PADDING,
  ITEM_BORDER_RADIUS,
  ITEM_GAP,
  ITEM_HEIGHT,
  ITEM_HORIZONTAL_INSET,
  ITEM_TEXT_COLOR,
  ITEM_TEXT_FONT_SIZE,
} from './constants';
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
  container: { gap: ITEM_GAP, paddingVertical: CONTENT_VERTICAL_PADDING },
  item: {
    height: ITEM_HEIGHT,
    marginHorizontal: ITEM_HORIZONTAL_INSET,
    borderRadius: ITEM_BORDER_RADIUS,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: { color: ITEM_TEXT_COLOR, fontSize: ITEM_TEXT_FONT_SIZE, fontWeight: '600' },
});

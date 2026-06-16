import { Box, Column, Host, Text } from '@expo/ui/jetpack-compose';
import {
  background,
  clip,
  fillMaxSize,
  fillMaxWidth,
  height,
  padding,
  Shapes,
  verticalScroll,
} from '@expo/ui/jetpack-compose/modifiers';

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

export default function ExpoUIContent({ count, onMounted }: ContentProps) {
  useMountNotifier(onMounted);
  return (
    <Host style={{ flex: 1 }}>
      <Column
        verticalArrangement={{ spacedBy: ITEM_GAP }}
        modifiers={[
          fillMaxSize(),
          verticalScroll(),
          padding(0, CONTENT_VERTICAL_PADDING, 0, CONTENT_VERTICAL_PADDING),
        ]}>
        {Array.from({ length: count }, (_, i) => (
          <Box
            key={i}
            contentAlignment="center"
            modifiers={[
              fillMaxWidth(),
              padding(ITEM_HORIZONTAL_INSET, 0, ITEM_HORIZONTAL_INSET, 0),
              height(ITEM_HEIGHT),
              clip(Shapes.RoundedCorner(ITEM_BORDER_RADIUS)),
              background(COLORS[i % COLORS.length]),
            ]}>
            <Text color={ITEM_TEXT_COLOR} style={{ fontSize: ITEM_TEXT_FONT_SIZE, fontWeight: '600' }}>
              {`Item ${i}`}
            </Text>
          </Box>
        ))}
      </Column>
    </Host>
  );
}

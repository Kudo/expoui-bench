import { Host, ScrollView, Text, VStack, ZStack } from '@expo/ui/swift-ui';
import { background, font, foregroundStyle, frame, padding, shapes } from '@expo/ui/swift-ui/modifiers';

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
      <ScrollView>
        <VStack
          spacing={ITEM_GAP}
          modifiers={[
            frame({ maxWidth: Infinity, alignment: 'center' }),
            background('#E6F4FF'),
            padding({ vertical: CONTENT_VERTICAL_PADDING }),
          ]}>
          {Array.from({ length: count }, (_, i) => (
            <ZStack
              key={i}
              alignment="center"
              modifiers={[
                frame({ maxWidth: Infinity, alignment: 'center' }),
                frame({ height: ITEM_HEIGHT, alignment: 'center' }),
                background(
                  COLORS[i % COLORS.length],
                  shapes.roundedRectangle({ cornerRadius: ITEM_BORDER_RADIUS })
                ),
                padding({ horizontal: ITEM_HORIZONTAL_INSET }),
              ]}>
              <Text
                modifiers={[
                  foregroundStyle(ITEM_TEXT_COLOR),
                  font({ size: ITEM_TEXT_FONT_SIZE, weight: 'semibold' }),
                ]}>
                {`Item ${i}`}
              </Text>
            </ZStack>
          ))}
        </VStack>
      </ScrollView>
    </Host>
  );
}

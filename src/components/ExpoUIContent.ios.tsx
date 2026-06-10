import { Host, RoundedRectangle, ScrollView, Text, VStack, ZStack } from '@expo/ui/swift-ui';
import { font, foregroundStyle, frame, padding } from '@expo/ui/swift-ui/modifiers';

import { useMountNotifier } from '@/hooks/useMountNotifier';

import { COLORS } from './constants';
import { type ContentProps } from './types';

export default function ExpoUIContent({ count, onMounted }: ContentProps) {
  useMountNotifier(onMounted);
  return (
    <Host style={{ flex: 1 }}>
      <ScrollView>
        <VStack spacing={8}>
          {Array.from({ length: count }, (_, i) => (
            <ZStack key={i} modifiers={[frame({ height: 60 }), padding({ horizontal: 16 })]}>
              <RoundedRectangle
                cornerRadius={8}
                modifiers={[foregroundStyle(COLORS[i % COLORS.length])]}
              />
              <Text modifiers={[foregroundStyle('#FFFFFF'), font({ size: 17, weight: 'semibold' })]}>
                {`Item ${i}`}
              </Text>
            </ZStack>
          ))}
        </VStack>
      </ScrollView>
    </Host>
  );
}

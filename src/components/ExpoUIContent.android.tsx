import { Column, Host, Row, Text } from '@expo/ui/jetpack-compose';
import {
  background,
  fillMaxSize,
  fillMaxWidth,
  height,
  paddingAll,
  verticalScroll,
} from '@expo/ui/jetpack-compose/modifiers';

import { useMountNotifier } from '@/hooks/useMountNotifier';

import { COLORS } from './constants';
import { type ContentProps } from './types';

export default function ExpoUIContent({ count, onMounted }: ContentProps) {
  useMountNotifier(onMounted);
  return (
    <Host style={{ flex: 1 }}>
      <Column verticalArrangement={{ spacedBy: 8 }} modifiers={[fillMaxSize(), verticalScroll()]}>
        {Array.from({ length: count }, (_, i) => (
          <Row
            key={i}
            verticalAlignment="center"
            modifiers={[
              fillMaxWidth(),
              height(60),
              background(COLORS[i % COLORS.length]),
              paddingAll(8),
            ]}>
            <Text color="#FFFFFF" style={{ typography: 'titleMedium' }}>
              {`Item ${i}`}
            </Text>
          </Row>
        ))}
      </Column>
    </Host>
  );
}

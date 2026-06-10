import { Stack } from 'expo-router';
import * as React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useFpsCounter } from '@/hooks/useFpsCounter';

import ExpoUIContent from './ExpoUIContent';
import { RNContent } from './RNContent';
import { SegButton } from './SegButton';
import { ITEM_COUNTS } from './constants';
import { type Variant } from './types';

const PROFILING_NOTE = Platform.select({
  ios: 'expo-ui SwiftUI rendering continues after JS commit. For UI-thread FPS and memory, profile with Xcode Instruments on a physical device.',
  android:
    'expo-ui Compose rendering continues after JS commit. For UI-thread FPS and memory, profile with Android Studio Profiler on a physical device.',
  default: 'Run on iOS or Android to benchmark expo-ui native views against React Native.',
});

export default function BenchmarkScreen() {
  const [variant, setVariant] = React.useState<Variant>('expo-ui');
  const [count, setCount] = React.useState<number>(1000);
  const [remount, setRemount] = React.useState(0);
  const [mountMs, setMountMs] = React.useState<number | null>(null);
  const [mounted, setMounted] = React.useState(false);
  const fps = useFpsCounter();

  const mountKey = `${variant}-${count}-${remount}`;

  React.useEffect(() => {
    setMountMs(null);
  }, [mountKey]);

  const onMounted = React.useCallback((ms: number) => setMountMs(ms), []);

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ title: 'Benchmark: ScrollView' }} />
      <View style={styles.header}>
        <Text style={styles.metric}>
          {`JS mount: ${mountMs == null ? '…' : `${mountMs.toFixed(0)} ms`}   |   JS FPS: ${fps}`}
        </Text>
        <Text style={styles.note}>{PROFILING_NOTE}</Text>
        <View style={styles.row}>
          <SegButton label="expo-ui" active={variant === 'expo-ui'} onPress={() => setVariant('expo-ui')} />
          <SegButton label="RN" active={variant === 'rn'} onPress={() => setVariant('rn')} />
        </View>
        <View style={styles.row}>
          {ITEM_COUNTS.map((n) => (
            <SegButton key={n} label={String(n)} active={count === n} onPress={() => setCount(n)} />
          ))}
          <Pressable
            style={mounted ? styles.remountBtn : styles.mountBtn}
            onPress={() => (mounted ? setRemount((r) => r + 1) : setMounted(true))}>
            <Text style={styles.actionText}>{mounted ? 'Remount' : 'Mount'}</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.content} key={mountKey}>
        {!mounted ? (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>{`Press Mount to render ${count} items`}</Text>
          </View>
        ) : variant === 'expo-ui' ? (
          <ExpoUIContent count={count} onMounted={onMounted} />
        ) : (
          <RNContent count={count} onMounted={onMounted} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    padding: 12,
    gap: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#CCC',
    backgroundColor: '#F6F6F6',
  },
  content: { flex: 1 },
  metric: { fontSize: 14, fontWeight: '600', fontVariant: ['tabular-nums'] },
  note: { fontSize: 11, color: '#666' },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  mountBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#4096FF',
  },
  remountBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#333',
  },
  actionText: { color: '#FFF', fontSize: 13, fontWeight: '600' },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  placeholderText: { fontSize: 14, color: '#999', textAlign: 'center' },
});

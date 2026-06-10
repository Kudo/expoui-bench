import { StyleSheet, Text, View } from 'react-native';

import { type ContentProps } from './types';

/** Fallback for platforms without @expo/ui native views (e.g. web). */
export default function ExpoUIContent(_props: ContentProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>expo-ui native views are only available on iOS and Android.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  text: { fontSize: 14, color: '#999', textAlign: 'center' },
});

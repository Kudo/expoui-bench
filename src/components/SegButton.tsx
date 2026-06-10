import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';

type SegButtonProps = {
  label: string;
  active: boolean;
  onPress: () => void;
};

export function SegButton({ label, active, onPress }: SegButtonProps) {
  return (
    <Pressable onPress={onPress} style={[styles.button, active && styles.buttonActive] as ViewStyle[]}>
      <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#999',
    backgroundColor: '#FFF',
  },
  buttonActive: { backgroundColor: '#4096FF', borderColor: '#4096FF' },
  text: { fontSize: 13, color: '#333' },
  textActive: { color: '#FFF' },
});

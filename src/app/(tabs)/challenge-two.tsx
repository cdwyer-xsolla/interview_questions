import { Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function ChallengeTwoScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        style={[styles.button, styles.redButton]}
        onPress={() => {}}
      >
        <Text>Red Button</Text>
      </Pressable>
      <Pressable
        style={[styles.button, styles.blueButton]}
        onPress={() => {}}
      >
        <Text>Blue Button</Text>
      </Pressable>
      <Pressable
        style={[styles.button, styles.greenButton]}
        onPress={() => {}}
      >
        <Text>Green Button</Text>
      </Pressable>
      <Pressable
        style={[styles.button, styles.yellowButton]}
        onPress={() => {}}
      >
        <Text>Yellow Button</Text>
      </Pressable>
      <Pressable
        style={[styles.button, styles.purpleButton]}
        onPress={() => {}}
      >
        <Text>Purple Button</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    backgroundColor: 'lightgrey',
  },
  button: {
    height: 50,
    width: 100,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  redButton: {
    backgroundColor: 'red',
  },
  blueButton: {
    backgroundColor: 'blue',
  },
  greenButton: {
    backgroundColor: 'green',
  },
  yellowButton: {
    backgroundColor: 'yellow',
  },
  purpleButton: {
    backgroundColor: 'purple',
  },
});

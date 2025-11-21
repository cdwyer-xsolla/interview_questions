import { StyleSheet, Text, View } from "react-native";

const YellowModal = () => {
  return (
    <View style={styles.container}>
      <Text>Yellow Modal</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "yellow",
  },
});

export default YellowModal;


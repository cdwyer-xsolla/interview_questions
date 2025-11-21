import { StyleSheet, Text, View } from "react-native";

const GreenModal = () => {
  return (
    <View style={styles.container}>
      <Text>Green Modal</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "green",
  },
});

export default GreenModal;


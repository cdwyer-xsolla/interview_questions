import { StyleSheet, Text, View } from "react-native";

const PurpleModal = () => {
  return (
    <View style={styles.container}>
      <Text>Purple Modal</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "purple",
  },
});

export default PurpleModal;


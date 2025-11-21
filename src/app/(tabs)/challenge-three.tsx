import { City, useWeatherForCity } from "@/hooks/use-get-weather";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CartesianChart, Line } from "victory-native";

export default function ChallengeTwoScreen() {
  const weather = useWeatherForCity(City.NEW_YORK);
  return (
    <SafeAreaView style={styles.container}>
      <Text>New York</Text>
      <View style={styles.chartContainer}>
        <CartesianChart
          data={weather} // 👈 specify your data
          xKey="date" // 👈 specify data key for x-axis
          yKeys={["temperature"]} // 👈 specify data keys used for y-axis
        >
          {({ points }) => (
            <Line points={points.temperature} color="red" strokeWidth={3} />
          )}
        </CartesianChart>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    backgroundColor: 'lightgrey',
  },
  chartContainer: {
    width: "90%",
    maxWidth: 420,
    minHeight: 250,
    aspectRatio: 1.6,
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    elevation: 1,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  button: {
    height: 50,
    width: 100,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  redButton: {
    backgroundColor: "red",
  },
  blueButton: {
    backgroundColor: "blue",
  },
  greenButton: {
    backgroundColor: "green",
  },
  yellowButton: {
    backgroundColor: "yellow",
  },
  purpleButton: {
    backgroundColor: "purple",
  },
});

import { useGetImages } from "@/hooks/use-get-images";
import { Image } from "expo-image";
import { FlatList, StyleSheet } from "react-native";

export default function ChallengeOneScreen() {
  const images = useGetImages();
  return (
    <FlatList
      data={images} 
      renderItem={({ item }) => (
        <Image source={item.url} style={styles.image} />
      )}
      keyExtractor={(item) => item.id.toString()}
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "lightgrey",
    flex: 1,
  },
  contentContainer: {
    gap: 16,
    padding: 16,
  },
  image: {
    width: 200,
    height: 300,
  },
});

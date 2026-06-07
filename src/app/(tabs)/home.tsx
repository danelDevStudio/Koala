import { StyleSheet, Text, View, useWindowDimensions } from "react-native";

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const isSmall = width < 450;
  const sidebarSpace = isSmall ? 52 + 8 : 64 + 12;
  const paddingLeft = isSmall ? sidebarSpace + 12 : sidebarSpace + 30;

  return (
    <View style={[styles.container, { paddingLeft }]}>
      <Text style={styles.title}>Koala</Text>
      <Text style={styles.subtitle}>Your AI companion in the wild.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingRight: 20,
    justifyContent: "center",
  },

  title: {
    fontSize: 48,
    fontWeight: "600",
    color: "#0F172A",
    fontFamily: "HinaMincho_400Regular",
  },

  subtitle: {
    fontSize: 18,
    color: "#475569",
    marginTop: 8,
  },
});

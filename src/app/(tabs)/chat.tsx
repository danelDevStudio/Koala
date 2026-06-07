import { StyleSheet, Text, View, useWindowDimensions } from "react-native";

export default function Chat() {
  const { width } = useWindowDimensions();
  const isSmall = width < 450;
  const sidebarSpace = isSmall ? 52 + 8 : 64 + 12;
  const paddingLeft = isSmall ? sidebarSpace + 12 : sidebarSpace + 30;

  return (
    <View style={[styles.container, { paddingLeft }]}>
      <Text style={styles.title}>AI Assistant</Text>
      <View style={styles.placeholder}>
         <Text style={styles.placeholderText}>How can I help you today?</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingRight: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    color: "#0F172A",
    fontFamily: "HinaMincho_400Regular",
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: "#475569",
    fontSize: 16,
    fontStyle: 'italic',
  }
});

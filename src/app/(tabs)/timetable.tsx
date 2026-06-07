import { StyleSheet, Text, View, SafeAreaView, useWindowDimensions } from "react-native";

export default function Timetable() {
  const { width } = useWindowDimensions();
  const isSmall = width < 450;
  const sidebarSpace = isSmall ? 52 + 8 : 64 + 12;
  const paddingLeft = isSmall ? sidebarSpace + 12 : sidebarSpace + 30;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.container, { paddingLeft }]}>
        <Text style={styles.title}>Timetable</Text>
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>Your schedule will appear here.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingRight: 20,
    paddingTop: 40,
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
    color: "#64748B",
    fontSize: 16,
    fontStyle: 'italic',
  }
});

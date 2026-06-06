import { StyleSheet, Text, View } from "react-native";

export default function Timetable() {
  return (
    <View style={styles.container}>
      <Text>Timetable</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});

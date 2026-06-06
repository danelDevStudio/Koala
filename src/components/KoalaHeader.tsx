import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function Header() {
  const styles = StyleSheet.create({
    container: {
      height: 60,
      paddingHorizontal: 12,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: "#0F172A", // visible (on décorera après)
      borderRadius: 20,
      marginTop: 10,
      marginHorizontal: 12,
    },

    left: {
      flexDirection: "row",
      alignItems: "center",
    },

    title: {
      marginLeft: 8,
      fontSize: 18,
      fontWeight: "600",
      color: "white",
    },

    right: {
      flexDirection: "row",
      alignItems: "center",
    },

    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: "#2DD4BF",
      marginRight: 6,
    },

    status: {
      color: "#94A3B8",
      fontSize: 12,
    },
  });
  return (
    <View style={styles.container}>
      {/* LEFT SIDE */}
      <View style={styles.left}>
        <MaterialCommunityIcons name="paw" size={22} color="#2DD4BF" />
        <Text style={styles.title}>Koala</Text>
      </View>

      {/* RIGHT SIDE */}
      <View style={styles.right}>
        <View style={styles.dot} />
        <Text style={styles.status}>Online</Text>
      </View>
    </View>
  );
}

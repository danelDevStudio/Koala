import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View, SafeAreaView } from "react-native";
import { BlurView } from "expo-blur";

export default function Header() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.outerContainer}>
        <BlurView intensity={70} tint="light" style={styles.container}>
          {/* LEFT SIDE */}
          <View style={styles.left}>
            <MaterialCommunityIcons name="paw" size={22} color="#14B8A6" />
            <Text style={styles.title}>Koala</Text>
          </View>

          {/* RIGHT SIDE */}
          <View style={styles.right}>
            <View style={styles.dot} />
            <Text style={styles.status}>Online</Text>
          </View>
        </BlurView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: 'transparent',
  },
  outerContainer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 4,
  },
  container: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  title: {
    marginLeft: 8,
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
    fontFamily: "HinaMincho_400Regular",
  },

  right: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: 'rgba(255,255,255,0.5)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#10B981",
    marginRight: 6,
  },

  status: {
    color: "#475569",
    fontSize: 12,
    fontWeight: '600',
  },
});

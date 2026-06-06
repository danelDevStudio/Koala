import { BlurView } from "expo-blur";
import { Tabs } from "expo-router";


import AnimatedTabIcon from "@/components/AnimatedTabIcon";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#2DD4BF",
        tabBarInactiveTintColor: "#94A3B8",
        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 4,
        },
        headerShown: false,

        tabBarStyle: {
          position: "absolute",
          backgroundColor: "transparent",
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.2)",
          borderTopWidth: 0,
          bottom: 20,
          left: 20,
          right: 20,
          borderRadius: 35,
          overflow: "hidden",
          height: 60,

          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowOffset: { width: 0, height: 10 },
          shadowRadius: 20,

          elevation: 10, // Android shadow
          paddingTop: 4,
        },
        tabBarBackground: () => (
          <BlurView intensity={60} tint="light" style={{ flex: 1 }} />
        ),
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon
              name="home-outline"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon
              name="chatbubble-outline"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="timetable"
        options={{
          title: "Timetable",
          tabBarIcon: ({ color, focused }) => (
            <AnimatedTabIcon
              name="calendar-outline"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
    </Tabs>
  );
}

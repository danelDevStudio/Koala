import React, { useEffect } from "react";
import { View, StyleSheet, TouchableOpacity, useWindowDimensions } from "react-native";
import { BlurView } from "expo-blur";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const TAB_COUNT = 3; // Home, Chat, Timetable

export default function VerticalTabBar({ state, descriptors, navigation }: any) {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const isSmall = screenWidth < 450;
  const sidebarWidth = isSmall ? 52 : 64;
  const tabBarHeight = screenHeight * (isSmall ? 0.7 : 0.65);
  const tabItemHeight = (tabBarHeight - 80) / TAB_COUNT; // 80 is paddingVertical
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withSpring(state.index * tabItemHeight, {
      damping: 15,
      stiffness: 100,
    });
  }, [state.index, tabItemHeight]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <View style={[styles.container, { 
      top: (screenHeight - tabBarHeight) / 2, 
      height: tabBarHeight, 
      width: sidebarWidth,
      left: isSmall ? 8 : 12 
    }]}>
      <BlurView intensity={90} tint="light" style={styles.pill}>
        <View style={styles.tabContent}>
          {/* Shared Indicator */}
          <Animated.View style={[styles.indicator, indicatorStyle, { height: tabItemHeight }]} />

          {state.routes.map((route: any, index: number) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                activeOpacity={0.7}
                style={[styles.tabItem, { height: tabItemHeight }]}
              >
                <View style={styles.iconContainer}>
                  {options.tabBarIcon &&
                    options.tabBarIcon({
                      focused: isFocused,
                      color: isFocused ? "#14B8A6" : "#94A3B8",
                      size: isSmall ? 24 : 28,
                    })}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 12,
    zIndex: 1000,
  },
  pill: {
    flex: 1,
    borderRadius: 30,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },
  tabContent: {
    flex: 1,
    paddingVertical: 40,
    alignItems: "center",
    justifyContent: "space-between",
  },
  tabItem: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  indicator: {
    position: "absolute",
    left: 0,
    top: 40, // Match paddingVertical
    width: 4,
    backgroundColor: "#2DD4BF",
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },
});

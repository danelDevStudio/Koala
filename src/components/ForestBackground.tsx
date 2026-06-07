import React, { useEffect, useState, useMemo } from "react";
import { StyleSheet, View, ImageBackground, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";

const BACKGROUNDS = [
  require("../../assets/images/forest_bg.png"),
  require("../../assets/images/forest_bg_2.png"),
  require("../../assets/images/forest_bg_3.png"),
  require("../../assets/images/forest_bg_4.png"),
];

const ROTATION_INTERVAL = 5 * 60 * 1000; // 5 minutes

const Leaf = ({ delay }: { delay: number }) => {
  const { width, height } = useWindowDimensions();
  const translateY = useSharedValue(-50);
  const initialX = Math.random() * width;
  const translateX = useSharedValue(initialX);
  const rotate = useSharedValue(Math.random() * 360);
  const opacity = useSharedValue(0);

  useEffect(() => {
    // Reset position on dimension change to keep it "responsive"
    translateX.value = Math.random() * width;
    
    opacity.value = withDelay(delay, withTiming(0.4, { duration: 1000 }));

    translateY.value = withDelay(
      delay,
      withRepeat(
        withTiming(height + 50, {
          duration: 15000 + Math.random() * 10000,
          easing: Easing.linear,
        }),
        -1,
        false
      )
    );

    translateX.value = withDelay(
      delay,
      withRepeat(
        withTiming(translateX.value + (Math.random() - 0.5) * 150, {
          duration: 4000,
          easing: Easing.inOut(Easing.sin),
        }),
        -1,
        true
      )
    );

    rotate.value = withRepeat(
      withTiming(rotate.value + 360, {
        duration: 8000 + Math.random() * 8000,
        easing: Easing.linear,
      }),
      -1,
      false
    );
  }, [width, height, delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    position: "absolute",
    transform: [
      { translateY: translateY.value },
      { translateX: translateX.value },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  const leafSize = useMemo(() => 18 + Math.random() * 12, []);
  const colorShift = useMemo(() => ["#14B8A6", "#2DD4BF", "#0D9488", "#5EEAD4"][Math.floor(Math.random() * 4)], []);

  return (
    <Animated.View style={animatedStyle}>
      <Ionicons name="leaf" size={leafSize} color={colorShift} />
    </Animated.View>
  );
};

export default function ForestBackground({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [nextIdx, setNextIdx] = useState(1);
  const fadeAnim = useSharedValue(0);

  useEffect(() => {
    const interval = setInterval(() => {
      fadeAnim.value = withTiming(1, { duration: 3000 }, (finished) => {
        if (finished) {
          setCurrentIdx(nextIdx);
          setNextIdx((nextIdx + 1) % BACKGROUNDS.length);
          fadeAnim.value = 0;
        }
      });
    }, ROTATION_INTERVAL);

    return () => clearInterval(interval);
  }, [nextIdx]);

  const nextImageStyle = useAnimatedStyle(() => ({
    opacity: fadeAnim.value,
  }));

  return (
    <View style={styles.container}>
      {/* Base Image */}
      <ImageBackground
        source={BACKGROUNDS[currentIdx]}
        style={[StyleSheet.absoluteFill, { width, height }]}
        imageStyle={{ width, height }}
        resizeMode="cover"
      >
        {/* Next Image (Fading in) */}
        <Animated.View style={[StyleSheet.absoluteFill, nextImageStyle, { width, height }]}>
          <ImageBackground
            source={BACKGROUNDS[nextIdx]}
            style={StyleSheet.absoluteFill}
            imageStyle={{ width, height }}
            resizeMode="cover"
          />
        </Animated.View>

        <BlurView intensity={10} style={StyleSheet.absoluteFill} tint="light" />

        {/* Floating Leaves */}
        <Leaf delay={0} />
        <Leaf delay={2000} />
        <Leaf delay={4000} />
        <Leaf delay={6000} />
        <Leaf delay={8000} />
        <Leaf delay={10000} />
        <Leaf delay={12000} />
        <Leaf delay={14000} />
        <Leaf delay={16000} />
        <Leaf delay={18000} />

        <View style={styles.content}>{children}</View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6FBFA",
  },
  content: {
    flex: 1,
  },
});

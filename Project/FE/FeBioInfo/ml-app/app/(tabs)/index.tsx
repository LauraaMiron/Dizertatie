import { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { useRouter, Stack } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <>
      {/* STACK CONFIG */}
      <Stack>
        <Stack.Screen name="modal" options={{ presentation: "modal" }} />
      </Stack>

      <View style={styles.container}>
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            flex: 1,
          }}
        >
          {/* MENU */}
          <View style={styles.menu}>
            <Text style={styles.logo}>GeneApp</Text>
            <View style={styles.menuItems}>
              <Text style={styles.menuItem}>Home</Text>
              <Text style={styles.menuItem}>About</Text>
              <Text style={styles.menuItem}>Stats</Text>
            </View>
          </View>

          {/* HERO SECTION */}
          <View style={styles.hero}>
            <Text style={styles.title}>Enter Your Data</Text>
            <Text style={styles.subtitle}>
              Clean. Simple. Beautiful predictions.
            </Text>
          </View>

          {/* BUTTON */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                console.log("pressed");
                router.push("/infos");
              }}
            >
              <Text style={styles.buttonText}>+ Add Data</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5efe6",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  menu: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    fontSize: 22,
    color: "#7f1d1d",
    fontWeight: "700",
  },
  menuItems: {
    flexDirection: "row",
    gap: 15,
  },
  menuItem: {
    color: "#b91c1c",
    fontSize: 14,
  },

  hero: {
    marginTop: 40,
  },
  title: {
    fontSize: 36,
    color: "#7f1d1d",
    fontWeight: "600",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#a16207",
  },

  buttonContainer: {
    marginTop: 80,
    alignItems: "center",
  },
  button: {
    backgroundColor: "#b91c1c",
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 30,
    shadowColor: "#b91c1c",
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 1,
  },
});

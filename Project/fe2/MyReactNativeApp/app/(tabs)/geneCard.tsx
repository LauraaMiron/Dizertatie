import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

const genes = [
  { name: "BRCA1", info: "Breast & ovarian cancer risk gene." },
  { name: "TP53", info: "Controls cell division. Mutations → cancer." },
  { name: "CFTR", info: "Causes cystic fibrosis when mutated." },
  { name: "SCN1A", info: "Linked to epilepsy disorders." },
  { name: "FBN1", info: "Associated with Marfan syndrome." },
];

export default function GeneGame() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧬 Explore Genes</Text>

      <View style={styles.circleContainer}>
        {genes.map((gene, index) => (
          <GeneCircle
            key={index}
            gene={gene}
            isActive={activeIndex === index}
            onPress={() => setActiveIndex(index)}
            index={index}
          />
        ))}
      </View>

      {/* INFO PANEL */}
      {activeIndex !== null && (
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>
            {genes[activeIndex].name}
          </Text>
          <Text style={styles.infoText}>
            {genes[activeIndex].info}
          </Text>
        </View>
      )}
    </View>
  );
}

/* =========================
   🔥 CIRCLE COMPONENT
========================= */
function GeneCircle({ gene, isActive, onPress, index }: any) {
  const scale = useRef(new Animated.Value(1)).current;
  const float = useRef(new Animated.Value(0)).current;

  // 🔥 FLOATING ANIMATION (CRAZY EFFECT)
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 10,
          duration: 2000 + index * 200,
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 2000 + index * 200,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handlePress = () => {
    onPress();

    Animated.spring(scale, {
      toValue: 1.6,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scale, {
        toValue: 1.2,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <Animated.View
        style={[
          styles.circle,
          {
            transform: [
              { scale },
              { translateY: float }, // 🔥 floating
            ],
            backgroundColor: isActive ? "#b91c1c" : "#fde68a",

            // 🔥 glow effect
            shadowColor: "#b91c1c",
            shadowOpacity: isActive ? 0.8 : 0.2,
            shadowRadius: isActive ? 20 : 10,
          },
        ]}
      >
        <Text
          style={[
            styles.circleText,
            { color: isActive ? "white" : "#7f1d1d" },
          ]}
        >
          {gene.name}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

/* =========================
   🎨 STYLES
========================= */
const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    padding: 20,
    backgroundColor: "#f5efe6",
    borderRadius: 30,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#7f1d1d",
    marginBottom: 20,
    textAlign: "center",
  },

  circleContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 15,
  },

  circle: {
    width: 80,
    height: 80,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
  },

  circleText: {
    fontWeight: "800",
  },

  infoBox: {
    marginTop: 30,
    padding: 20,
    borderRadius: 20,
    backgroundColor: "#7f1d1d",
  },

  infoTitle: {
    color: "#fde68a",
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 10,
  },

  infoText: {
    color: "white",
    lineHeight: 22,
  },
});
import { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
  ImageBackground,
} from "react-native";

export default function HomeScreen() {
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

  const [form, setForm] = useState({
    protein_change: "",
    gene_symbol: "",
    gene_prior: "",
    gene_count: "",
    gene_rare: "",
    aa_pos: "",
    hydro_diff: "",
    vol_diff: "",
    charge_diff: "",
    pos_missing: "",
    aa_from: "",
    aa_to: "",
  });

  const [result, setResult] = useState<{ prediction?: string; probability?: number } | null>(null);

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
  };

  const predict = async () => {
    try {
      const res = await fetch("http://192.168.0.107:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.log(err);
    }
  };

  const renderInput = (placeholder: string, key: string) => (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#a8a29e"
      value={(form as any)[key]}
      onChangeText={(v) => handleChange(key, v)}
    />
  );

  return (
    <ImageBackground
 source={require("../../assets/images/8.jpg")}      style={styles.background}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <Text style={styles.title}>Enter Infos</Text>

          <View style={styles.card}>
            <Text style={styles.section}>Basic</Text>
            {renderInput("Protein Change", "protein_change")}
            {renderInput("Gene Symbol", "gene_symbol")}
          </View>

          <View style={styles.card}>
            <Text style={styles.section}>Gene</Text>
            {renderInput("Gene Prior", "gene_prior")}
            {renderInput("Gene Count", "gene_count")}
            {renderInput("Gene Rare", "gene_rare")}
          </View>

          <View style={styles.card}>
            <Text style={styles.section}>Variant</Text>
            {renderInput("AA Position", "aa_pos")}
            {renderInput("Hydro Diff", "hydro_diff")}
            {renderInput("Volume Diff", "vol_diff")}
            {renderInput("Charge Diff", "charge_diff")}
            {renderInput("Missing Position", "pos_missing")}
          </View>

          <View style={styles.card}>
            <Text style={styles.section}>Amino</Text>
            {renderInput("AA From", "aa_from")}
            {renderInput("AA To", "aa_to")}
          </View>

          <TouchableOpacity style={styles.button} onPress={predict}>
            <Text style={styles.buttonText}>Predict</Text>
          </TouchableOpacity>

          {result && (
            <View style={styles.result}>
              <Text style={styles.prediction}>{result.prediction}</Text>
              <Text style={styles.prob}>
                {(result.probability ?? 0 * 100).toFixed(2)}%
              </Text>
            </View>
          )}
        </Animated.View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: "rgba(245, 239, 230, 0.8)", // ușor transparent pentru a se vedea fundalul
  },
  title: {
    fontSize: 34,
    color: "#7f1d1d",
    textAlign: "center",
    marginBottom: 25,
    fontWeight: "600",
    letterSpacing: 1,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 18,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  section: {
    fontSize: 15,
    color: "#b91c1c",
    marginBottom: 10,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#faf7f2",
    color: "#444",
    padding: 10,
    marginBottom: 8,
    fontSize: 13,
    borderWidth: 1,
    borderColor: "#eee",
  },
  button: {
    backgroundColor: "#b91c1c",
    padding: 16,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#b91c1c",
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 1,
  },
  result: {
    marginTop: 20,
    backgroundColor: "#fff",
    padding: 20,
    alignItems: "center",
  },
  prediction: {
    color: "#b91c1c",
    fontSize: 20,
    fontWeight: "700",
  },
  prob: {
    color: "#555",
    marginTop: 5,
  },
});
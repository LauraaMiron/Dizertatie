import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Image,
  ScrollView,
  Modal, TextInput,Alert,ActivityIndicator
} from "react-native";
import { useRouter, Stack } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const [modalVisible, setModalVisible] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const API_URL = "http://localhost:8000";

  const resetFields = () => {
  setUsername("");
  setPassword("");
};
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    Alert.alert("Logged out", "You have been logged out");
  };

 const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Completează toate câmpurile");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (data.success) {
        setIsLoggedIn(true);
        setCurrentUser(data.user.username);
        setMessage("");
        setModalVisible(false);
        resetFields();
        Alert.alert("Success", `Welcome ${data.user.username}`);
      } else {
        setMessage("User not found, please sign up");
      }
    } catch (err) {
      Alert.alert("Error", "Server error");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Completează toate câmpurile");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (data.success) {
        Alert.alert("Success", "User created! Now login.");
        setMessage("");
        resetFields();
      } else {
        setMessage("Username already exists");
      }
    } catch {
      Alert.alert("Error", "Server error");
    } finally {
      setLoading(false);
    }
  };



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
          <ScrollView>
            {/* FIXED MENU */}
            <View style={styles.menu}>
              <Image
                source={require("../../assets/images/logo.png")}
                style={styles.logoImage}
              />
             <View style={styles.menuItems}>
  <TouchableOpacity onPress={() => router.push("/")}>
    <Text style={[styles.menuItem, styles.boldText]}>Home</Text>
  </TouchableOpacity>

  <TouchableOpacity onPress={() => router.push("/research")}>
    <Text style={[styles.menuItem, styles.boldText]}>Research</Text>
  </TouchableOpacity>

  <TouchableOpacity onPress={() => router.push("/about")}>
    <Text style={[styles.menuItem, styles.boldText]}>Catalogue</Text>
  </TouchableOpacity>

<TouchableOpacity onPress={() => setModalVisible(true)}>
  <Text style={[styles.menuItem, styles.boldText]}>
    {!isLoggedIn ? (
  <TouchableOpacity onPress={() => setModalVisible(true)}>
    <Text style={styles.menuItem}>Login</Text>
  </TouchableOpacity>
) : (
  <>
    <Text style={styles.userText}>Hi, {currentUser}</Text>

    <TouchableOpacity onPress={handleLogout}>
      <Text style={styles.logout}>Logout</Text>
    </TouchableOpacity>
  </>
)}
  </Text>
</TouchableOpacity>

</View>
            </View>

            {/* HERO IMAGE */}
            <View style={styles.heroImageContainer}>
              <Image
                source={require("../../assets/images/8.jpg")}
                style={styles.heroImage}
              />
            </View>

            {/* HERO SECTION */}
            <View style={styles.hero}>
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => router.push("/two")}
                >
                  <Text style={styles.buttonText}>+ Add Data</Text>
                </TouchableOpacity>
              </View>
            </View>

           {/* CARDS SECTION */}

<View style={styles.cardsContainer}>
  {/* CARD 1 - CRAZY DESIGN */}
<TouchableOpacity
  style={styles.crazyCard}
  onPress={() => router.push("/two")}
>
  {/* BACKGROUND IMAGE */}
  <Image
    source={require("../../assets/images/14.jpg")}
    style={styles.crazyImage}
  />

  {/* DARK OVERLAY */}
  <View style={styles.overlay} />

  {/* CONTENT */}
  <View style={styles.crazyContent}>
    <Text style={styles.crazyTitle}>Enter Your Data</Text>

    <Text style={styles.crazySubtitle}>
      Clean. Simple. Beautiful predictions.

From raw data to refined insights — experience a seamless journey from complexity to clarity. 

Add new data to unlock deeper understanding and discover patterns that truly matter. Explore our pages for richer context, meaningful analysis, and a clearer perspective on your results.

No need to second-guess or feel uncertain — PathoPredict is here to guide you with confidence, precision, and ease. Transform the way you see your data, and make smarter decisions every step of the way.

    </Text>

    <TouchableOpacity
      style={styles.crazyButton}
      onPress={() => router.push("/two")}
    >
      <Text style={styles.crazyButtonText}>+ Add Data</Text>
    </TouchableOpacity>
  </View>
</TouchableOpacity>

  {/* CARD 2 */}
<TouchableOpacity
  style={styles.bigCard}
  onPress={() => router.push("/two")}
>
  {/* LEFT SIDE */}
  <View style={styles.leftContent}>
    <Text style={styles.cardTitle}>Add to the Catalogue</Text>
    <Text style={styles.cardSubtitle}>
Contribute new biological data with ease and confidence, building a richer and more powerful foundation for analysis. Add new data to unlock deeper understanding and reveal patterns that truly matter.

Or simply keep all your data in one place — organized, easy to access, and seamlessly catalogued for future exploration and studies.
    </Text>

    <TouchableOpacity
      style={styles.cardButton}
      onPress={() => router.push("/two")}
    >
      <Text style={styles.buttonText}>+ Add</Text>
    </TouchableOpacity>
  </View>

  {/* RIGHT SIDE */}
  <Image
    source={require("../../assets/images/12.jpg")} 
    style={styles.cardImage}
  />
</TouchableOpacity>

  {/* CARD 3 */}
<TouchableOpacity
  style={styles.crazyCardAlt}
  onPress={() => console.log("Browse History Pressed")}
>
  {/* LEFT */}
  <View style={styles.leftSide}>
    <Text style={styles.crazyAltTitle}>Learn more</Text>
Learn more about Understanding Genetic Risk

Discover how even small variations in DNA can influence your health and shape biological outcomes. Explore how these genetic differences are identified, analyzed, and interpreted to provide meaningful insights.

Dive into the science behind genetic variants and learn how they contribute to risk prediction, helping you better understand the connections between data and real-world impact.

    <Text style={styles.crazyAltSubtitle}>
    </Text>

    <View style={styles.inlineButton}>
      <Text style={styles.inlineButtonText}>Browse →</Text>
    </View>
  </View>

  {/* RIGHT BADGE */}
 <View style={styles.rightBadge}>
  <Image
    source={require("../../assets/images/8.jpg")}
    style={styles.badgeImage}
  />
</View>
</TouchableOpacity>
</View>
          </ScrollView>
        </Animated.View>
      </View>



 <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text >Login / Sign Up</Text>

            <TextInput
              style={styles.input}
              placeholder="Username"
              value={username}
              onChangeText={setUsername}
            />

            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            {message ? <Text style={{ color: "red" }}>{message}</Text> : null}

            {loading ? (
                <ActivityIndicator />
              ) : (
                <>
                  <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Login</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.button} onPress={handleSignup}>
                    <Text style={styles.buttonText}>Sign Up</Text>
                  </TouchableOpacity>
                </>
              )}

            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
 input: { borderWidth: 1, padding: 10, marginBottom: 10 },

  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
userText: {
  color: "#7f1d1d",
  fontWeight: "600",
},

logout: {
  color: "red",
  fontWeight: "700",
},
  modalContainer: {
    backgroundColor: "white",
    padding: 20,
    width: "80%",
  },

  menu: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center", // totul centrat vertical
    paddingVertical: 4, // meniu mai mic
    backgroundColor: "#f5efe6",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  logoImage: {
    width: 100, // logo mai mic
    height: 50,
    borderRadius: 40
  },
  cardRow: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: "#fff3e0",
  padding: 20,
  borderRadius: 25,
  shadowColor: "#000",
  shadowOpacity: 0.1,
  shadowRadius: 10,
  elevation: 4,
},
bigCard: {
  flexDirection: "row",
  backgroundColor: "#fff3e0",
  overflow: "hidden",
  marginBottom: 30,
  height: 600, 
  shadowColor: "#000",
  shadowOpacity: 0.1,
  shadowRadius: 10,
  elevation: 5,
},
leftContent: {
  flex: 1,
  padding: 20,
  justifyContent: "space-between",
},

cardImage: {
  width: 800,
  height: "100%",
},
badgeImage : {
  width: 300,
  height: 300,
  borderRadius:20,
  marginRight:300
},
cardButton: {
  backgroundColor: "#b91c1c",
  paddingVertical: 10,
  paddingHorizontal: 20,
  borderRadius: 20,
  alignSelf: "flex-start",
},
cardTextContainer: {
  flex: 1,
},
crazyCardAlt: {
  flexDirection: "row",
  backgroundColor: "#b91c1c",
  padding: 20,
  marginBottom: 40,
  alignItems: "center",
  justifyContent: "space-between",

  shadowColor: "#000",
  shadowOpacity: 0.12,
  shadowRadius: 12,
  elevation: 6,
  height:600
},

leftSide: {
  flex: 1,
  paddingRight: 10,
},

crazyAltTitle: {
  fontSize: 22,
  fontWeight: "800",
  color: "#d95a5aff",
  marginBottom: 8,
},

crazyAltSubtitle: {
  fontSize: 14,
  color: "#fff3e0",
  marginBottom: 40,
},

inlineButton: {
  backgroundColor: "rgba(185, 28, 28, 0.1)",
  paddingVertical: 8,
  paddingHorizontal: 14,
  borderRadius: 20,
  alignSelf: "flex-start",
},

inlineButtonText: {
  color: "#b91c1c",
  fontWeight: "700",
},

rightBadge: {
  width: 300,
  height: 300,
  borderRadius: 20,
  backgroundColor: "#df5353ff",
  justifyContent: "center",
  alignItems: "center",

  transform: [{ rotate: "8deg" }], // 🔥 efect crazy
},

badgeText: {
  fontSize: 30,
},
cardIconContainer: {
  width: 45,
  height: 45,
  borderRadius: 50,
  backgroundColor: "#b91c1c",
  justifyContent: "center",
  alignItems: "center",
},

arrow: {
  color: "white",
  fontSize: 20,
  fontWeight: "700",
},
  menuItems: {
    flexDirection: "row",
    gap: 12, // puțin mai strâns
  },
  menuItem: {
    color: "#b91c1c",
    fontSize: 14,
  },
  boldText: {
    fontWeight: "700",
  },
crazyCard: {
  height: 600,
  overflow: "hidden",
  marginBottom: 40,
  shadowColor: "#000",
  shadowOpacity: 0.3,
  shadowRadius: 20,
  elevation: 10,
},

crazyImage: {
  position: "absolute",
  width: "100%",
  height: "100%",
},

overlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: "rgba(0,0,0,0.4)", // dark cinematic
},

crazyContent: {
  flex: 1,
  padding: 25,
  justifyContent: "space-between",
},

crazyTitle: {
  fontSize: 32,
  fontWeight: "800",
  color: "white",
},

crazySubtitle: {
  fontSize: 20,
  color: "#f5f5f5",
  lineHeight: 20,
  marginTop: 10,
},

crazyButton: {
  backgroundColor: "#a16207",
  paddingVertical: 12,
  paddingHorizontal: 25,
  borderRadius: 25,
  alignSelf: "flex-start",

  shadowColor: "#b91c1c",
  shadowOpacity: 0.5,
  shadowRadius: 10,
},

crazyButtonText: {
  color: "white",
  fontWeight: "700",
  fontSize: 16,
},
  heroImageContainer: {
    marginTop: 20,
    marginBottom: 40,
    alignItems: "center",
  },
  heroImage: {
    width: "100%",
    height: 600, // tripla înălțime
    borderRadius: 20,
  },

  hero: {
    marginBottom: 60,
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
    marginBottom: 20,
  },
  buttonContainer: {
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

  catalogueSection: {
    marginBottom: 80,
    alignItems: "center",
  },
  historySection: {
    marginBottom: 80,
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#7f1d1d",
    marginBottom: 15,
  },
  sectionButton: {
    backgroundColor: "#b91c1c",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
  },

  infoSection: {
    marginBottom: 120,
    backgroundColor: "#fff3e0",
    padding: 20,
    borderRadius: 20,
  },
  infoText: {
    color: "#7f1d1d",
    fontSize: 16,
    lineHeight: 24,
  },
  cardsContainer: {
  marginTop: -120, // 🔥 urcă peste imagine (efect ca în poză)
  marginBottom: 80,
  gap: 20
},

card: {
  backgroundColor: "#7f1d1d",
  padding: 25,
  shadowColor: "#000",
  shadowOpacity: 0.15,
  shadowRadius: 15,
  elevation: 5,
  height:600
},

cardTitle: {
  fontSize: 24,
  fontWeight: "700",
  color: "#7f1d1d"
},

cardSubtitle: {
  fontSize: 15,
  color: "#a16207",
  marginBottom: 300,
},
});
import { RootStackParamList } from "@/src/navigation/GameNavigation";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Screen = "Home" | "Game";

export const Button: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>("Home");
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const onSignIn = () => {
    navigation.navigate("game");
  };

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [scaleAnim]);

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />

      <LinearGradient colors={["#2D033B", "#810CA8"]} style={styles.container}>
        {currentScreen === "Home" ? (
          <View style={styles.centered}>
            <Image
              style={styles.logo}
              source={require("../../../assets/images/logo.png")}
              resizeMode="contain"
            />

            {/* BOUTON PRIMAIRE (DÉMARRER) */}
            <Animated.View
              style={{ transform: [{ scale: scaleAnim }], zIndex: 3 }}
            >
              <TouchableOpacity
                style={styles.buttonPrimary}
                onPress={() => onSignIn()}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonPrimaryText}>Démarrer</Text>
              </TouchableOpacity>
            </Animated.View>

            {/* NOUVEAU STYLE SECONDAIRE : OUTLINED CLEAN */}
            <TouchableOpacity
              style={styles.buttonSecondaryClean}
              onPress={() => console.log("Rejoindre")}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonSecondaryCleanText}>
                Rejoindre Salon
              </Text>
            </TouchableOpacity>

            {/* BOUTONS TERTIAIRES */}
            <View style={styles.tertiaryContainer}>
              <TouchableOpacity style={styles.buttonTertiary}>
                <Text style={styles.buttonTertiaryText}>Options</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.buttonTertiary}>
                <Text style={styles.buttonTertiaryText}>Boutique</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.centered}>
            <Text style={styles.gameText}>C'est l'heure de boire !</Text>
            <TouchableOpacity onPress={() => setCurrentScreen("Home")}>
              <Text style={styles.quitText}>Quitter</Text>
            </TouchableOpacity>
          </View>
        )}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  logo: {
    width: 300,
    height: 75,
    marginBottom: 50,
  },
  buttonPrimary: {
    backgroundColor: "#FFD700",
    paddingHorizontal: 50,
    paddingVertical: 20,
    borderRadius: 50,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
    marginTop: 20,
  },
  buttonPrimaryText: {
    color: "#2D033B",
    fontSize: 22,
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  // --- STYLE SECONDAIRE OUTLINED ---
  buttonSecondaryClean: {
    marginTop: 30,
    width: 280,
    paddingVertical: 18,
    borderRadius: 50, // Même arrondi que le jaune pour la cohérence
    borderWidth: 3,
    borderColor: "#FFFFFF", // Blanc pur pour trancher
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonSecondaryCleanText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  tertiaryContainer: {
    flexDirection: "row",
    marginTop: 40,
    gap: 15,
  },
  buttonTertiary: {
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 15,
    minWidth: 120,
    alignItems: "center",
  },
  buttonTertiaryText: {
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: 14,
    fontWeight: "600",
  },
  gameText: {
    color: "#FFF",
    fontSize: 24,
    textAlign: "center",
  },
  quitText: {
    marginTop: 20,
    color: "#FF4D4D",
    fontWeight: "bold",
  },
});

import * as Haptics from "expo-haptics"; // <--- IMPORT CRUCIAL
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef, useState } from "react";
import {
  Animated,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const MINI_GAMES = [
  "L'AVALEUR DE SHOTS",
  "VÉRITÉ TOXIQUE",
  "LA BOMBE LOOFA",
  "ROI DU SILENCE",
  "DISCO PANIC",
  "MYSTÈRE ACIDULÉ",
  "COURSE AU SAVON",
  "DERNIÈRE CHANCE",
];

export default function SelectionTester() {
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const [isSpinning, setIsSpinning] = useState(false);
  const winnerScale = useRef(new Animated.Value(1)).current;

  const runSelection = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setSelectedIndex(-1);
    winnerScale.setValue(1);

    let currentIdx = 0;
    let spins = 0;
    const totalSpins = 25 + Math.floor(Math.random() * 10);
    let currentDelay = 50;

    const tick = () => {
      setSelectedIndex(currentIdx);

      // --- EFFET HAPTIQUE ---
      // On déclenche une vibration légère à chaque changement
      Haptics.selectionAsync();

      currentIdx = (currentIdx + 1) % MINI_GAMES.length;
      spins++;

      // Ralentissement progressif
      if (spins > totalSpins * 0.7) {
        currentDelay += 50; // On ralentit encore plus pour bien sentir le "clic" haptique
      } else if (spins > totalSpins * 0.4) {
        currentDelay += 20;
      }

      if (spins < totalSpins) {
        setTimeout(tick, currentDelay);
      } else {
        setIsSpinning(false);

        // Vibration de VICTOIRE (plus forte)
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

        Animated.spring(winnerScale, {
          toValue: 1.15,
          friction: 3,
          tension: 100,
          useNativeDriver: true,
        }).start();
      }
    };

    tick();
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={["#2D033B", "#810CA8"]} style={styles.background}>
        <Text style={styles.title}>PROCHAIN JEU :</Text>

        <View style={styles.listContainer}>
          {MINI_GAMES.map((game, index) => {
            const isWinner = selectedIndex === index && !isSpinning;
            const isCurrent = selectedIndex === index;

            return (
              <Animated.View
                key={index}
                style={[
                  styles.item,
                  isCurrent && styles.itemActive,
                  isWinner && { transform: [{ scale: winnerScale }] },
                ]}
              >
                <Text
                  style={[styles.itemText, isCurrent && styles.itemTextActive]}
                >
                  {game}
                </Text>
                {isWinner && <Text style={{ fontSize: 20 }}>🎯</Text>}
              </Animated.View>
            );
          })}
        </View>

        <TouchableOpacity
          onPress={runSelection}
          disabled={isSpinning}
          style={[styles.mainButton, isSpinning && styles.buttonDisabled]}
        >
          <Text style={styles.buttonText}>
            {isSpinning ? "SÉLECTION..." : "LANCER LE DESTIN"}
          </Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1 },
  background: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#FAFF00",
    marginBottom: 20,
    textTransform: "uppercase",
  },
  listContainer: {
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 20,
    padding: 10,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.1)",
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginVertical: 4,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemActive: {
    backgroundColor: "#00F0FF",
    shadowColor: "#00F0FF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
  itemText: { color: "rgba(255,255,255,0.5)", fontSize: 16, fontWeight: "700" },
  itemTextActive: { color: "#000", fontWeight: "900" },
  mainButton: {
    marginTop: 40,
    backgroundColor: "#FF0099",
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: "#000",
  },
  buttonDisabled: { opacity: 0.5, backgroundColor: "#555" },
  buttonText: { color: "#FFF", fontSize: 20, fontWeight: "900" },
});

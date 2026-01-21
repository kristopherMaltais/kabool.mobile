import { SetupStackParamList } from "@/src/navigation/SetupNavigation";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Keyboard,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const CODE_LENGTH = 6;

export const Welcome = () => {
  const navigation = useNavigation<NavigationProp<SetupStackParamList>>();
  const [gameId, setGameId] = useState("");
  const inputRef = useRef<TextInput>(null);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.08,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // Clavier toujours ouvert
  useEffect(() => {
    const hideSub = Keyboard.addListener("keyboardDidHide", () => {
      inputRef.current?.focus();
    });

    inputRef.current?.focus();

    return () => hideSub.remove();
  }, []);

  const onCreate = () => {
    navigation.navigate("createGame");
  };

  const onJoin = () => {
    if (gameId.trim().length !== CODE_LENGTH) return;
    navigation.navigate("lobby");
  };

  // Génère les lettres + underscores
  const renderCodeInputs = () => {
    const letters = gameId.padEnd(CODE_LENGTH, "_").split("");
    return letters.map((char, index) => (
      <View key={index} style={styles.codeBox}>
        <Text style={styles.codeChar}>{char !== "_" ? char : " "}</Text>
        <View style={styles.underscore} />
      </View>
    ));
  };

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />

      <LinearGradient colors={["#2D033B", "#810CA8"]} style={styles.container}>
        {/* LOGO FIXE */}
        <View style={styles.logoContainer}>
          <Image
            source={require("../../../assets/images/logo2.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* BOUTON CREER UNE PARTIE FIXE */}
        <View style={styles.createButtonContainer}>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity
              style={styles.buttonPrimary}
              onPress={onCreate}
              activeOpacity={0.85}
            >
              <Text style={styles.buttonPrimaryText}>Create a Game</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>

        {/* GAME CODE + JOIN PARTY FIXE */}
        <View style={styles.joinContainer}>
          <View style={styles.centered}>
            <View style={styles.codeContainer}>
              <View style={styles.codeRow}>{renderCodeInputs()}</View>

              {/* TextInput invisible */}
              <TextInput
                ref={inputRef}
                value={gameId}
                onChangeText={(text) =>
                  setGameId(text.toUpperCase().slice(0, CODE_LENGTH))
                }
                keyboardType="numeric"
                autoCapitalize="characters"
                maxLength={CODE_LENGTH}
                style={styles.hiddenInput}
                autoFocus
              />

              {/* Join Party texte simple */}
              <TouchableOpacity
                onPress={onJoin}
                disabled={gameId.trim().length !== CODE_LENGTH}
              >
                <Text
                  style={[
                    styles.joinTextButton,
                    { opacity: gameId.trim().length === CODE_LENGTH ? 1 : 0.4 },
                  ]}
                >
                  Join Party
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },

  logoContainer: {
    alignItems: "center",
    marginTop: 100,
  },

  createButtonContainer: {
    alignItems: "center",
    marginTop: 30,
  },

  joinContainer: {
    paddingHorizontal: 25,
    marginTop: 20, // espace entre le bouton "Create a Game" et le code
  },

  centered: {
    alignItems: "center",
  },

  logo: {
    width: 300,
    height: 100,
    marginBottom: 20,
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
    marginBottom: 35,
  },

  buttonPrimaryText: {
    color: "#2D033B",
    fontSize: 20,
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  codeContainer: {
    width: "100%",
    maxWidth: 320,
    alignItems: "center",
  },

  codeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
    width: "100%",
  },

  codeBox: {
    alignItems: "center",
    width: 40,
  },

  codeChar: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFF",
    textAlign: "center",
    marginBottom: 6,
  },

  underscore: {
    height: 2,
    backgroundColor: "rgba(255,255,255,0.5)",
    width: "100%",
  },

  hiddenInput: {
    position: "absolute",
    opacity: 0,
  },

  joinTextButton: {
    color: "#FFD700",
    fontWeight: "bold",
    fontSize: 16,
    textTransform: "uppercase",
    marginTop: 10,
  },
});

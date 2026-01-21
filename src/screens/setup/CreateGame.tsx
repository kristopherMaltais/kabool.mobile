import { RootStackParamList } from "@/src/navigation/GameNavigation";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, useState } from "react";
import {
  Image,
  Keyboard,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

export const CreateGame = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [value, setValue] = useState("");
  const inputRef = useRef<TextInput>(null);

  // Garde le clavier ouvert en permanence
  useEffect(() => {
    const keepFocus = () => {
      inputRef.current?.focus();
    };

    // Focus initial
    keepFocus();

    // Si l'utilisateur essaie de fermer le clavier, on le force à se réouvrir
    const hideSub = Keyboard.addListener("keyboardDidHide", () => {
      keepFocus();
    });

    return () => hideSub.remove();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />

      <LinearGradient colors={["#2D033B", "#810CA8"]} style={styles.container}>
        {/* LOGO EN HAUT */}
        <View style={styles.logoContainer}>
          <Image
            source={require("../../../assets/images/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* INPUT INVISIBLE POUR GARDER LE CLAVIER ACTIF */}
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={setValue}
          style={styles.hiddenInput}
          autoFocus
          disableFullscreenUI={true} // Évite le plein écran sur Android
        />

        {/* C'est ici que tu ajouteras le reste de ton contenu plus tard */}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logoContainer: {
    alignItems: "center",
    marginTop: 80, // Ajuste selon ton goût
  },
  logo: {
    width: 200, // Un peu plus petit pour le lobby si nécessaire
    height: 60,
  },
  hiddenInput: {
    position: "absolute",
    opacity: 0,
    width: 0,
    height: 0,
  },
});

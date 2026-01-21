import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  Image,
  LayoutAnimation,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
} from "react-native";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const COLORS = {
  purpleDark: "#2D033B",
  purpleLight: "#810CA8",
  gold: "#FFD700",
  silver: "#C0C0C0",
  bronze: "#CD7F32",
  green: "#3DFFA3",
  white: "#FFFFFF",
  black: "#000000",
};

// Remplace les chemins par tes vrais assets
const INITIAL_DATA = [
  {
    id: "1",
    name: "Grosse Pieuvre",
    score: 450,
    newPoints: 20,
    avatar: { uri: "https://api.dicebear.com/7.x/avataaars/svg?seed=Octopus" },
  },
  {
    id: "2",
    name: "Le Roi du Shot",
    score: 440,
    newPoints: 10,
    avatar: { uri: "https://api.dicebear.com/7.x/avataaars/svg?seed=King" },
  },
  {
    id: "3",
    name: "Petite Nature",
    score: 430,
    newPoints: 5,
    avatar: { uri: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nature" },
  },
  {
    id: "4",
    name: "Capitaine Rhum",
    score: 390,
    newPoints: 95,
    avatar: { uri: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pirate" },
  },
  {
    id: "5",
    name: "Anonyme",
    score: 200,
    newPoints: 30,
    avatar: { uri: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anon" },
  },
  {
    id: "6",
    name: "Yolo",
    score: 150,
    newPoints: 60,
    avatar: { uri: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yolo" },
  },
];

const ScoreScreen = () => {
  const [players, setPlayers] = useState([...INITIAL_DATA]);
  const [isCounting, setIsCounting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => startCountingSequence(), 1000);
    return () => clearTimeout(timer);
  }, []);

  const startCountingSequence = () => {
    setIsCounting(true);
    let frame = 0;
    const totalFrames = 40;

    const interval = setInterval(() => {
      frame++;

      if (Platform.OS !== "web") {
        Haptics.selectionAsync();
      }

      setPlayers((prev) =>
        prev.map((p) => {
          if (p.newPoints <= 0) return p;
          const add = Math.ceil(p.newPoints / (totalFrames - frame + 1));
          return {
            ...p,
            score: p.score + add,
            newPoints: p.newPoints - add,
          };
        })
      );

      if (frame >= totalFrames) {
        clearInterval(interval);
        setIsCounting(false);
        if (Platform.OS !== "web") {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }
        setTimeout(() => triggerFinalSort(), 800);
      }
    }, 60);
  };

  const triggerFinalSort = () => {
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }

    LayoutAnimation.configureNext({
      duration: 800,
      update: { type: LayoutAnimation.Types.spring, springDamping: 0.6 },
    });

    setPlayers((prev) => [...prev].sort((a, b) => b.score - a.score));
  };

  const first = players[0];
  const second = players[1];
  const third = players[2];
  const others = players.slice(3);

  return (
    <LinearGradient
      colors={[COLORS.purpleDark, COLORS.purpleLight]}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.headerTitle}>RÉSULTATS</Text>

        {/* LE PODIUM AVEC IMAGES */}
        <View style={styles.podiumWrapper}>
          {[second, first, third].map((player, i) => {
            const displayRank = [2, 1, 3][i];
            const isFirst = displayRank === 1;
            const rankColor = isFirst
              ? COLORS.gold
              : displayRank === 2
              ? COLORS.silver
              : COLORS.bronze;
            const avatarSize = isFirst ? 110 : 85;

            return (
              <View key={player.id} style={styles.podiumColumn}>
                <View style={styles.avatarWrapper}>
                  {isFirst && <Text style={styles.crown}>👑</Text>}
                  <View
                    style={[
                      styles.avatarCircle,
                      {
                        width: avatarSize,
                        height: avatarSize,
                        borderRadius: avatarSize / 2,
                        borderColor: rankColor,
                      },
                    ]}
                  >
                    <Image source={player.avatar} style={styles.avatarImg} />
                  </View>
                  <View
                    style={[styles.rankBadge, { backgroundColor: rankColor }]}
                  >
                    <Text style={styles.rankText}>{displayRank}</Text>
                  </View>
                </View>

                <Text
                  style={[
                    styles.nameLabel,
                    isFirst && { color: COLORS.gold, fontSize: 16 },
                  ]}
                  numberOfLines={1}
                >
                  {player.name}
                </Text>

                <Text
                  style={[
                    styles.podiumScore,
                    { color: rankColor },
                    isCounting && player.newPoints > 0 && styles.scaling,
                  ]}
                >
                  {player.score}
                </Text>

                <View style={styles.pointsEarnedBox}>
                  {player.newPoints > 0 && (
                    <View style={styles.greenBadge}>
                      <Text style={styles.plusPoints}>+{player.newPoints}</Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>

        {/* LISTE DES AUTRES JOUEURS */}
        <View style={styles.listSection}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {others.map((player, index) => (
              <View key={player.id} style={styles.listRow}>
                <Text style={styles.listRank}>{index + 4}</Text>
                <Image source={player.avatar} style={styles.smallAvatar} />
                <View style={styles.listNameBox}>
                  <Text style={styles.listName}>{player.name}</Text>
                  {player.newPoints > 0 && (
                    <Text style={styles.listPlus}>+{player.newPoints} pts</Text>
                  )}
                </View>
                <Text
                  style={[
                    styles.listScore,
                    isCounting && player.newPoints > 0 && { scale: 1.1 },
                  ]}
                >
                  {player.score}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* BOUTON STICKER */}
        <TouchableOpacity
          style={styles.mainBtn}
          onPress={() => {
            setPlayers([...INITIAL_DATA]);
            setTimeout(startCountingSequence, 500);
          }}
        >
          <Text style={styles.mainBtnText}>CONTINUER</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    paddingTop: 50,
    alignItems: "center",
    paddingHorizontal: 15,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "900",
    color: COLORS.white,
    marginBottom: 20,
  },
  podiumWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: 220,
    marginBottom: 20,
  },
  podiumColumn: { flex: 1, alignItems: "center" },
  avatarWrapper: {
    position: "relative",
    marginBottom: 10,
    alignItems: "center",
  },
  avatarCircle: {
    borderWidth: 4,
    backgroundColor: "rgba(0,0,0,0.2)",
    overflow: "hidden",
  },
  avatarImg: { width: "100%", height: "100%" },
  crown: { fontSize: 30, position: "absolute", top: -25, zIndex: 10 },
  rankBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: COLORS.purpleDark,
  },
  rankText: { fontWeight: "900", fontSize: 12, color: COLORS.purpleDark },
  nameLabel: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 5,
  },
  podiumScore: { fontSize: 22, fontWeight: "900" },
  pointsEarnedBox: { height: 25, marginTop: 5 },
  greenBadge: {
    backgroundColor: COLORS.green,
    paddingHorizontal: 6,
    borderRadius: 8,
  },
  plusPoints: { color: COLORS.purpleDark, fontSize: 10, fontWeight: "900" },
  scaling: { transform: [{ scale: 1.2 }] },
  listSection: {
    flex: 1,
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.2)",
    borderRadius: 25,
    padding: 15,
    marginBottom: 20,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
  },
  listRank: { color: "rgba(255,255,255,0.4)", width: 25, fontWeight: "900" },
  smallAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  listNameBox: { flex: 1 },
  listName: { color: COLORS.white, fontWeight: "700" },
  listPlus: { color: COLORS.green, fontSize: 11, fontWeight: "bold" },
  listScore: { color: COLORS.white, fontWeight: "900", fontSize: 18 },
  mainBtn: {
    backgroundColor: COLORS.gold,
    width: "100%",
    padding: 18,
    borderRadius: 50,
    alignItems: "center",
    marginBottom: 30,
    borderWidth: 3,
    borderColor: COLORS.black,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 0,
    elevation: 5,
  },
  mainBtnText: { color: COLORS.black, fontWeight: "900", fontSize: 18 },
});

export default ScoreScreen;

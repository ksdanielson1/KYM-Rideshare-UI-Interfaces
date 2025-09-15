import React, { useEffect, useState } from "react";
import {
  View, Text, StyleSheet, Image, TouchableOpacity,
  Alert, Share, ScrollView
} from "react-native";
import data from "../data/affirmations.json";
import { getImageSource } from "../assets/imageMap";

export default function AffirmationScreen() {
  const [affirmation, setAffirmation] = useState("Stay strong in YAHOSHUA today!");
  const [imageSource, setImageSource] = useState(getImageSource("affirmation1.jpg"));

  useEffect(() => {
    const d = new Date();
    const today = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    const todayAff = data.affirmations.find(a => a.date === today);
    if (todayAff) {
      setAffirmation(todayAff.message);
      setImageSource(getImageSource(todayAff.image));
    }
  }, []);

  const onSave = () => Alert.alert("Saved", "Affirmation saved to favorites!");
  const onShare = async () => {
    try { await Share.share({ title: "Affirmation of the Day", message: affirmation }); }
    catch (e) { Alert.alert("Share failed", e.message); }
  };

  return (
    <ScrollView contentContainerStyle={s.page}>
      <View style={s.headerRow}>
        <View style={s.logoCircle}><Text style={s.logoGlyph}>★</Text></View>
        <Text style={s.headerText}>STRAIGHT–WAY</Text>
      </View>

      <View style={s.card}>
        <View style={s.cardRow}>
          <Image source={getImageSource("star.png")} style={s.cardIcon} />
          <Text style={s.cardTitle}>Affirmation of the Day</Text>
        </View>
        <Text style={s.cardRightHint}>Daily</Text>
      </View>

      <View style={s.card}>
        <Image source={imageSource} style={s.heroImage} resizeMode="cover" />
      </View>

      <View style={s.card}>
        <Text style={s.affirmation}>"{affirmation}"</Text>
      </View>

      <View style={s.actionRow}>
        <TouchableOpacity onPress={onSave} style={[s.btn, s.btnFilled]}>
          <Text style={s.btnFilledText}>Save to Favorites</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onShare} style={[s.btn, s.btnGhost]}>
          <Text style={s.btnGhostText}>Share</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={s.pill} onPress={() => Alert.alert("Past Affirmations", "Coming soon.")}>
        <Text style={s.pillText}>＋ View Past Affirmations</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const NAVY = "#0D1B2A";
const CREAM = "#FFF4DF";
const GOLD = "#F7DA6A";

const s = StyleSheet.create({
  page: { backgroundColor: CREAM, paddingHorizontal: 16, paddingTop: 18, paddingBottom: 24 },
  headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  logoCircle: { width: 42, height: 42, borderRadius: 21, borderWidth: 3, borderColor: NAVY, alignItems: "center", justifyContent: "center", marginRight: 10 },
  logoGlyph: { color: NAVY, fontWeight: "800", fontSize: 18 },
  headerText: { color: NAVY, fontWeight: "900", fontSize: 24, letterSpacing: 1 },
  card: { backgroundColor: CREAM, borderColor: NAVY, borderWidth: 3, borderRadius: 18, padding: 14, marginVertical: 8 },
  cardRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  cardIcon: { width: 28, height: 28, tintColor: NAVY },
  cardTitle: { color: NAVY, fontWeight: "800", fontSize: 18 },
  cardRightHint: { color: NAVY, opacity: 0.7, textAlign: "right", marginTop: 6 },
  heroImage: { width: "100%", height: 160, borderRadius: 12 },
  affirmation: { color: NAVY, fontSize: 20, fontWeight: "800", lineHeight: 28, textAlign: "center", paddingHorizontal: 8 },
  actionRow: { flexDirection: "row", gap: 10, marginTop: 6 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 12, borderWidth: 3, borderColor: NAVY, alignItems: "center" },
  btnFilled: { backgroundColor: GOLD },
  btnFilledText: { color: NAVY, fontWeight: "800" },
  btnGhost: { backgroundColor: "transparent" },
  btnGhostText: { color: NAVY, fontWeight: "800" },
  pill: { marginTop: 12, alignItems: "center", borderWidth: 3, borderColor: NAVY, borderRadius: 24, paddingVertical: 14 },
  pillText: { color: NAVY, fontWeight: "800", fontSize: 16 }
});
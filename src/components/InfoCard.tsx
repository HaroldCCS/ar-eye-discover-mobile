import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../config";
import type { IdentifyResult } from "../services/api";

interface Props {
  result: IdentifyResult;
}

export default function InfoCard({ result }: Props) {
  const { object, description, model, fromCache } = result;

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.icon}>🔍</Text>
        <View>
          <Text style={styles.label}>{object.toUpperCase()}</Text>
          <Text style={styles.category}>
            {model ? "3D MODEL FOUND" : "NO MODEL FOUND"}
          </Text>
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Description */}
      <Text style={styles.description}>{description}</Text>

      {/* Tags */}
      <View style={styles.tags}>
        <View style={[styles.tag, styles.tagHighlight]}>
          <Text style={[styles.tagText, styles.tagTextHighlight]}>
            AI IDENTIFIED{fromCache ? " [CACHED]" : ""}
          </Text>
        </View>
        {model && (
          <View style={styles.tag}>
            <Text style={styles.tagText} numberOfLines={1}>
              {model.name.substring(0, 20).toUpperCase()}
            </Text>
          </View>
        )}
        <View style={styles.tag}>
          <Text style={styles.tagText}>AR-EYE v1.0</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 4,
    padding: 14,
    width: 260,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  icon: {
    fontSize: 22,
  },
  label: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.accent,
    fontFamily: "Courier New",
    letterSpacing: 1,
    textShadowColor: COLORS.accent,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  category: {
    fontSize: 9,
    color: COLORS.textDim,
    fontFamily: "Courier New",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 10,
  },
  description: {
    fontSize: 11,
    color: COLORS.textDim,
    fontFamily: "Courier New",
    lineHeight: 17,
    marginBottom: 12,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  tag: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 2,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  tagHighlight: {
    borderColor: COLORS.accent,
  },
  tagText: {
    fontSize: 9,
    color: COLORS.textDim,
    fontFamily: "Courier New",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  tagTextHighlight: {
    color: COLORS.accent,
  },
});

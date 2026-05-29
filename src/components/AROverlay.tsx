import React from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "../config";
import { modelProxyUrl } from "../services/api";
import type { IdentifyResult } from "../services/api";
import InfoCard from "./InfoCard";
import ModelViewer from "./ModelViewer";

interface Props {
  result: IdentifyResult;
  onClose: () => void;
}

export default function AROverlay({ result, onClose }: Props) {
  const glbUrl = result.model
    ? modelProxyUrl(result.model.uid)
    : null;

  return (
    <View style={styles.overlay} pointerEvents="box-none">
      {/* 3D model — bottom-right */}
      {glbUrl && (
        <View style={styles.modelContainer}>
          <ModelViewer
            modelUrl={glbUrl}
            modelName={result.model!.name}
          />
        </View>
      )}

      {/* Info card — top-left */}
      <View style={styles.cardContainer}>
        <InfoCard result={result} />
      </View>

      {/* Close button — top-right */}
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <Text style={styles.closeText}>✕  CLOSE</Text>
      </TouchableOpacity>

      {/* Corner accent — bottom-right decoration */}
      <View style={styles.cornerBr} />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
  },
  modelContainer: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: "55%",
    height: "70%",
  },
  cardContainer: {
    position: "absolute",
    top: 16,
    left: 16,
  },
  closeButton: {
    position: "absolute",
    top: 14,
    right: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 3,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: COLORS.surface,
  },
  closeText: {
    color: COLORS.textDim,
    fontFamily: "Courier New",
    fontSize: 11,
    letterSpacing: 1.5,
  },
  cornerBr: {
    position: "absolute",
    bottom: 16,
    right: 16,
    width: 20,
    height: 20,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: COLORS.accent,
  },
});

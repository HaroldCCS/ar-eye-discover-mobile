import {
  CameraView,
  CameraType,
  useCameraPermissions,
} from "expo-camera";
import { StatusBar } from "expo-status-bar";
import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AROverlay from "./src/components/AROverlay";
import { COLORS } from "./src/config";
import { identifyObject, IdentifyResult } from "./src/services/api";

type AppState = "idle" | "loading" | "result" | "error";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [state, setState] = useState<AppState>("idle");
  const [loadingMsg, setLoadingMsg] = useState("SCANNING");
  const [result, setResult] = useState<IdentifyResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const cameraRef = useRef<CameraView>(null);

  // ── Camera permission not yet requested ────────────────────────────────────
  if (!permission) {
    return <View style={styles.bg} />;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.bg, styles.centered]}>
        <Text style={styles.permText}>CAMERA ACCESS REQUIRED</Text>
        <TouchableOpacity style={styles.permBtn} onPress={requestPermission}>
          <Text style={styles.permBtnText}>ACTIVATE CAMERA</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ── Tap to identify ────────────────────────────────────────────────────────
  async function handleTap() {
    if (state === "loading" || state === "result") return;

    setState("loading");
    setLoadingMsg("SCANNING OBJECT");

    try {
      const photo = await cameraRef.current?.takePictureAsync({
        base64: true,
        quality: 0.5,
        imageType: "jpg",
        skipProcessing: true,
      });

      if (!photo?.base64) throw new Error("Could not capture frame.");

      setLoadingMsg("QUERYING AI");
      const data = await identifyObject(photo.base64);

      setLoadingMsg("LOADING 3D MODEL");
      setResult(data);
      setState("result");
    } catch (err: any) {
      setErrorMsg(err.message ?? "Unknown error");
      setState("error");
      setTimeout(() => setState("idle"), 4000);
    }
  }

  function handleClose() {
    setResult(null);
    setState("idle");
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <View style={styles.bg}>
      <StatusBar style="light" />

      {/* ── Top HUD ──────────────────────────────────────────────────────── */}
      <View style={styles.hudTop}>
        <Text style={styles.logo}>
          AR<Text style={styles.logoDim}>-</Text>EYE{" "}
          <Text style={styles.logoSub}>// OBJECT RECOGNITION</Text>
        </Text>
        <View style={styles.statusRow}>
          <View
            style={[
              styles.dot,
              state === "error" && { backgroundColor: COLORS.danger },
            ]}
          />
          <Text style={styles.statusText}>
            {state === "idle" ? "LIVE" : state === "loading" ? loadingMsg : state === "result" ? "OBJECT DETECTED" : "ERROR"}
          </Text>
        </View>
      </View>

      {/* ── Camera viewport ──────────────────────────────────────────────── */}
      <TouchableOpacity
        style={styles.viewport}
        activeOpacity={1}
        onPress={handleTap}
      >
        <CameraView
          ref={cameraRef}
          style={StyleSheet.absoluteFill}
          facing="back"
          mirror={false}
        />

        {/* Corner decorations */}
        <View style={[styles.corner, styles.cornerTL]} />
        <View style={[styles.corner, styles.cornerTR]} />
        <View style={[styles.corner, styles.cornerBL]} />
        <View style={[styles.corner, styles.cornerBR]} />

        {/* Scanlines overlay */}
        <View style={styles.scanlines} pointerEvents="none" />

        {/* Loading spinner */}
        {state === "loading" && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={COLORS.accent} />
            <Text style={styles.loadingText}>{loadingMsg}</Text>
          </View>
        )}

        {/* Error toast */}
        {state === "error" && (
          <View style={styles.errorToast}>
            <Text style={styles.errorText}>⚠  {errorMsg}</Text>
          </View>
        )}

        {/* AR overlay with 3D model + info card */}
        {state === "result" && result && (
          <AROverlay result={result} onClose={handleClose} />
        )}
      </TouchableOpacity>

      {/* ── Bottom HUD ───────────────────────────────────────────────────── */}
      <View style={styles.hudBottom}>
        <Text style={styles.hintText}>
          <Text style={styles.hintAccent}>TAP</Text> anywhere to identify an object
        </Text>
      </View>
    </View>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },

  // HUD bars
  hudTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
    paddingTop: 50, // status bar
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  logo: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.accent,
    fontFamily: "Courier New",
    letterSpacing: 2,
    textShadowColor: COLORS.accent,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  logoDim: {
    color: COLORS.textDim,
    fontWeight: "normal",
  },
  logoSub: {
    fontSize: 9,
    color: COLORS.textDim,
    fontWeight: "normal",
    letterSpacing: 1,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  statusText: {
    fontSize: 9,
    color: COLORS.textDim,
    fontFamily: "Courier New",
    letterSpacing: 1.5,
  },

  hudBottom: {
    paddingVertical: 10,
    paddingBottom: 30,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    alignItems: "center",
  },
  hintText: {
    fontSize: 10,
    color: COLORS.textDim,
    fontFamily: "Courier New",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  hintAccent: {
    color: COLORS.accent,
    fontWeight: "bold",
  },

  // Viewport
  viewport: {
    flex: 1,
    overflow: "hidden",
  },
  scanlines: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.04,
    backgroundColor: COLORS.accent,
    // Simulated scanlines via opacity — a proper implementation would use
    // a repeating SVG, but this keeps it dependency-free
  },

  // Corner decorations
  corner: {
    position: "absolute",
    width: 22,
    height: 22,
    borderColor: COLORS.accent,
    borderStyle: "solid",
  },
  cornerTL: { top: 12, left: 12, borderTopWidth: 2, borderLeftWidth: 2 },
  cornerTR: { top: 12, right: 12, borderTopWidth: 2, borderRightWidth: 2 },
  cornerBL: { bottom: 12, left: 12, borderBottomWidth: 2, borderLeftWidth: 2 },
  cornerBR: { bottom: 12, right: 12, borderBottomWidth: 2, borderRightWidth: 2 },

  // Loading
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(6, 12, 20, 0.72)",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  loadingText: {
    color: COLORS.accent,
    fontFamily: "Courier New",
    fontSize: 12,
    letterSpacing: 3,
    textShadowColor: COLORS.accent,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },

  // Error
  errorToast: {
    position: "absolute",
    bottom: 24,
    left: 20,
    right: 20,
    backgroundColor: "rgba(255,76,106,0.12)",
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: 3,
    padding: 12,
    alignItems: "center",
  },
  errorText: {
    color: COLORS.danger,
    fontFamily: "Courier New",
    fontSize: 11,
    letterSpacing: 1,
    textAlign: "center",
  },

  // Permission screen
  permText: {
    color: COLORS.textDim,
    fontFamily: "Courier New",
    fontSize: 12,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  permBtn: {
    borderWidth: 1,
    borderColor: COLORS.accent,
    borderRadius: 3,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  permBtnText: {
    color: COLORS.accent,
    fontFamily: "Courier New",
    fontSize: 13,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
});

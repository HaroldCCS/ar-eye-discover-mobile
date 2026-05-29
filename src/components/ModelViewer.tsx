import React from "react";
import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

interface Props {
  modelUrl: string;
  modelName: string;
}

/**
 * Renders a 3D GLB model using the <model-viewer> web component inside a WebView.
 * This avoids native OpenGL setup while keeping full AR-ready rendering.
 */
export default function ModelViewer({ modelUrl, modelName }: Props) {
  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script type="module"
    src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js">
  </script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 100%; height: 100%; background: transparent; overflow: hidden; }
    model-viewer {
      width: 100%;
      height: 100%;
      background-color: transparent;
      --poster-color: transparent;
    }
  </style>
</head>
<body>
  <model-viewer
    src="${modelUrl}"
    alt="${modelName}"
    auto-rotate
    camera-controls
    shadow-intensity="0"
    exposure="0.9"
    style="--progress-bar-color: #00f5d4;"
  ></model-viewer>
</body>
</html>
  `.trim();

  return (
    <View style={styles.container}>
      <WebView
        source={{ html }}
        style={styles.webview}
        originWhitelist={["*"]}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        backgroundColor="transparent"
        // Allow loading from the backend proxy
        mixedContentMode="always"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  webview: {
    flex: 1,
    backgroundColor: "transparent",
  },
});

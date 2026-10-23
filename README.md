# 🔭 AR Eye Discover (mobile)

App móvil de **realidad aumentada** en **React Native + Expo**: apuntas la cámara a un objeto, tocas la pantalla y la app lo identifica con IA y te muestra un **modelo 3D interactivo** del objeto sobre la cámara.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Claude](https://img.shields.io/badge/Claude_Haiku-D97757?style=flat-square&logo=anthropic&logoColor=white)
![Sketchfab](https://img.shields.io/badge/Sketchfab-1CAAD9?style=flat-square&logo=sketchfab&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)

## ✨ Flujo

```
expo-camera ──► foto JPEG (base64) ──► POST /identify  (ar-eye-discover-backend)
                                              │
                                              ├── Claude Haiku: identifica el objeto y lo describe
                                              ├── Sketchfab: busca un modelo 3D del objeto
                                              └── caché en memoria: respuestas repetidas al instante
                                              ▼
       Tarjeta con nombre y descripción + modelo 3D (.glb) en <model-viewer> dentro de un WebView
```

- **Interfaz estilo HUD futurista**: superposición de AR sobre la cámara y estados de escaneo animados.
- **Modelo 3D interactivo**: el `.glb` se sirve a través de un proxy del backend y se renderiza con `<model-viewer>`, así se puede rotar y hacer zoom.
- **Backend separado**: [ar-eye-discover-backend](https://github.com/HaroldCCS/ar-eye-discover-backend) (Express + Docker + Cloud Build) protege las llaves de las APIs; la app nunca las conoce.

## 📁 Estructura

```
App.tsx                      # cámara, permisos y máquina de estados (idle → loading → result / error)
src/
  components/
    AROverlay.tsx            # retícula y efectos de escaneo
    InfoCard.tsx             # nombre y descripción del objeto
    ModelViewer.tsx          # visor 3D (model-viewer en WebView)
  services/api.ts            # cliente del backend
  config.ts                  # URL del backend y paleta de colores
```

## 🚀 Ejecutar

```bash
npm install
EXPO_PUBLIC_BACKEND_URL=http://<tu-ip-local>:3001 npx expo start
```

## 📦 Builds en la nube

Dos workflows de GitHub Actions compilan la app con **EAS Build**:

- `build-android.yml` → APK de Android (perfil `preview`)
- `build-ios.yml` → build de iOS

Requieren el secreto `EXPO_TOKEN` en el repositorio.

---

Hecho por [Harold Camargo](https://haroldsoftware.com) · [LinkedIn](https://www.linkedin.com/in/haroldcamargo2002/)

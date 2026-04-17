import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";

export default function Camera() {
  return (
    <View style={styles.app}>
      {/* Fondo simulado */}
      <ImageBackground
        source={require("../../assets/chica.png")}
        style={styles.camera}
        imageStyle={{ borderRadius: 30 }}
      >
        {/* HEADER */}
        <View style={styles.topBar}>
          <Text style={styles.title}>EnSeñaVos</Text>
          <Text style={styles.status}>● Detectando</Text>
        </View>

        {/* CUADRO DETECCIÓN */}
        <View style={styles.detectBox}></View>

        {/* SUBTÍTULOS */}
        <View style={styles.subtitle}>
          <Text style={styles.subtitleText}>Hola, ¿cómo estás?</Text>
        </View>

        {/* INDICACIÓN */}
        <View style={styles.hint}>
          <Text style={styles.hintText}>Coloca tus manos dentro del recuadro</Text>
        </View>

        {/* BOTÓN PAUSA */}
        <View style={styles.controls}>
          <Pressable style={styles.pauseBtn}>
            <Text style={{ color: "white", fontSize: 24 }}>⏸</Text>
          </Pressable>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: "#000" },
  camera: { flex: 1, borderRadius: 30 },
  topBar: {
    position: "absolute",
    top: 0,
    width: "100%",
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: { color: "white", fontSize: 16 },
  status: { color: "#0f0", fontSize: 12 },
  detectBox: {
    position: "absolute",
    top: "35%",
    left: "50%",
    transform: [{ translateX: -95 }, { translateY: -115 }],
    width: 190,
    height: 230,
    borderWidth: 2,
    borderColor: "#00ffd5",
    borderRadius: 12,
  },
  subtitle: {
    position: "absolute",
    bottom: 110,
    width: "100%",
    alignItems: "center",
  },
  subtitleText: {
    backgroundColor: "rgba(0,0,0,0.65)",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 18,
    color: "white",
    fontSize: 15,
  },
  hint: {
    position: "absolute",
    bottom: 75,
    width: "100%",
    alignItems: "center",
  },
  hintText: { fontSize: 12, color: "#ccc" },
  controls: {
    position: "absolute",
    bottom: 25,
    width: "100%",
    alignItems: "center",
  },
  pauseBtn: {
    width: 70,
    height: 70,
    backgroundColor: "red",
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
  },
});
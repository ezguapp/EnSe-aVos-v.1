import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function History() {
  return (
    <View style={styles.app}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>EnSeñaVos</Text>
        <Text style={styles.headerSubtitle}>Reconocimiento de señas en tiempo real</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* TARJETA PRINCIPAL */}
        <View style={styles.mainCard}>
          <Text style={styles.mainCardTitle}>Traducción en vivo</Text>
          <Text style={styles.mainCardText}>
            Usa la cámara para convertir lenguaje de señas en subtítulos en tiempo real.
          </Text>
          <Pressable style={styles.startBtn}>
            <Text style={styles.startBtnText}>Iniciar ahora</Text>
          </Pressable>
        </View>

        {/* OPCIONES */}
        <View style={styles.grid}>
          <View style={styles.card}>
            <Text style={styles.icon}>📜</Text>
            <Text style={styles.cardTitle}>Historial</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.icon}>⚙️</Text>
            <Text style={styles.cardTitle}>Ajustes</Text>
          </View>
        </View>

        {/* ACTIVIDAD */}
        <View style={styles.activity}>
          <Text style={styles.activityTitle}>Actividad reciente</Text>
          <View style={styles.activityBox}>
            <Text>Última traducción: "Hola, ¿cómo estás?"</Text>
            <Text>Hace 2 horas</Text>
          </View>
        </View>
      </ScrollView>

      {/* NAVBAR */}
      <View style={styles.nav}>
        <Text style={[styles.navIcon, styles.active]}>🏠</Text>
        <Text style={styles.navIcon}>📷</Text>
        <Text style={styles.navIcon}>📜</Text>
        <Text style={styles.navIcon}>⚙️</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: "#f8f9ff" },
  header: { padding: 25, backgroundColor: "#6a00ff", borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerTitle: { color: "white", fontSize: 22, fontWeight: "600" },
  headerSubtitle: { color: "white", fontSize: 13, opacity: 0.9, marginTop: 4 },
  content: { flex: 1, padding: 20 },
  mainCard: { backgroundColor: "#6a00ff", borderRadius: 20, padding: 20, marginBottom: 20, shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 10, elevation: 5 },
  mainCardTitle: { fontSize: 16, marginBottom: 8, color: "white" },
  mainCardText: { fontSize: 13, opacity: 0.9, color: "white" },
  startBtn: { marginTop: 15, backgroundColor: "white", borderRadius: 30, paddingVertical: 12, alignItems: "center" },
  startBtnText: { color: "#6a00ff", fontWeight: "bold" },
  grid: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  card: { backgroundColor: "white", borderRadius: 18, padding: 18, flex: 0.48, alignItems: "center", shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 8, elevation: 2 },
  icon: { fontSize: 22, marginBottom: 10 },
  cardTitle: { fontSize: 14, color: "#333" },
  activity: { marginTop: 20 },
  activityTitle: { fontSize: 14, marginBottom: 10, color: "#444" },
  activityBox: { backgroundColor: "#eef1ff", borderRadius: 15, padding: 12, fontSize: 12, color: "#555" },
  nav: { height: 60, backgroundColor: "white", flexDirection: "row", justifyContent: "space-around", alignItems: "center", borderTopWidth: 1, borderTopColor: "#eee" },
  navIcon: { fontSize: 20, color: "#888" },
  active: { color: "#6a00ff" },
});
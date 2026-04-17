import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";

export default function Settings() {
  return (
    <View style={styles.app}>
      {/* HEADER SIMULADO */}
      <View style={styles.profile}>
        <View style={styles.avatar}></View>
        <View>
          <Text style={styles.userName}>Usuario</Text>
          <Text style={styles.userEmail}>usuario@email.com</Text>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* PREFERENCIAS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferencias</Text>
          <View style={styles.card}>
            <View style={styles.item}>
              <View style={styles.left}>
                <Text style={styles.icon}>🌎</Text>
                <Text style={styles.text}>Idioma</Text>
              </View>
              <Text style={styles.valueText}>Español ›</Text>
            </View>

            <View style={styles.item}>
              <View style={styles.left}>
                <Text style={styles.icon}>🔔</Text>
                <Text style={styles.text}>Notificaciones</Text>
              </View>
              <Switch value={true} />
            </View>

            <View style={styles.item}>
              <View style={styles.left}>
                <Text style={styles.icon}>🌙</Text>
                <Text style={styles.text}>Modo oscuro</Text>
              </View>
              <Switch value={false} />
            </View>
          </View>
        </View>

        {/* CUENTA */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cuenta</Text>
          <View style={styles.account}>
            <Pressable style={styles.btn}><Text style={styles.btnText}>Cambiar contraseña</Text></Pressable>
            <Pressable style={[styles.btn, styles.logout]}><Text style={styles.btnText}>Cerrar sesión</Text></Pressable>
            <Pressable style={[styles.btn, styles.delete]}><Text style={styles.btnText}>Eliminar cuenta</Text></Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: "#f4f6ff" },
  profile: { 
    padding: 30, 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: "#6a00ff", 
    borderBottomLeftRadius: 30, 
    borderBottomRightRadius: 30 
  },
  avatar: { width: 55, height: 55, borderRadius: 27.5, backgroundColor: "white", marginRight: 15 },
  userName: { color: "white", fontSize: 16, fontWeight: "bold" },
  userEmail: { color: "white", fontSize: 12, opacity: 0.8 },
  content: { flex: 1, padding: 20 },
  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 12, color: "#777", marginBottom: 10 },
  card: { backgroundColor: "white", borderRadius: 18, overflow: "hidden", marginBottom: 15, elevation: 3 },
  item: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 15, borderBottomWidth: 1, borderBottomColor: "#eee" },
  left: { flexDirection: "row", alignItems: "center" },
  icon: { fontSize: 18, marginRight: 12 },
  text: { fontSize: 14, color: "#333" },
  valueText: { fontSize: 14, color: "#555" },
  account: { marginTop: 10 },
  btn: { padding: 15, borderRadius: 15, backgroundColor: "white", marginBottom: 10, alignItems: "center", elevation: 2 },
  btnText: { fontSize: 14, fontWeight: "bold", color: "#333" },
  logout: { backgroundColor: "#ffe6e6" },
  delete: { backgroundColor: "#ffcccc" },
});
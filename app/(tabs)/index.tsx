import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menú Principal - EnSeñaVos</Text>
      <Text style={styles.subtitle}>Selecciona una opción</Text>

      {/* Botón Login */}
      <Pressable
        style={styles.button}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.buttonText}>Ir al Login</Text>
      </Pressable>

      {/* Botón Cámara */}
      <Pressable
        style={styles.button}
        onPress={() => router.push("/(tabs)/camera")}
      >
        <Text style={styles.buttonText}>Ir a Cámara</Text>
      </Pressable>

      {/* Botón Configuración */}
      <Pressable
        style={styles.button}
        onPress={() => router.push("/(tabs)/settings")}
      >
        <Text style={styles.buttonText}>Ir a Configuración</Text>
      </Pressable>

      {/* Botón Historial (ejemplo extra) */}
      <Pressable
        style={styles.button}
        onPress={() => router.push("/(tabs)/menu")}
      >
        <Text style={styles.buttonText}>Ver Menu</Text>
      </Pressable>

      <Text style={styles.title}>Nombres</Text>
      <Text style={styles.subtitle}>Matias Millan - Jorge Chacana - Bastian Maldonado - Joaquin Mondaca</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4ff",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#6a00ff",
    marginBottom: 10,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 25,
    textAlign: "center",
  },

  button: {
    backgroundColor: "#6a00ff",
    padding: 15,
    borderRadius: 12,
    width: "80%",
    alignItems: "center",
    marginBottom: 15,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
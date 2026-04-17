import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Login() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>EnSeñaVos</Text>
      </View>

      <View style={styles.card}>

        <Text style={styles.welcome}>Bienvenido de nuevo</Text>

        {/* INPUT USUARIO */}
        <TextInput
          placeholder="Usuario"
          style={styles.input}
        />

        {/* INPUT PASSWORD */}
        <TextInput
          placeholder="Contraseña"
          secureTextEntry
          style={styles.input}
        />

        {/* OPCIONES */}
        <View style={styles.options}>
          <View style={styles.row}>
            <Text style={styles.small}>Recordarme</Text>
          </View>

          <Text style={styles.link}>¿Olvidaste contraseña?</Text>
        </View>

        {/* BOTÓN LOGIN */}
        <Pressable
          style={styles.button}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.buttonText}>Iniciar sesión</Text>
        </Pressable>

        {/* REGISTRO */}
        <Text style={styles.register}>
          ¿Nuevo usuario? <Text style={styles.link}>Regístrate</Text>
        </Text>

        {/* SOCIAL */}
        <Text style={styles.socialText}>O inicia con</Text>

        <View style={styles.social}>
          <Image source={require("../assets/instagram.png")} style={styles.icon} />
          <Image source={require("../assets/facebook.png")} style={styles.icon} />
          <Image source={require("../assets/google.png")} style={styles.icon} />
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6a00ff",
    alignItems: "center",
  },

  header: {
    height: 160,
    width: "100%",
    backgroundColor: "#6a00ff",
    justifyContent: "center",
    alignItems: "center",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  card: {
    width: "90%",
    backgroundColor: "#f5f5f5",
    borderRadius: 20,
    padding: 20,
    marginTop: -40,
    elevation: 5,
  },

  welcome: {
    fontSize: 18,
    marginBottom: 20,
    color: "#333",
    textAlign: "center",
    fontWeight: "bold",
  },

  input: {
    backgroundColor: "#eaeaea",
    padding: 12,
    borderRadius: 25,
    marginBottom: 12,
  },

  options: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  small: {
    fontSize: 12,
    color: "#555",
  },

  link: {
    fontSize: 12,
    color: "#6a00ff",
  },

  button: {
    backgroundColor: "#6a00ff",
    padding: 12,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 15,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  register: {
    textAlign: "center",
    fontSize: 13,
    marginBottom: 15,
  },

  socialText: {
    textAlign: "center",
    fontSize: 12,
    color: "#777",
  },

  social: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },

  icon: {
    width: 30,
    height: 30,
    marginHorizontal: 8,
  },
});
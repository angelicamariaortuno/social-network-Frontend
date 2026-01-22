import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function RegisterScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>TrustNet</Text>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Registro</Text>

        <TextInput placeholder="Nombre de usuario" style={styles.input} />
        <TextInput placeholder="Correo electrónico" style={styles.input} />
        <TextInput placeholder="Teléfono" style={styles.input} />
        <TextInput placeholder="sexo" style={styles.input} />
        <TextInput placeholder="Fecha de nacimiento" style={styles.input} />
        <TextInput placeholder="Contraseña" secureTextEntry style={styles.input} />
        <TextInput placeholder="Confirmar contraseña" secureTextEntry style={styles.input} />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Registrarse</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  card: {
    backgroundColor: '#ECECEC',
    width: '100%',
    padding: 20,
    borderRadius: 25,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#C9B037',
    padding: 14,
    borderRadius: 30,
  },
  buttonText: { textAlign: 'center', fontWeight: 'bold' },
});
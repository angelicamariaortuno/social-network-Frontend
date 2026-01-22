import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ChangePasswordScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TrustNet</Text>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Cambiar contraseña</Text>

        <TextInput placeholder="Nueva contraseña" secureTextEntry style={styles.input} />
        <TextInput placeholder="Confirmar contraseña" secureTextEntry style={styles.input} />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Cambiar contraseña</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  card: {
    backgroundColor: '#ECECEC',
    width: '90%',
    padding: 20,
    borderRadius: 25,
  },
  subtitle: { fontSize: 18, fontWeight: '600', textAlign: 'center', marginBottom: 20 },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  button: { backgroundColor: '#C9B037', padding: 14, borderRadius: 30 },
  buttonText: { textAlign: 'center', fontWeight: 'bold' },
});
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function CodeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TrustNet</Text>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Código de verificación</Text>
        <Text style={styles.text}>Revisa tu correo e ingresa el código</Text>

        <TextInput placeholder="Código" style={styles.input} />

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('ChangePassword')}
        >
          <Text style={styles.buttonText}>Siguiente</Text>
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
  subtitle: { fontSize: 18, fontWeight: '600', textAlign: 'center' },
  text: { textAlign: 'center', marginVertical: 10 },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  button: { backgroundColor: '#C9B037', padding: 14, borderRadius: 30 },
  buttonText: { textAlign: 'center', fontWeight: 'bold' },
});
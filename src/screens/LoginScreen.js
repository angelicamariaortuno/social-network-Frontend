import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TrustNet</Text>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Bienvenidos</Text>

        <TextInput
          placeholder="Correo electrónico"
          style={styles.input}
          autoCapitalize="none"
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Contraseña"
          secureTextEntry
          style={styles.input}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Iniciar Sesión</Text>
        </TouchableOpacity>

        <Text
          style={styles.link}
          onPress={() => navigation.navigate('Recover')}
        >
          ¿Olvidaste tu contraseña?
        </Text>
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
    marginTop: 10,
  },
  buttonText: { textAlign: 'center', fontWeight: 'bold' },
  link: { marginTop: 10, textAlign: 'center' },
});
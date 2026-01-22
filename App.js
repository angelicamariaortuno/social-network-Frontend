import { NavigationContainer } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import AppStack from './src/navigation/AppStack';
import AuthStack from './src/navigation/AuthStack';
import { getToken } from './src/services/tokenService';

export default function App() {
  const [authenticated, setAuthenticated] = useState(null);

  useEffect(() => {
    getToken().then(token => {
      setAuthenticated(!!token);
    });
  }, []);

  if (authenticated === null) return null; // loader simple

  return (
    <NavigationContainer>
      {authenticated ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
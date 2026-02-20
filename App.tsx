import { NewAppScreen } from '@react-native/new-app-screen';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { COLORS } from './src/theme/colors';
import RNBootSplash from 'react-native-bootsplash';
import { NavigationContainer } from '@react-navigation/native';
import { AppNavigator } from './src/navigation/AppNavigator';
import { DefaultTheme } from '@react-navigation/native';
import { theme } from './src/theme';

const App = () => {
  const [visible, setVisible] = useState(false);


  useEffect(() => {

    const initApp = async () => {
      console.log("Probando splash screen...");

      // Simulación de cambio de modo oscuro después de 3 segundos

      await new Promise<void>(resolve => setTimeout(resolve, 3000));
      setVisible(true);

    }


    initApp().finally(async () => {
      await RNBootSplash.hide({ fade: true });
      console.log("Splash screen ocultada, aplicación lista para mostrar contenido.");
    });


  }, []);

  if(!visible) return null;

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={theme}>
        <AppNavigator/>

      </NavigationContainer>
    </SafeAreaProvider>
  )
}

const MainContent = () => {
  const insets = useSafeAreaInsets();

  return (

    <View style={[
      styles.screen,
      {
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }
    ]}>
      <Text style={[styles.testText, { color: COLORS.primary, fontSize: 24, textAlign: 'center', marginTop: 20 }]}>
        holaxd
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1
  },
  testText: {
    fontFamily: 'NotoSans-Bold',
  },
});

export default App;

/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
/*
import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;

*/
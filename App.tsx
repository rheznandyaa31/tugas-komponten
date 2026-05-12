import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { View, StyleSheet } from "react-native";
import AppNavigator from "./src/navigation/AppNavigator";
import { initDatabase } from "./src/database/sqlite";
import { COLORS } from "./src/constants/colors";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import CustomSplashScreen from "./src/components/CustomSplashScreen";

import { AuthProvider } from "./src/context/AuthContext";

// Keep the native splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const App = () => {
  const [isDbReady, setIsDbReady] = useState(false);
  const [isSplashFinished, setIsSplashFinished] = useState(false);

  useEffect(() => {
    const setup = async () => {
      try {
        await initDatabase();
      } catch (error) {
        console.error("Failed to initialize app:", error);
      } finally {
        setIsDbReady(true);
        // Hide native splash screen once DB is ready, 
        // showing our custom animated splash screen instead
        await SplashScreen.hideAsync();
      }
    };

    setup();
  }, []);

  if (!isDbReady || !isSplashFinished) {
    return (
      <CustomSplashScreen 
        onFinish={() => setIsSplashFinished(true)} 
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <AuthProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </AuthProvider>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default App;

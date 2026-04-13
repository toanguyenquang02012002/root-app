import React, {useState} from 'react';
import {SafeAreaView, StatusBar, StyleSheet, useColorScheme} from 'react-native';
import {MiniAppMenu} from './components/MiniAppMenu';
import {MiniAppContainer} from './components/MiniAppContainer';

function App(): React.ReactElement {
  const isDarkMode = useColorScheme() === 'dark';
  const [currentApp, setCurrentApp] = useState<string | null>(null);

  return (
    <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {currentApp ? (
        <MiniAppContainer appId={currentApp} onBack={() => setCurrentApp(null)} />
      ) : (
        <MiniAppMenu onSelectApp={setCurrentApp} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  containerDark: {
    backgroundColor: '#1a1a2e',
  },
});

export default App;

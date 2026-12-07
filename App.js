import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ImageBackground } from 'react-native';

import MainScreen from './screens/MainScreen';
import AboutScreen from './screens/AboutScreen';

export default function App() {
  // which screen is showing right now ('Main' or 'About')
  const [currentScreen, setCurrentScreen] = useState('Main');
  // is the drawer open or closed
  const [drawerOpen, setDrawerOpen] = useState(false);

  // changes the screen and closes the drawer
  function goTo(screenName) {
    setCurrentScreen(screenName);
    setDrawerOpen(false);
  }

  return (
    <ImageBackground source={require('./assets/bg.png')} style={styles.app} resizeMode="cover">
      {/* top bar with the menu button */}
      <View style={styles.header}>
        <Pressable onPress={() => setDrawerOpen(true)}>
          <Text style={styles.menuButton}>☰</Text>
        </Pressable>
        <Text style={styles.headerTitle}>{currentScreen}</Text>
      </View>

      {/* show the screen that is picked */}
      {currentScreen === 'Main' ? (
        <MainScreen />
      ) : (
        <AboutScreen goToMain={() => goTo('Main')} />
      )}

      {/* the drawer, only shows when drawerOpen is true */}
      {drawerOpen && (
        <View style={styles.overlay}>
          <View style={styles.drawer}>
            <Text style={styles.drawerTitle}>Menu</Text>
            <Pressable onPress={() => goTo('Main')}>
              <Text style={styles.drawerItem}>Main</Text>
            </Pressable>
            <Pressable onPress={() => goTo('About')}>
              <Text style={styles.drawerItem}>About</Text>
            </Pressable>
          </View>
          {/* tapping the dark area closes the drawer */}
          <Pressable style={styles.closeArea} onPress={() => setDrawerOpen(false)} />
        </View>
      )}
    </ImageBackground>
  );
}

// colours picked from my background picture
const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: '#FFFDF8' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 12,
    paddingHorizontal: 15,
    backgroundColor: 'rgba(255, 253, 248, 0.97)',
    borderBottomWidth: 1,
    borderColor: '#EFC7B0',
  },
  menuButton: { fontSize: 26, color: '#55663A', marginRight: 15 },
  headerTitle: { fontFamily: 'sans-serif', fontSize: 20, fontWeight: 'bold', color: '#55663A' },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, flexDirection: 'row' },
  drawer: {
    width: 250,
    backgroundColor: '#FFFDF8',
    paddingTop: 50,
    paddingHorizontal: 20,
    borderRightWidth: 1,
    borderColor: '#EFC7B0',
  },
  drawerTitle: {
    fontFamily: 'sans-serif',
    fontSize: 22,
    fontWeight: 'bold',
    color: '#D27FB6',
    marginBottom: 20,
  },
  drawerItem: {
    fontFamily: 'sans-serif',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#55663A',
    paddingVertical: 12,
  },
  closeArea: { flex: 1, backgroundColor: 'rgba(85, 102, 58, 0.25)' },
});
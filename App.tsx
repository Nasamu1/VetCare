import React from 'react';
import {StatusBar, View, StyleSheet} from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import {COLORS} from './src/styles/theme';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.primary}
        animated
      />
      <AppNavigator />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.background},
});

import React from 'react';

import {
  Text,
  SafeAreaView, // TODO: Replace with react-native-safe-area-context after learning basics
  StyleSheet,
} from 'react-native';

const Calculator: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text>Hello Calculator</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // Centers vertically
    alignItems: 'center', // Centers horizontally
  },
});

export default Calculator;


import { getAuth, signInAnonymously } from '@react-native-firebase/auth';
import { useEffect, useState } from 'react';
import {
  Button,
  StyleSheet,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import SensorScreen from './SensorScreen';
import ProductScreen from './ProductScreen';

function App() {

  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [tab, setTab] = useState('sensor');
  useEffect(() => {
    signInAnonymously(getAuth())
      .then(() => {
        console.log('User signed in anonymously');
      })
      .catch(error => {
        if (error.code === 'auth/operation-not-allowed') {
          console.log('Enable anonymous in your firebase console.');
        }
        console.error(error);
      });
  }, []);
  return (
    <View
      style={[
        styles.container,
        { paddingTop: safeAreaInsets.top, paddingBottom: safeAreaInsets.bottom, backgroundColor: '#fff' },
      ]}
    >
      <View>
        <Button title="Sensor" onPress={() => setTab('sensor')} />
        <Button title="Products" onPress={() => setTab('products')} />
      </View>
      {tab === 'sensor' ?<SensorScreen/> : <ProductScreen />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;

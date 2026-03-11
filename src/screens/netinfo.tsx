/* eslint-disable react-native/no-inline-styles */
import React, {useEffect, ReactNode} from 'react';
import {View, Text, StyleSheet, SafeAreaView} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import {useConnection} from '../hooks/useStateManagers';
import LottieView from 'lottie-react-native';
import Button from '../components/button';
import color from '../navigators/color';

// Offline error screen component
const OfflineErrorScreen = () => {
  const {isConnected, setConnected}: any = useConnection();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.errorBox}>
        <View style={{width: 280, height: 180}}>
          <LottieView
            source={require('../assets/animations/Loading.json')}
            autoPlay
            loop
            style={{flex: 1}}
          />
        </View>
        <Text style={styles.errorTitle}>No Internet Connection</Text>
        <Text style={styles.errorMessage}>
          Please check your internet connection and try again.
        </Text>
        <Button
          text={'Try Again'}
          action={() => setConnected(!isConnected)}
          style={styles.login}
        />
      </View>
    </SafeAreaView>
  );
};

// Wrapper component to check connectivity
const InternetConnectivityWrapper = ({children}: {children: ReactNode}) => {
  const {isConnected, setConnected}: any = useConnection();
  useEffect(() => {
    console.log(isConnected);
    // Subscribe to network state updates
    const unsubscribe = NetInfo.addEventListener((state: any) => {
      setConnected(state.isConnected);
    });

    // Unsubscribe on component unmount
    return () => unsubscribe();
  }, [isConnected, setConnected]);

  // Render the error screen if offline, otherwise render the app
  return isConnected ? children : <OfflineErrorScreen />;
};

// Styles for the offline error screen
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  errorBox: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    alignItems: 'center',
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#dc2626',
    marginBottom: 10,
  },
  errorMessage: {
    fontSize: 16,
    color: '#4b5563',
    textAlign: 'center',
  },
  login: {
    width: 120,
    borderRadius: 8,
    backgroundColor: color.green,
    marginTop: 10,
  },
});

export default InternetConnectivityWrapper;

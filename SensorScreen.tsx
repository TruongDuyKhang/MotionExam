import React, { useEffect, useState } from 'react';
import { Button, NativeEventEmitter, NativeModules, Text, View } from 'react-native';

const { MotionPackage } = NativeModules;

export default function SensorScreen() {
  const [info, setInfo] = useState<any>({});

  useEffect(() => {
    const loadStatus = () => {
   MotionPackage.getDeviceStatus().then((res: any) => {
      setInfo(res);
    });

    const eventEmitter = new NativeEventEmitter(MotionPackage);
    let eventListener = eventEmitter.addListener('MotionPackage', event => {
      MotionPackage.getCurrentMotion();
    });

    return () => {
      eventListener.remove();
      MotionPackage.stopTracking();
    };
  };

  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      
      <Text>Motion sensor tracker</Text>
      <Text>X: {info.x}</Text>
      <Text>Y: {info.y}</Text>
      <Text>Z: {info.z}</Text>
      <Text>Magnitude: {info}</Text>
      <Text>Shake Count: {info}</Text>

      <Button
        title="Start Tracking"
        onPress={() => MotionPackage.startTracking()}
      />
      <Button
        title="Stop Tracking"
        onPress={() => MotionPackage.stopTracking()}
      />
    </View>
  );
}

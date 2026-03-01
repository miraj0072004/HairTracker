import React, { useMemo, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ConsentScreen } from './src/screens/ConsentScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { CaptureScreen } from './src/screens/CaptureScreen';
import { TimelineScreen } from './src/screens/TimelineScreen';
import { TreatmentScreen } from './src/screens/TreatmentScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [session, setSession] = useState({ userId: null, consentAccepted: false });

  const sharedProps = useMemo(
    () => ({
      session,
      setSession
    }),
    [session]
  );

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!session.consentAccepted ? (
          <Stack.Screen name="Consent" options={{ title: 'Consent & Disclaimer' }}>
            {(props) => <ConsentScreen {...props} {...sharedProps} />}
          </Stack.Screen>
        ) : !session.userId ? (
          <Stack.Screen name="Profile" options={{ title: 'Create Profile' }}>
            {(props) => <ProfileScreen {...props} {...sharedProps} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Dashboard" options={{ title: 'HairTracker' }}>
              {(props) => <DashboardScreen {...props} {...sharedProps} />}
            </Stack.Screen>
            <Stack.Screen name="Capture" options={{ title: 'Capture Progress Photo' }}>
              {(props) => <CaptureScreen {...props} {...sharedProps} />}
            </Stack.Screen>
            <Stack.Screen name="Timeline" options={{ title: 'Progress Timeline' }}>
              {(props) => <TimelineScreen {...props} {...sharedProps} />}
            </Stack.Screen>
            <Stack.Screen name="Treatment" options={{ title: 'Treatment Tracker' }}>
              {(props) => <TreatmentScreen {...props} {...sharedProps} />}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

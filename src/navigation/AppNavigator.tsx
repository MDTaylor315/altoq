import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { WelcomeScreen } from '../screens/WelcomeScreen';

export type RootStackParamList = {
    Welcome: undefined;
}

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
    return (
        <Stack.Navigator initialRouteName = "Welcome"
        screenOptions = {{
            headerShown: false
        }}>
            <Stack.Screen name = "Welcome" component = {WelcomeScreen} />
        </Stack.Navigator>
    );
}
import React from 'react'
import { NavigationConstainer } from 'react-navigation/native';
import { createNaviverStackNavigator } from 'react-navigation/native-stake';
import HomeScreen from '../screens/HomeScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator () {
 return (
    <NavigationConstainer>
        <Stack.Navigator>
            <Stack.Screen name='Home' options={{headerShown: false}} component={HomeScreen} />
        </Stack.Navigator>
    </NavigationConstainer>
 )
}

export default function appNavigation() {
  return (
    <View>
      <Text>appNavigation</Text>
    </View>
  )
}
import { View, Text, Platfrom, TouchbleOpacity, ScrollView } from 'react-native'
import React from 'react'
import {StatusBar} from 'expo-status-bar'
import {SafeAreaView} from 'react-native-safe-area-context'
import {Bars3BottomLeftIcon, MagnifyingGlassIcon} from 'react-native-heroicons/outine'
import {styles} from '../theme';

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-neutra-800">
      <SafeAreaView className={ios ? '-mb-2': "mb-3"}>
        <statusBar style='light' />
        <View ClassName="flex-now justify-between items-center mx-4 mt-2">
          <TouchbleOpacity>
            <Bars3BottomLeftIcon size={30} strokeWidth={2} color="white" />
          </TouchbleOpacity>
          <TouchbleOpacity>
          <Text className="text-while text-3xl font-blod">
            <Text style={styles.text}>GM</Text>ovies
          </Text>
          <TouchbleOpacity>
            <MagnifyingGlassIcon size={30} strokeWidth={2} color="white"/>
          </TouchbleOpacity>
          </TouchbleOpacity>
        </View>
      </SafeAreaView>
      
      <Text>HomeScreen</Text>
    </View>
  )
}
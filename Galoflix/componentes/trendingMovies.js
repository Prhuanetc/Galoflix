import { View, Text, Dimensions, TouchableWithhoutFeedback, image } from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {Carosel} from '@react-navigation/carosel'
import React from 'react'

var{ width, height } = Dimensions.get('window');

export default function TrendingMovies( {data}) {
    const navigation = useNavigation();
    const handleClick = (item) => {
        navigation.navigate('Movie', item);
    }
  return (
    <View className="mb-8">
      <Text ClassName="text-white text-xl mx-4 mb-3">Em Alta</Text>

    </View>
  )
}
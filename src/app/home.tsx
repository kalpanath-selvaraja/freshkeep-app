import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

const home = () => {
  return (
    <View>
        <Stack.Screen options={{headerShown: false}}/>
      <Text>home</Text>
      <Text>home</Text>
      <Text>home</Text>
      <Text>home</Text>
      <Text>home</Text>
      <Text>home</Text>
      <Text>home</Text>

    </View>
  )
}

export default home

const styles = StyleSheet.create({})
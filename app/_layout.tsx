import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AppLayout(){

  return (
    <SafeAreaView style={{flex:1, backgroundColor:'#fff'}}>
      <StatusBar barStyle={'dark-content'} />
   <Stack screenOptions={{headerShown: false, headerShadowVisible: false, headerBackVisible: false}}>
    <Stack.Screen 
    name='(tabs)'
    />
   </Stack>
    </SafeAreaView>
  )
}
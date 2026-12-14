import MaterialIcons from '@react-native-vector-icons/material-icons';
import { Tabs } from "expo-router";




export default function TabsLayout(){


    return (

<Tabs
  screenOptions={{
    headerShown: false,
    headerShadowVisible: false,

    tabBarStyle: {
      borderTopWidth: 0,
      elevation: 0, 
      shadowOpacity: 0, 
      height: 64,
      position: 'absolute',
      bottom: 16,
      left: 20, 
      right: 20,
      borderRadius: 32,
      paddingBottom: 0, 
      marginHorizontal: 30
    },

    tabBarItemStyle: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 64,
      paddingVertical: 0,
    },

    tabBarIconStyle: {
      marginTop: 0,
      marginBottom: 2,
    },

    tabBarLabelStyle: {
      marginBottom: 0,
      fontSize: 12,
    },
  }}
>

            <Tabs.Screen
            name="camera"
            options={{
                tabBarLabel: "Câmera",
                tabBarIcon: ({color,size})=><MaterialIcons name="camera" color={color} size={size} />,
            }}
            />

             <Tabs.Screen
            name="foto"
            options={{
                tabBarLabel: "Galeria",
                tabBarIcon: ({color,size})=><MaterialIcons name="photo-album" color={color} size={size} />,
            }}
            />
        </Tabs>
    );
}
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
                boxShadow: 'none',
                height:'auto'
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
import { Tabs } from 'expo-router'
import { Colors } from '../../constants/Colors'
import { useColorScheme } from 'react-native'
import { Ionicons } from '@expo/vector-icons';

const DashboardLayout = () => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <Tabs
        screenOptions = {{ headerShown: false, tabBarStyle: {
            backgroundColor: theme.navBackground,
            paddingTop: 10,
            height: 90
        },
        tabBarActiveTintColor: theme.iconColorFocused,
        tabBarInactiveTintColor: theme.iconColor,
    }}
    >
        <Tabs.Screen name = 'profile' options = {{ 
        title: 'Profile', 
        tabBarIcon: ({focused}) => (
            <Ionicons
                size = {24}
                name = {focused ? 'person-circle' : 'person-circle-outline'}
                color = {theme.iconColor}
            />
        ) }}/>
        <Tabs.Screen name = 'book' options = {{ 
            title: 'Book',
            tabBarIcon: ({focused}) => (
                <Ionicons
                    size = {24}
                    name = {focused ? 'book' : 'book-outline'}
                    color = {theme.iconColor}
                />
            ) }}/>
        <Tabs.Screen name = 'create' options = {{ 
            title: 'Create',
            tabBarIcon: ({focused}) => (
                <Ionicons
                    size = {24}
                    name = {focused ? 'create' : 'create-outline'}
                    color = {theme.iconColor}
                />
            ) }}/>
    </Tabs>
  )
}

export default DashboardLayout
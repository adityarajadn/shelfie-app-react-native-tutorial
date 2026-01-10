import { Slot, Stack } from 'expo-router';
import { StyleSheet, Text, useColorScheme, View} from 'react-native';
import { Colors } from '../constants/Colors';

const RootLayout = () => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme] ?? Colors.light;

    return (
        <Stack screenOptions = {{
            headerStyle: { backgroundColor: theme.navBackground },
            headerTintColor: theme.title,
        }}>
            <Stack.Screen name = 'index' options = {{ title: 'Home', headerShown: false}} />
            <Stack.Screen name = 'about' options = {{ title: 'About Us', headerShown: false}}/>
            <Stack.Screen name = 'contact' options = {{ title: 'Contact Us', headerShown: false }}/>
        </Stack>
    )
}

export default RootLayout

const styles = StyleSheet.create({

})
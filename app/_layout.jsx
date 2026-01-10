import { Slot, Stack } from 'expo-router';
import { StyleSheet, Text, View} from 'react-native';

const RootLayout = () => {
    return (
        <Stack screenOptions = {{
            headerStyle: { backgroundColor: 'purple' },
            headerTintColor: 'white',
        }}>
            <Stack.Screen name = 'index' options = {{ title: 'Home' }} />
            <Stack.Screen name = 'about' options = {{ title: 'About Us', headerShown: false}}/>
            <Stack.Screen name = 'contact' options = {{ title: 'Contact Us', headerShown: false }}/>
        </Stack>
    )
}

export default RootLayout

const styles = StyleSheet.create({

})
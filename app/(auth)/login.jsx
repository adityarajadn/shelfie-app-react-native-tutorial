import { StyleSheet, Pressable, Text } from 'react-native'
import  { Link } from 'expo-router'
import { Colors } from '../../constants/Colors'

import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import Spacer from '../../components/Spacer'
import ThemedButton from '../../components/ThemedButton'

const Login = () => {

    const handleSubmit = () => {
        console.log("Login pressed")
    }

  return (
    <ThemedView style = {styles.container}>
        <Spacer/>
        <ThemedText title = {true} style = {styles.title}>
            Login to Your Account
        </ThemedText>

        <Spacer/>
        <ThemedButton onPress={handleSubmit}>
            <Text style = {{color: '#f2f2f2'}}>
                Login
            </Text>
        </ThemedButton>

        <Spacer height = {100}/>
        <Link href = "/register" style = {styles.link}>
            <ThemedText>
                Register instead
            </ThemedText>
        </Link>
    </ThemedView>
  )
}

export default Login

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontWeight: 'bold',
        fontSize: 18,
    },
    btn: {
        backgroundColor: Colors.primary,
        padding: 15,
        borderRadius: 5,
    },
    pressed: {
        opacity: 0.8,
    }, link: {
        padding: 10,
        backgroundColor: 'purple',
        color: 'white',
        borderRadius: 5,
    }
})
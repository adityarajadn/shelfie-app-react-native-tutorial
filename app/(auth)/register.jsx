import { StyleSheet, Text } from 'react-native'
import  { Link } from 'expo-router'

import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import Spacer from '../../components/Spacer'
import ThemedButton from '../../components/ThemedButton'

const Register = () => {

    const handleSubmit = () => {
        console.log("Register pressed")
    }

  return (
    <ThemedView style = {styles.container}>
        <Spacer/>
        <ThemedText title = {true} style = {styles.title}>
            Register to Your Account
        </ThemedText>

        <Spacer/>
        <ThemedButton onPress={handleSubmit}>
            <Text style = {{color: '#f2f2f2'}}>
                Register
            </Text>
        </ThemedButton>

        <Spacer height = {100}/>
        <Link href = "/login" style = {styles.link}>
            <ThemedText>
                Login instead
            </ThemedText>
        </Link>
    </ThemedView>
  )
}

export default Register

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
    img: {
        marginVertical: 20,
    },
    link: {
        padding: 10,
        backgroundColor: 'purple',
        color: 'white',
        borderRadius: 5,
    }
})
import { StyleSheet, Keyboard, Text, TouchableWithoutFeedback } from 'react-native'
import  { Link } from 'expo-router'
import { Colors } from '../../constants/Colors'
import { useState } from 'react'
import { useUser } from '../../hooks/useUser'

import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import Spacer from '../../components/Spacer'
import ThemedButton from '../../components/ThemedButton'
import ThemedTextInput from '../../components/ThemedTextInput'

const Register = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const { register } = useUser()

    const handleSubmit = async () => {
        try {
            await register(email, password)
            console.log('current user: ', user)
        } catch (error) {
            
        }
    }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ThemedView style = {styles.container}>
            <Spacer/>
            <ThemedText title = {true} style = {styles.title}>
                Register to Your Account
            </ThemedText>

            <Spacer/>
            <ThemedTextInput 
                style = {{width: '80%', marginBottom: 20}}
                placeholder = "Email"
                onChangeText = {setEmail}
                value = {email}
            />

            <Spacer height={5}/>
            <ThemedTextInput 
                style = {{width: '80%', marginBottom: 20}}
                placeholder = "Password"
                onChangeText = {setPassword}
                value = {password}
                secureTextEntry = {true}
            />

            <Spacer height={10}/>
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
    </TouchableWithoutFeedback>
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
        textDecorationLine: 'underline',
    }
})
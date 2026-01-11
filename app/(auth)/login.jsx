import { StyleSheet, Keyboard, Text, TouchableWithoutFeedback } from 'react-native'
import  { Link } from 'expo-router'
import { Colors } from '../../constants/Colors'
import { useState } from 'react'

import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import Spacer from '../../components/Spacer'
import ThemedButton from '../../components/ThemedButton'
import ThemedTextInput from '../../components/ThemedTextInput'
import { useUser } from '../../hooks/useUser'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const { login } = useUser()

    const handleSubmit = async () => {
        try {
            await login(email, password)
        } catch (error) {
            
        }
    }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ThemedView style = {styles.container}>
            <Spacer/>
            <ThemedText title = {true} style = {styles.title}>
                Login to Your Account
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
    </TouchableWithoutFeedback>
    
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
        textDecorationLine: 'underline',
    }
})
import { StyleSheet } from 'react-native'
import React from 'react'
import  { Link } from 'expo-router'

import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import ThemedCard from '../../components/ThemedCard'
import Spacer from '../../components/Spacer'

const Login = () => {
  return (
    <ThemedView style = {styles.container}>
        <Spacer/>
        <ThemedText title = {true} style = {styles.title}>
            Login to Your Account
        </ThemedText>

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
    img: {
        marginVertical: 20,
    },
    link: {
        padding: 10,
        backgroundColor: 'blue',
        color: 'white',
        borderRadius: 5,
    }
})
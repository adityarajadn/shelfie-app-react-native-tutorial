import { StyleSheet } from 'react-native'
import React from 'react'
import  { Link } from 'expo-router'

import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import ThemedCard from '../../components/ThemedCard'
import Spacer from '../../components/Spacer'

const register = () => {
  return (
    <ThemedView style = {styles.container}>
        <Spacer/>
        <ThemedText title = {true} style = {styles.title}>
            Register to Your Account
        </ThemedText>

        <Spacer height = {100}/>
        <Link href = "/login" style = {styles.link}>
            <ThemedText>
                Login instead
            </ThemedText>
        </Link>
    </ThemedView>
  )
}

export default register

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
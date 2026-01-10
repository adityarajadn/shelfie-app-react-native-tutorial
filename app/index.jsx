import { StyleSheet, Text, View, Image } from "react-native";
import { Link } from "expo-router";

import Logo from '../assets/img/logo_light.png'
import ThemedView from '../components/ThemedView'
import ThemedLogo from "../components/ThemedLogo";
import Spacer from "../components/Spacer";
import ThemedText from "../components/ThemedText";

const Home = () => {
    return (
        <ThemedView style = {styles.container}>
            {/*Logo sesuai Tema */}
            <ThemedLogo/>

            <ThemedText style = {styles.title} title = {true}>
                The Number 1
            </ThemedText>

            <Spacer height = {20}/>
            <ThemedText >Reading List App</ThemedText>
            <Spacer height = {20}/>

            <View style = {{ flexDirection: 'column', gap: 10 }}>
                <Link href="/login" style = {styles.link}>Login</Link>
                <Link href="/register" style = {[styles.link, {backgroundColor: 'blue'}]}>Register</Link>
            </View>

            <Link href="/profile" style = {[styles.link, {backgroundColor: 'blue'}]}>Profile Page</Link>
            
        </ThemedView>
    )
}

export default Home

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
        textAlign: 'center',
        fontWeight: 'bold',
    }
})
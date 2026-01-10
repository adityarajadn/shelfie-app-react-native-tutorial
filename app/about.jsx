import { StyleSheet, Text, View, Image, useColorScheme } from "react-native";
import { Link } from "expo-router";
import { Colors } from '../constants/Colors';

const About = () => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme] ?? Colors.light;

    return (
        <View style = {[styles.container, { backgroundColor: theme.background }]}>
            <Text style = {[styles.title, { color: theme.text}]}>About Page</Text>

            <Link href="/" style = {[styles.link, { backgroundColor: Colors.primary}]}>Go Back Home</Link>
        </View>
    )
}

export default About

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
    link: {
        padding: 10,
        backgroundColor: 'purple',
        color: 'white',
        borderRadius: 5,
    }
})

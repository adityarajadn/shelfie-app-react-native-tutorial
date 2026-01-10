import { StyleSheet, Text, View, Image } from "react-native";
import { Link } from "expo-router";

const Contact = () => {
    return (
        <View style = {styles.container}>
            <Text style = {styles.title}>Contact Page</Text>

            <Link href="/" style = {[styles.link, {backgroundColor: 'blue'}]}>Go Back Home</Link>
        </View>
    )
}

export default Contact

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

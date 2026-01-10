import { StyleSheet, Text, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Logo from '../assets/img/logo_light.png'

const Home = () => {
    return (
        <SafeAreaView style = {styles.container}>
            <Image source = {Logo} style = {styles.img}/>

            <Text style = {[styles.title, { color: 'purple' }]}>The Number 1</Text> 
            <Text style = {{ marginTop: 10, marginBottom: 30 }}>Reading List App</Text>

            {/* <View style = {styles.card}>
                <Text>Hello, this is a card.</Text>
            </View> */}
        </SafeAreaView>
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
    // card: {
    //     backgroundColor: '#eee',
    //     padding: 20,
    //     borderRadius: 10,
    //     shadowColor: '#000',
    // },
    img: {
        marginVertical: 20,
    }
})
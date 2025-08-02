import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Button, Icon } from 'react-native-paper';

const Splash_1 = ({ navigation }) => {

    useEffect(() => {
        const x = AsyncStorage.getItem('user').then((data) => { data ? navigation.navigate('home') : "" }).catch((err) => console.log('Fetech Error', err))
        // console.log(x, "XSSSS")
    }, [])


    // useEffect(() => {
    //     setTimeout(() => {
    //         navigation.replace('home');
    //     }, 2000);
    // }, []);

    return (
        <View style={styles.container}>

            <Image
                source={{ uri: 'https://images.unsplash.com/photo-1528122819723-9dca3a31295d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c3VzdGFpbmFiaWxpdHl8ZW58MHx8MHx8fDA%3D' }}
                style={[styles.fullscreenImage]} // Adjust opacity as needed
                resizeMode="cover"
            />

            {/* Text on Top */}
            <View style={styles.overlay}>
                <Text style={styles.title}>SocietyCare</Text>
                <Text style={styles.subtitle}>Maintaining Peace & Cleanliness</Text>
            </View>
            <View style={styles.arrow}>

                <Button onPress={() => { navigation.navigate("splash2") }} style={styles.icon}>
                    <Icon color='white' source="arrow-right" size={30} />
                </Button>
            </View>


        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    fullscreenImage: {
        ...StyleSheet.absoluteFillObject,
        width: '100%',
        height: '100%',
    },
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)', // Optional: adds contrast behind text
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
    },
    subtitle: {
        fontSize: 18,
        color: 'white',
        marginTop: 10,
    },

    arrow: {
        // color:,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginLeft: 270,
        width: '100%',
        position: 'absolute',
        bottom: 20, // optional: place it at the bottom of the screen
    },


});

export default Splash_1;

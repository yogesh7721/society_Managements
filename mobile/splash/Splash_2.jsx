import { Link } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Button, Icon } from 'react-native-paper';

const Splash_2 = ({ navigation }) => {
    // useEffect(() => {
    //     setTimeout(() => {
    //         navigation.replace('home');
    //     }, 2000);
    // }, []);

    return (
        <View style={styles.container}>
            {/* First Fullscreen Image */}


            {/* Second Fullscreen Image (can overlay or fade-in if animated) */}
            <Image
                source={{ uri: 'https://images.unsplash.com/photo-1512531123205-560f5974e686?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YnVpbGRpbmclMjBjaXR5fGVufDB8fDB8fHww' }}
                style={[styles.fullscreenImage]} // Adjust opacity as needed
                resizeMode="cover"
            />

            {/* Text on Top */}
            <View style={styles.overlay}>
                <Text style={styles.title}>MySociety</Text>
                <Text style={styles.subtitle}>Your Society. Our Responsibility.</Text>
            </View>
            <View style={styles.arrow}>
                <Button onPress={() => { navigation.navigate("splash1") }} style={styles.icon}>
                    <Icon color='white' source="arrow-left" size={30} />
                </Button>
                <Button onPress={() => { navigation.navigate("splash3") }} style={styles.icon}>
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
        width: '100%',
        position: 'absolute',
        bottom: 20, // optional: place it at the bottom of the screen
    },
});

export default Splash_2;

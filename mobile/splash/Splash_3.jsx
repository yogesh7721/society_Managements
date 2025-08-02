import { Link } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Button, Icon } from 'react-native-paper';

const Splash_3 = ({ navigation }) => {


    return (
        <View style={styles.container}>
            {/* First Fullscreen Image */}
            <Image
                source={{ uri: 'https://images.unsplash.com/photo-1556983852-43bf21186b2a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3VzdGFpbmFibGUlMjBidWlsZGluZ3N8ZW58MHx8MHx8fDA%3D' }}
                style={styles.fullscreenImage}
                resizeMode="cover"
            />

            {/* Second Fullscreen Image (can overlay or fade-in if animated) */}
            {/* <Image
                source={{ uri: 'https://images.unsplash.com/photo-1512531123205-560f5974e686?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YnVpbGRpbmclMjBjaXR5fGVufDB8fDB8fHww' }}
                style={[styles.fullscreenImage, { opacity: 0.3 }]} // Adjust opacity as needed
                resizeMode="cover"
            /> */}

            {/* Text on Top */}
            <View style={styles.arrow}>
                <Button onPress={() => { navigation.navigate("splash2") }} style={styles.icon}>
                    <Icon color='white' source="arrow-left" size={30} />
                </Button>
                <Button onPress={() => { navigation.navigate("tenantlogin") }} style={styles.icon}>
                    <Icon color='white' source="arrow-right" size={30} />
                </Button>
                {/* <Button onPress={() => { navigation.navigate("bottom") }} style={styles.icon}>
                    <Icon color='white' source="arrow-right" size={30} />
                </Button> */}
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

export default Splash_3;

import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useGetTenantProfileQuery, useTenantLogoutMutation } from '../../mobileRedux/mobileApi/TenantApi';
import { useEffect } from 'react';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Profile = () => {
    const [tenantLogout, { isSuccess, isLoading, isError, eror }] = useTenantLogoutMutation()
    const [data, setData] = useState()

    const navigation = useNavigation();
    const user = {
        avatar: 'https://i.pravatar.cc/150?img=12',
    };

    useEffect(() => {
        const x = async () => {
            const profile = await AsyncStorage.getItem("user")
            setData(JSON.parse(profile))
        }
        x()
    }, []);

    useEffect(() => {
        if (isSuccess) {
            navigation.navigate("tenantlogin")
        }
    }, [isSuccess]);
    return (
        <SafeAreaView style={styles.container}>

            {/* Header */}
            <View>
                <Text>
                    {/* {JSON.stringify(data, null, 2)} */}
                </Text>
            </View>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Profile</Text>
                <Ionicons onPress={() => navigation.navigate("setting")} name="settings-outline" size={24} color="#4CAF50" />
            </View>

            {/* Profile Info */}
            <View style={styles.profileContainer}>
                <Image source={{ uri: user.avatar }} style={styles.avatar} />
                <Text style={styles.name}>{data?.name}</Text>
                <Text style={styles.flat}>Flat No: {data?.flatNumber}</Text>
            </View>

            {/* Details */}
            <View style={styles.infoBox}>
                <View style={{ flexDirection: "row" }}>
                    <Ionicons name="mail-outline" size={20} color="#4B5563" />
                    <Text style={styles.infoText}>{data?.email}</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <Ionicons name="call-outline" size={20} color="#4B5563" />
                    <Text style={styles.infoText}>{data?.mobile}</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <Ionicons name="male-outline" size={20} color="#4B5563" />
                    <Text style={styles.infoText}>{data?.gender}</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <Ionicons name="business-outline" size={20} color="#4B5563" />
                    <Text style={styles.infoText}>{data?.flatNumber}</Text>
                </View>
            </View>




            {/* Actions */}
            <TouchableOpacity style={styles.btn}>
                <Text style={styles.btnText}>Edit Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={async () => {
                    console.log("logout");
                    await AsyncStorage.removeItem("user")
                    tenantLogout()
                }}
                style={[styles.btn, { backgroundColor: '#EF4444' }]}
            >
                <Text style={styles.btnText}>Logout</Text>
            </TouchableOpacity>

        </SafeAreaView>
    );
};

export default Profile;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 20,
    },
    header: {
        marginTop: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    profileContainer: {
        alignItems: 'center',
        marginTop: 32,
        marginBottom: 24,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 12,
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111827',
    },
    flat: {
        color: '#6B7280',
        fontSize: 14,
    },
    infoBox: {
        gap: 10,
        backgroundColor: '#FFFFFF',
        padding: 14,
        borderRadius: 12,
        marginBottom: 12,
        elevation: 1,
    },
    infoText: {
        marginLeft: 10,
        fontSize: 16,
        color: '#374151',
    },
    btn: {
        backgroundColor: '#4CAF50',
        padding: 10,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
    },
    btnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

// import { View, Text, ScrollView, TouchableOpacity, StyleSheet, RefreshControl } from 'react-native';
// import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { useNavigation } from '@react-navigation/native';
// import { useGetTenantSelfComplaintQuery, useLazyGetTenantSelfComplaintQuery } from '../../mobileRedux/mobileApi/TenantApi';
// import { useEffect, useState } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const HomePage = () => {
//     const navigation = useNavigation();
//     const [getSelfComplaint, { data: update, isLoading }] = useLazyGetTenantSelfComplaintQuery();

//     const [data, setData] = useState()

//     useEffect(() => {
//         getSelfComplaint();
//     }, [])

//     useEffect(() => {
//         const x = async () => {
//             const profile = await AsyncStorage.getItem("user")
//             setData(JSON.parse(profile))
//         }
//         x()
//     }, [])

//     const services = [
//         {
//             icon: 'file-document-edit',
//             label: 'Complaint',
//             onPress: () => navigation.navigate('complaint'),
//         },
//         {
//             icon: 'credit-card',
//             label: 'Pay Dues',
//             onPress: () => { },
//         },
//         {
//             icon: 'calendar-month',
//             label: 'Events',
//             onPress: () => navigation.navigate("event"),
//         },
//         {
//             icon: 'account-group',
//             label: 'Visitors',
//             onPress: () => navigation.navigate('visitors'),
//         },
//         {
//             icon: 'bullhorn',
//             label: 'Notices',
//             onPress: () => navigation.navigate('notice'),
//         },
//         {
//             icon: 'lock',
//             label: 'Gate Pass',
//             onPress: () => navigation.navigate("gatepass")
//         },
//     ];


//     return (
//         <ScrollView refreshControl={<RefreshControl refreshing={isLoading} onRefresh={getSelfComplaint} />} >
//             <SafeAreaView style={styles.container}>
//                 {/* Header */}

//                 <View>
//                     {/* <Text>
//                     {JSON.stringify(data?.name, null, 2)}
//                 </Text> */}
//                 </View>
//                 <View style={styles.header}>
//                     <Text style={styles.headerTitle}>Welcome Green Valley Society</Text>
//                     <TouchableOpacity>
//                         <Ionicons onPress={() => navigation.navigate("profile")} name="person-circle" size={32} color="#4CAF50" />
//                     </TouchableOpacity>
//                 </View>

//                 <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
//                     {/* Greeting */}
//                     <Text style={styles.greeting}>Good Morning, {data?.name}  👋</Text>

//                     {/* Quick Stats */}
//                     <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsContainer}>
//                         {[
//                             {
//                                 icon: 'alert-circle-outline',
//                                 label: 'Complaints',
//                                 value: Array.isArray(update) ? update.length : update?.result?.length || 0,
//                             },
//                             { icon: 'wallet-outline', label: 'Due Amount', value: '₹1,500' },
//                             { icon: 'broom', label: 'Cleaning', value: 'Done' },
//                             { icon: 'tools', label: 'Active Jobs', value: 2 },
//                         ].map((item, index) => (
//                             <View key={index} style={styles.statCard}>
//                                 <MaterialCommunityIcons name={item.icon} size={24} color="#3B82F6" />
//                                 <Text style={styles.statLabel}>{item.label}</Text>
//                                 <Text style={styles.statValue}>{item.value}</Text>
//                             </View>
//                         ))}
//                     </ScrollView>


//                     {/* Services Grid */}
//                     <View style={styles.gridContainer}>
//                         {services.map((item, index) => (
//                             <TouchableOpacity key={index} style={styles.gridItem} onPress={item.onPress}>
//                                 <MaterialCommunityIcons name={item.icon} size={28} color="#4CAF50" />
//                                 <Text style={styles.gridLabel}>{item.label}</Text>
//                             </TouchableOpacity>
//                         ))}
//                     </View>

//                     {/* Notices Section */}
//                     <View style={styles.noticeSection}>
//                         <Text style={styles.noticeHeader}>Recent Notices</Text>
//                         {[
//                             { title: 'Water Cut on 15th May', date: 'May 14, 2025' },
//                             { title: 'Fire Drill at Clubhouse', date: 'May 16, 2025' },
//                         ].map((notice, index) => (
//                             <View key={index} style={styles.noticeCard}>
//                                 <Text style={styles.noticeTitle}>{notice.title}</Text>
//                                 <Text style={styles.noticeDate}>{notice.date}</Text>
//                             </View>
//                         ))}
//                     </View>
//                 </ScrollView>
//             </SafeAreaView >
//         </ScrollView>
//     );
// };

// export default HomePage;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#f3f4f6',
//     },
//     header: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         paddingHorizontal: 16,
//         paddingVertical: 16,
//         backgroundColor: '#ffffff',
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.05,
//         shadowRadius: 4,
//         elevation: 2,
//     },
//     headerTitle: {
//         padding: 10,
//         fontSize: 20,
//         fontWeight: 'bold',
//         color: "green",
//     },
//     content: {
//         paddingHorizontal: 16,
//     },
//     greeting: {
//         fontSize: 16,
//         fontWeight: '600',
//         color: '#374151',
//         marginTop: 16,
//     },
//     statsContainer: {
//         marginTop: 16,
//     },
//     statCard: {
//         backgroundColor: '#ffffff',
//         marginRight: 16,
//         padding: 16,
//         borderRadius: 16,
//         width: 160,
//         shadowColor: '#000',
//         shadowOpacity: 0.1,
//         shadowOffset: { width: 0, height: 2 },
//         shadowRadius: 4,
//         elevation: 2,
//     },
//     statLabel: {
//         marginTop: 8,
//         color: '#6b7280',
//     },
//     statValue: {
//         fontSize: 18,
//         fontWeight: 'bold',
//         color: '#1f2937',
//     },
//     gridContainer: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         justifyContent: 'space-between',
//         marginTop: 24,
//     },
//     gridItem: {
//         width: '30%',
//         backgroundColor: '#ffffff',
//         alignItems: 'center',
//         padding: 16,
//         borderRadius: 16,
//         marginBottom: 16,
//         shadowColor: '#000',
//         shadowOpacity: 0.08,
//         shadowOffset: { width: 0, height: 2 },
//         shadowRadius: 3,
//         elevation: 2,
//     },
//     gridLabel: {
//         marginTop: 8,
//         fontSize: 12,
//         color: '#374151',
//         textAlign: 'center',
//     },
//     noticeSection: {
//         marginTop: 24,
//     },
//     noticeHeader: {
//         fontSize: 18,
//         fontWeight: '600',
//         color: '#374151',
//         marginBottom: 8,
//     },
//     noticeCard: {
//         backgroundColor: '#ffffff',
//         padding: 16,
//         borderRadius: 16,
//         marginBottom: 12,
//         shadowColor: '#000',
//         shadowOpacity: 0.08,
//         shadowOffset: { width: 0, height: 2 },
//         shadowRadius: 3,
//         elevation: 2,
//     },
//     noticeTitle: {
//         fontWeight: '600',
//         color: '#1f2937',
//         fontSize: 14,
//     },
//     noticeDate: {
//         fontSize: 12,
//         color: '#6b7280',
//         marginTop: 4,
//     },
// });







import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    RefreshControl,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import {
    useLazyGetTenantSelfComplaintQuery,
} from '../../mobileRedux/mobileApi/TenantApi';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomePage = () => {
    const navigation = useNavigation();
    const [getSelfComplaint, { data: update, isLoading }] =
        useLazyGetTenantSelfComplaintQuery();

    const [data, setData] = useState();

    useEffect(() => {
        getSelfComplaint();
    }, []);

    useEffect(() => {
        const x = async () => {
            const profile = await AsyncStorage.getItem('user');
            setData(JSON.parse(profile));
        };
        x();
    }, []);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const services = [
        {
            icon: 'file-document-edit',
            label: 'Complaint',
            onPress: () => navigation.navigate('complaint'),
        },
        {
            icon: 'credit-card',
            label: 'Pay Dues',
            onPress: () => navigation.navigate('payment'), // replace with actual screen
        },
        {
            icon: 'calendar-month',
            label: 'Events',
            onPress: () => navigation.navigate('event'),
        },
        {
            icon: 'account-group',
            label: 'Visitors',
            onPress: () => navigation.navigate('visitors'),
        },
        {
            icon: 'bullhorn',
            label: 'Notices',
            onPress: () => navigation.navigate('notice'),
        },
        {
            icon: 'lock',
            label: 'Gate Pass',
            onPress: () => navigation.navigate('gatepass'),
        },
    ];

    return (
        <ScrollView
            refreshControl={
                <RefreshControl refreshing={isLoading} onRefresh={getSelfComplaint} />
            }
        >
            <SafeAreaView style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Welcome Green Valley Society</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('profile')}>
                        <Ionicons name="person-circle" size={32} color="#4CAF50" />
                    </TouchableOpacity>
                </View>

                <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                    {/* Greeting */}
                    <Text style={styles.greeting}>
                        {getGreeting()}, {data?.name} 👋
                    </Text>

                    {/* Profile Card */}
                    {/* <View style={styles.profileCard}>
                        <Text style={styles.profileName}>{data?.name}</Text>
                        <Text style={styles.profileInfo}>
                            Flat No: {data?.flatNo || 'A-101'}
                        </Text>
                        <Text style={styles.profileInfo}>{data?.email}</Text>
                    </View> */}

                    {/* Quick Stats */}
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.statsContainer}
                    >
                        {[
                            {
                                icon: 'alert-circle-outline',
                                label: 'Complaints',
                                value: Array.isArray(update)
                                    ? update.length
                                    : update?.result?.length || 0,
                            },
                            { icon: 'wallet-outline', label: 'Due Amount', value: '₹1,500' },
                            { icon: 'broom', label: 'Cleaning', value: 'Done' },
                            { icon: 'tools', label: 'Active Jobs', value: 2 },
                        ].map((item, index) => (
                            <View key={index} style={styles.statCard}>
                                <MaterialCommunityIcons
                                    name={item.icon}
                                    size={24}
                                    color="#3B82F6"
                                />
                                <Text style={styles.statLabel}>{item.label}</Text>
                                <Text style={styles.statValue}>{item.value}</Text>
                            </View>
                        ))}
                    </ScrollView>

                    {/* Services Grid */}
                    <View style={styles.gridContainer}>
                        {services.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                style={styles.gridItem}
                                onPress={item.onPress}
                            >
                                <MaterialCommunityIcons
                                    name={item.icon}
                                    size={28}
                                    color="#4CAF50"
                                />
                                <Text style={styles.gridLabel}>{item.label}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Recent Notices */}
                    <View style={styles.noticeSection}>
                        <Text style={styles.noticeHeader}>Recent Notices</Text>
                        {[
                            { title: 'Water Cut on 15th May', date: 'May 14, 2025' },
                            { title: 'Fire Drill at Clubhouse', date: 'May 16, 2025' },
                        ].map((notice, index) => (
                            <View key={index} style={styles.noticeCard}>
                                <Text style={styles.noticeTitle}>{notice.title}</Text>
                                <Text style={styles.noticeDate}>{notice.date}</Text>
                            </View>
                        ))}
                    </View>

                    {/* Upcoming Events */}
                    <View style={styles.noticeSection}>
                        <Text style={styles.noticeHeader}>Upcoming Events</Text>
                        {[
                            { title: 'Ganesh Festival', date: 'Sep 10, 2025' },
                            { title: 'AGM Meeting', date: 'Oct 1, 2025' },
                        ].map((event, index) => (
                            <View key={index} style={styles.noticeCard}>
                                <Text style={styles.noticeTitle}>{event.title}</Text>
                                <Text style={styles.noticeDate}>{event.date}</Text>
                            </View>
                        ))}
                    </View>
                </ScrollView>

                {/* Floating Add Button */}
                <TouchableOpacity
                    onPress={() => navigation.navigate('complaint')}
                    style={styles.floatingButton}
                >
                    <Ionicons name="add" size={28} color="#fff" />
                </TouchableOpacity>
            </SafeAreaView>
        </ScrollView>
    );
};

export default HomePage;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f3f4f6',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: '#ffffff',
        elevation: 2,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'green',
    },
    content: {
        paddingHorizontal: 16,
    },
    greeting: {
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginTop: 16,
    },
    profileCard: {
        backgroundColor: '#ffffff',
        padding: 12,
        borderRadius: 16,
        marginTop: 10,
        elevation: 1,
    },
    profileName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    profileInfo: {
        fontSize: 13,
        color: '#6b7280',
    },
    statsContainer: {
        marginTop: 16,
    },
    statCard: {
        backgroundColor: '#ffffff',
        marginRight: 16,
        padding: 16,
        borderRadius: 16,
        width: 160,
        elevation: 2,
    },
    statLabel: {
        marginTop: 8,
        color: '#6b7280',
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: 24,
    },
    gridItem: {
        width: '30%',
        backgroundColor: '#ffffff',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        marginBottom: 16,
        elevation: 2,
    },
    gridLabel: {
        marginTop: 8,
        fontSize: 12,
        color: '#374151',
        textAlign: 'center',
    },
    noticeSection: {
        marginTop: 24,
    },
    noticeHeader: {
        fontSize: 18,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
    },
    noticeCard: {
        backgroundColor: '#ffffff',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        elevation: 2,
    },
    noticeTitle: {
        fontWeight: '600',
        color: '#1f2937',
        fontSize: 14,
    },
    noticeDate: {
        fontSize: 12,
        color: '#6b7280',
        marginTop: 4,
    },
    floatingButton: {
        position: 'absolute',
        right: 20,
        bottom: 20,
        backgroundColor: '#4CAF50',
        borderRadius: 30,
        padding: 16,
        elevation: 5,
        zIndex: 10,
    },
});

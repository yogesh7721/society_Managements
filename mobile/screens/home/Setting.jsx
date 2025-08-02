// // SettingsScreen.js
// import React from 'react';
// import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
// import { Ionicons, MaterialIcons } from '@expo/vector-icons';
// import { useNavigation } from '@react-navigation/native';
// import { useTenantLogoutMutation } from '../../mobileRedux/mobileApi/TenantApi';

// const settingsOptions = [
//     { title: 'Profile Settings', icon: 'person', screen: 'ProfileSettings' },
//     { title: 'Change Password', icon: 'lock-closed', screen: 'ChangePassword' },
//     { title: 'Theme Mode', icon: 'contrast', screen: 'ThemeSettings' },
//     { title: 'Notification Settings', icon: 'notifications', screen: 'NotificationSettings' },
//     { title: 'Language Preferences', icon: 'language', screen: 'LanguageSettings' },
//     { title: 'My Flat Details', icon: 'home', screen: 'FlatDetails' },
//     { title: 'Payment Settings', icon: 'card', screen: 'PaymentSettings' },
//     { title: 'Document Vault', icon: 'folder', screen: 'Documents' },
//     { title: 'Contact Support', icon: 'help-circle', screen: 'Support' },
//     { title: 'Legal Information', icon: 'document-text', screen: 'Legal' },
//     { title: 'Feedback & Suggestions', icon: 'chatbox-ellipses', screen: 'Feedback' },
//     { title: 'Logout', icon: 'log-out', screen: 'Logout' },
//     { title: 'Delete Account', icon: 'trash', screen: 'DeleteAccount' },
// ];

// const Setting = () => {
//     const navigation = useNavigation();
//     const [tenantLogout, { isSuccess, isLoading, isError, eror }] = useTenantLogoutMutation()

//     return (
//         <View style={styles.container}>
//             <Text style={styles.header}>Settings ⚙️</Text>
//             <ScrollView showsVerticalScrollIndicator={false}>
//                 {settingsOptions.map((item, index) => (
//                     <TouchableOpacity
//                         key={index}
//                         style={styles.card}
//                         onPress={() => navigation.navigate(item.screen)}
//                     >
//                         <Ionicons name={item.icon} size={24} color="#4f46e5" style={styles.icon} />
//                         <Text style={styles.title}>{item.title}</Text>
//                         <MaterialIcons name="keyboard-arrow-right" size={24} color="#9ca3af" />
//                     </TouchableOpacity>
//                 ))}
//                 <Text style={styles.version}>App Version: v1.2.0</Text>
//             </ScrollView>
//         </View>
//     );
// };

// export default Setting;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         padding: 20,
//         backgroundColor: '#f9fafb',
//     },
//     header: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         color: '#111827',
//         marginBottom: 20,
//         textAlign: 'center',
//     },
//     card: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         backgroundColor: '#fff',
//         padding: 16,
//         borderRadius: 16,
//         marginBottom: 12,
//         elevation: 2,
//         shadowColor: '#000',
//         shadowOpacity: 0.05,
//         shadowOffset: { width: 0, height: 2 },
//         shadowRadius: 4,
//     },
//     icon: {
//         marginRight: 12,
//     },
//     title: {
//         flex: 1,
//         fontSize: 16,
//         color: '#1f2937',
//     },
//     version: {
//         marginTop: 24,
//         textAlign: 'center',
//         fontSize: 14,
//         color: '#9ca3af',
//     },
// });



// <TouchableOpacity
//     onPress={async () => {
//         console.log("logout");
//         await AsyncStorage.removeItem("user")
//         tenantLogout()
//     }}
//     style={[styles.btn, { backgroundColor: '#EF4444' }]}
// >
//     <Text style={styles.btnText}>Logout</Text>
// </TouchableOpacity>









import React from 'react';
import {
    View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTenantLogoutMutation } from '../../mobileRedux/mobileApi/TenantApi';

const settingsOptions = [
    { title: 'Profile Settings', icon: 'person', screen: 'ProfileSettings' },
    { title: 'Change Password', icon: 'lock-closed', screen: 'ChangePassword' },
    { title: 'Theme Mode', icon: 'contrast', screen: 'ThemeSettings' },
    { title: 'Notification Settings', icon: 'notifications', screen: 'NotificationSettings' },
    { title: 'Language Preferences', icon: 'language', screen: 'LanguageSettings' },
    { title: 'My Flat Details', icon: 'home', screen: 'FlatDetails' },
    { title: 'Payment Settings', icon: 'card', screen: 'PaymentSettings' },
    { title: 'Document Vault', icon: 'folder', screen: 'Documents' },
    { title: 'Contact Support', icon: 'help-circle', screen: 'Support' },
    { title: 'Legal Information', icon: 'document-text', screen: 'Legal' },
    { title: 'Feedback & Suggestions', icon: 'chatbox-ellipses', screen: 'Feedback' },
    // Removed Logout & DeleteAccount from list and added separately
];

const Setting = () => {
    const navigation = useNavigation();
    const [tenantLogout] = useTenantLogoutMutation();

    const handleLogout = async () => {
        try {
            await AsyncStorage.removeItem('user');
            await tenantLogout().unwrap();
            Alert.alert('Logou', 'You have been logged out')
            navigation.reset({ index: 0, routes: [{ name: 'tenantlogin' }] });
        } catch (error) {
            console.error("Logout failed", error);
            Alert.alert("Error", 'Failed to log out.Try again')
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Settings ⚙️</Text>
            <ScrollView showsVerticalScrollIndicator={false}>
                {settingsOptions.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.card}
                        onPress={() => navigation.navigate(item.screen)}
                    >
                        <Ionicons name={item.icon} size={24} color="#4f46e5" style={styles.icon} />
                        <Text style={styles.title}>{item.title}</Text>
                        <MaterialIcons name="keyboard-arrow-right" size={24} color="#9ca3af" />
                    </TouchableOpacity>
                ))}

                {/* Logout Button */}
                <TouchableOpacity
                    onPress={handleLogout}
                    style={[styles.card, { backgroundColor: '#fee2e2', marginTop: 12 }]}
                >
                    <Ionicons name="log-out-outline" size={24} color="#b91c1c" style={styles.icon} />
                    <Text style={[styles.title, { color: '#b91c1c' }]}>Logout</Text>
                </TouchableOpacity>

                {/* Delete Account (Optional button) */}
                <TouchableOpacity
                    onPress={() => navigation.navigate('DeleteAccount')}
                    style={[styles.card, { backgroundColor: '#fef2f2', marginTop: 12 }]}
                >
                    <Ionicons name="trash-outline" size={24} color="#dc2626" style={styles.icon} />
                    <Text style={[styles.title, { color: '#dc2626' }]}>Delete Account</Text>
                </TouchableOpacity>

                <Text style={styles.version}>App Version: v1.2.0</Text>
            </ScrollView>
        </View>
    );
};

export default Setting;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f9fafb',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 20,
        textAlign: 'center',
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
    },
    icon: {
        marginRight: 12,
    },
    title: {
        flex: 1,
        fontSize: 16,
        color: '#1f2937',
    },
    version: {
        marginTop: 24,
        textAlign: 'center',
        fontSize: 14,
        color: '#9ca3af',
    },
});

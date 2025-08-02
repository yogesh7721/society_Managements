import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';

const Visitor = () => {
    const [visitors, setVisitors] = useState([]);
    const [loading, setLoading] = useState(true);

    // Simulate fetching visitors
    useEffect(() => {
        const fetchVisitors = async () => {
            setLoading(true);

            // Simulated visitor data
            const data = [
                {
                    id: '1',
                    name: 'Ramesh Verma',
                    reason: 'Delivery',
                    date: '2025-05-16 10:45 AM',
                },
                {
                    id: '2',
                    name: 'Sunita Sharma',
                    reason: 'Relative Visit',
                    date: '2025-05-15 6:00 PM',
                },
                {
                    id: '3',
                    name: 'Electrician (Ajay)',
                    reason: 'Maintenance',
                    date: '2025-05-14 2:30 PM',
                },
            ];

            // Simulate delay
            setTimeout(() => {
                setVisitors(data);
                setLoading(false);
            }, 1000);
        };

        fetchVisitors();
    }, []);

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.reason}>Reason: {item.reason}</Text>
            <Text style={styles.date}>{item.date}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Visitor Records</Text>

            {loading ? (
                <ActivityIndicator size="large" color="#3498DB" />
            ) : (
                <FlatList
                    data={visitors}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <Text style={styles.empty}>No visitors found.</Text>
                    }
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        padding: 16,
        backgroundColor: '#F9F9F9'
    },
    heading:
    {
        fontSize: 22,
        marginTop: 30,
        fontWeight: 'bold',
        marginBottom: 16
    },
    card: {
        backgroundColor: '#fff',
        padding: 14,
        borderRadius: 10,
        marginBottom: 10,
        elevation: 2,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold'
    },
    reason: {
        fontSize: 14,
        color: '#555',
        marginVertical: 4
    },
    date: {
        fontSize: 12,
        color: '#888'
    },
    empty: {
        textAlign: 'center',
        color: '#888',
        marginTop: 40,
    },
});

export default Visitor;

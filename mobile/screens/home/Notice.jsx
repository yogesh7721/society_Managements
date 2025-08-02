import React from 'react';
import { View, FlatList, StyleSheet, Text, ActivityIndicator, RefreshControl } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';
import { useGetAllNoticeQuery } from '../../mobileRedux/mobileApi/TenantApi';
import { MaterialIcons } from '@expo/vector-icons';

const Notice = () => {
    const { data: notices, isLoading, isError, error, refetch, isFetching } = useGetAllNoticeQuery();

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#2e7d32" />
            </View>
        );
    }

    if (isError) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>Error fetching notices</Text>
                <Text style={styles.errorText}>{JSON.stringify(error)}</Text>
            </View>
        );
    }

    const renderItem = ({ item }) => (
        <Card style={styles.card} elevation={3}>
            <Card.Content>
                <View style={styles.cardHeader}>
                    <MaterialIcons name="announcement" size={24} color="#2e7d32" />
                    <Title style={styles.cardTitle}>{item.title}</Title>
                </View>
                <Paragraph style={styles.description}>{item.description}</Paragraph>

                <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 20 }}>
                    <Text style={styles.name}> Create by : {item.name} </Text>
                    <Text style={styles.date}>Category : {item.category}</Text>
                </View>
                <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                    <Text style={styles.date}>
                        Date : {item.date}
                    </Text>
                    <Text style={styles.date}>
                        ExpireDate : {item.expireDate}
                    </Text>
                </View>
            </Card.Content>
        </Card>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>📢 Notices</Text>
            {/* <Text>{JSON.stringify(notices, null, 2)}</Text> */}
            <FlatList
                data={notices}
                keyExtractor={(item) => item._id || item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={isFetching} onRefresh={refetch} />
                }
            />
        </View>
    );
};

export default Notice;


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9f9f9',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#fff',
    },
    heading: {
        fontSize: 26,
        fontWeight: '700',
        paddingHorizontal: 20,
        paddingTop: 35,
        paddingBottom: 10,
        color: '#2e7d32',
    },
    errorText: {
        color: 'red',
        textAlign: 'center',
        marginVertical: 10,
    },
    list: {
        padding: 16,
        paddingBottom: 30,
    },
    card: {
        marginBottom: 16,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 6,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    cardTitle: {
        fontSize: 18,
        marginLeft: 8,
        fontWeight: 'bold',
        color: '#2e7d32',
    },
    description: {
        fontSize: 15,
        color: '#333',
        marginTop: 4,
    },
    date: {
        marginTop: 10,
        color: '#777',
        fontSize: 12,
        textAlign: 'right',
    },
});



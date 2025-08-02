import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const EventCard = ({ title, date, time, location, description }) => {
    return (
        <Card style={styles.card} mode="elevated">
            <Card.Content>
                <Text style={styles.title}>{title}</Text>

                <View style={styles.row}>
                    <Icon name="calendar" size={18} color="#1976D2" />
                    <Text style={styles.text}>{date}</Text>
                </View>

                <View style={styles.row}>
                    <Icon name="clock-outline" size={18} color="#1976D2" />
                    <Text style={styles.text}>{time}</Text>
                </View>

                <View style={styles.row}>
                    <Icon name="map-marker" size={18} color="#1976D2" />
                    <Text style={styles.text}>{location}</Text>
                </View>

                <Text style={styles.description}>{description}</Text>
            </Card.Content>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        marginVertical: 10,
        borderRadius: 12,
        backgroundColor: '#E3F2FD',
    },
    title: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#0D47A1',
        marginBottom: 6,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 2,
    },
    text: {
        marginLeft: 6,
        fontSize: 14,
    },
    description: {
        marginTop: 8,
        fontSize: 13,
        color: '#424242',
    },
});

export default EventCard;

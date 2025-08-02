import React from 'react';
import { ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import EventCard from './EventCard';

const events = [
    {
        title: 'Ganesh Festival',
        date: '10 September 2025',
        time: '6:00 PM',
        location: 'Society Hall',
        description: 'Cultural evening with dance, music, and delicious food stalls.',
    },
    {
        title: 'Annual General Meeting (AGM)',
        date: '1 October 2025',
        time: '11:00 AM',
        location: 'Conference Room',
        description: 'Discussion on society budget and maintenance decisions.',
    },
    {
        title: 'Children’s Sports Day',
        date: '15 October 2025',
        time: '9:00 AM',
        location: 'Society Playground',
        description: 'Fun-filled games and races for kids with prizes.',
    },
    {
        title: 'Diwali Decoration Contest',
        date: '5 November 2025',
        time: '7:00 PM',
        location: 'Entire Society',
        description: 'Decorate your balcony and win exciting gifts.',
    },
    {
        title: 'Fire Safety Awareness Session',
        date: '20 November 2025',
        time: '4:00 PM',
        location: 'Clubhouse',
        description: 'Training by fire officials on handling emergencies.',
    },
    {
        title: 'Health Check-up Camp',
        date: '3 December 2025',
        time: '10:00 AM - 2:00 PM',
        location: 'Community Hall',
        description: 'Free health check-up for all society members.',
    },
    {
        title: 'Christmas Celebration',
        date: '24 December 2025',
        time: '6:30 PM',
        location: 'Open Lawn',
        description: 'Enjoy carols, Santa gifts, and dinner with neighbors.',
    },
    {
        title: 'New Year Celebration',
        date: '31 December 2025',
        time: '8:00 PM',
        location: 'Society Terrace',
        description: 'DJ Night, Food, and Countdown to welcome 2026!',
    },
    {
        title: 'Tree Plantation Drive',
        date: '12 January 2026',
        time: '9:00 AM',
        location: 'Garden Area',
        description: 'Let’s make our society greener together!',
    },
    {
        title: 'Republic Day Flag Hoisting',
        date: '26 January 2026',
        time: '8:00 AM',
        location: 'Main Gate',
        description: 'Join us for the flag hoisting and national anthem.',
    },
];

const Event = () => {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                {events.map((event, index) => (
                    <EventCard key={index} {...event} />
                ))}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#E3F2FD',
    },
    scrollContainer: {
        padding: 16,
    },
});

export default Event;

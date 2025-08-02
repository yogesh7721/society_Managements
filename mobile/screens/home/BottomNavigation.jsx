import * as React from 'react';
import { BottomNavigation, Text } from 'react-native-paper';
import HomePage from './HomePage';
import Notice from './Notice';
import Complaint from './Complaint';
import Visitors from './Visitors';

// const MusicRoute = () => <Text>Music</Text>;

const AlbumsRoute = () => <Text>Notice</Text>;

const RecentsRoute = () => <Text>Complaint</Text>;

const NotificationsRoute = () => <Text>Visitors</Text>;

const BottomTab = () => {
    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'music', title: 'Home', focusedIcon: 'home', },
        { key: 'notice', title: 'Notice', focusedIcon: 'album' },
        { key: 'complaint', title: 'Complaint', focusedIcon: 'history' },
        { key: 'visitors', title: 'Visitors', focusedIcon: 'bell', unfocusedIcon: 'bell-outline' },
    ]);

    const renderScene = BottomNavigation.SceneMap({
        music: HomePage,
        notice: Notice,
        complaint: Complaint,
        visitors: Visitors,
    });

    return (
        <BottomNavigation
            navigationState={{ index, routes }}
            onIndexChange={setIndex}
            renderScene={renderScene}
        />
    );
};

export default BottomTab;
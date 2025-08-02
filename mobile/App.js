import { StyleSheet, Text, View } from 'react-native'
import { PaperProvider } from 'react-native-paper/src'
import { NavigationContainer } from '@react-navigation/native'
import TenantLogin from './auth/authentication/TenantLogin'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Provider } from 'react-redux'
// import Splash_2 from './splash/Splash_2'
import Splash_1 from './splash/Splash_1'
import Splash_2 from './splash/Splash_2'
import Splash_3 from './splash/Splash_3'
import HomePage from './screens/home/HomePage'
import BottomTab from './screens/home/BottomNavigation'
import Notice from './screens/home/Notice'
import Complaint from './screens/home/Complaint'
import Visitors from './screens/home/Visitors'
import Profile from './screens/home/Profile'
import reduxStore from './mobileRedux/store'
import GatePass from './screens/home/GatePass'
import Event from './screens/home/Event'
import Setting from './screens/home/Setting'

const App = () => {
  const Stack = createNativeStackNavigator()
  return (
    <Provider store={reduxStore} >
      <PaperProvider >
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="splash1" component={Splash_1} />
            <Stack.Screen name="splash2" component={Splash_2} />
            <Stack.Screen name="splash3" component={Splash_3} />
            <Stack.Screen name="tenantlogin" component={TenantLogin} />
            <Stack.Screen name="bottom" component={BottomTab} />
            <Stack.Screen name="home" component={HomePage} />
            <Stack.Screen name="notice" component={Notice} />
            <Stack.Screen name="complaint" component={Complaint} />
            <Stack.Screen name="visitors" component={Visitors} />
            <Stack.Screen name="profile" component={Profile} />
            <Stack.Screen name="gatepass" component={GatePass} />
            <Stack.Screen name="event" component={Event} />
            <Stack.Screen name="setting" component={Setting} />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </Provider>
  )
}

export default App

const styles = StyleSheet.create({
  flex: 1,
  justifyContent: "center",
  alignItems: "center"
})
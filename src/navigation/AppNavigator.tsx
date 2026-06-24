import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import AppointmentsScreen from '../screens/AppointmentsScreen';
import HealthRecordsScreen from '../screens/HealthRecordsScreen';
import SymptomCheckerScreen from '../screens/SymptomCheckerScreen';
import ChatScreen from '../screens/ChatScreen';
import PaymentsScreen from '../screens/PaymentsScreen';

import {COLORS, LAYOUT} from '../styles/theme';

const PRIMARY = COLORS.primary;

type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Main: undefined;
};

type BottomTabParamList = {
  Home: undefined;
  Appointments: undefined;
  Health: undefined;
  Symptoms: undefined;
  Chat: undefined;
  Payments: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<BottomTabParamList>();

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#FFFFFF',
  },
};

const tabIconEmoji = (routeName: string) => {
  switch (routeName) {
    case 'Home':
      return '🏠';
    case 'Appointments':
      return '📅';
    case 'Health':
      return '🏥';
    case 'Symptoms':
      return '🔍';
    case 'Chat':
      return '💬';
    case 'Payments':
      return '💳';
    default:
      return '•';
  }
};

const MainTabs: React.FC = () => (
  <Tab.Navigator
    screenOptions={({route}) => ({
      headerStyle: styles.header,
      headerTintColor: PRIMARY,
      headerTitleStyle: styles.headerTitle,
      tabBarActiveTintColor: PRIMARY,
      tabBarInactiveTintColor: '#777',
      tabBarStyle: styles.tabBar,
      tabBarIcon: ({color}) => (
        <Text style={[styles.tabIcon, {color}]}>
          {' '}
          {tabIconEmoji(route.name)}{' '}
        </Text>
      ),
      headerShadowVisible: false,
    })}>
    <Tab.Screen name="Home" component={HomeScreen} options={{title: 'Home'}} />
    <Tab.Screen
      name="Appointments"
      component={AppointmentsScreen}
      options={{title: 'Appointments'}}
    />
    <Tab.Screen
      name="Health"
      component={HealthRecordsScreen}
      options={{title: 'Health Records'}}
    />
    <Tab.Screen
      name="Symptoms"
      component={SymptomCheckerScreen}
      options={{title: 'Symptom Checker'}}
    />
    <Tab.Screen name="Chat" component={ChatScreen} options={{title: 'Chat'}} />
    <Tab.Screen
      name="Payments"
      component={PaymentsScreen}
      options={{title: 'Payments'}}
    />
  </Tab.Navigator>
);

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer theme={MyTheme}>
      <Stack.Navigator
        initialRouteName="Onboarding"
        screenOptions={{headerShown: false}}>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    color: PRIMARY,
  },
  tabBar: {
    backgroundColor: COLORS.card,
    borderTopWidth: 0,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -3},
    shadowOpacity: 0.08,
    shadowRadius: 6,
    height: 60,
  },
  tabIcon: {
    fontSize: 20,
  },
});

export default AppNavigator;

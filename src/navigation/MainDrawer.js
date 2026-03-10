import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';

import HomeTabs from './HomeTabs';
import ProfileScreen from '../Screens/profile/ProfileScreen';
import { useAuth } from '../context/AuthContext';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
  const { logout } = useAuth();

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.header}>
        <Text style={styles.headerText}>MENU</Text>
      </View>
      <DrawerItem
        label="Home"
        onPress={() => props.navigation.navigate('HomeTabs')}
      />
      <DrawerItem
        label="Profile"
        onPress={() => props.navigation.navigate('Profile')}
      />
      <View style={styles.footer}>
        <Button title="Logout" onPress={logout} />
      </View>
    </DrawerContentScrollView>
  );
};

const MainDrawer = () => {
  return (
    <Drawer.Navigator drawerContent={(props) => <CustomDrawerContent {...props} />}>
      <Drawer.Screen
        name="HomeTabs"
        component={HomeTabs}
        options={{ title: 'Home' }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profil' }}
      />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  header: { padding: 16 },
  headerText: { fontSize: 18, fontWeight: 'bold' },
  footer: { marginTop: 16, paddingHorizontal: 16 },
});

export default MainDrawer;
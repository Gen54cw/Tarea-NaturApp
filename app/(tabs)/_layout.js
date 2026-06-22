import { Tabs } from 'expo-router';
import { Text } from 'react-native';

function TabIcon({ name }) {
  const icons = { home: '🏠', search: '🔍', cart: '🛒', orders: '📦', profile: '👤' };
  return <Text style={{ fontSize: 22 }}>{icons[name] || '📱'}</Text>;
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#2d6a4f' },
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#2d6a4f',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: { height: 60, paddingBottom: 8, paddingTop: 4 },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Inicio',
          headerTitle: '🌿 NaturApp',
          tabBarIcon: () => <TabIcon name="home" />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Buscar',
          tabBarIcon: () => <TabIcon name="search" />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Carrito',
          tabBarIcon: () => <TabIcon name="cart" />,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Pedidos',
          tabBarIcon: () => <TabIcon name="orders" />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: () => <TabIcon name="profile" />,
        }}
      />
    </Tabs>
  );
}

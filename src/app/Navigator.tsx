// src/app/AppNavigator.tsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Customers from '../screens/Customers.tsx';
import CustomerDetail from '../screens/CustomerDetail';

export type RootStackParamList = {
  CustomerList: undefined;
  CustomerDetail: { customer: import('../models/Customer').Customer };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="CustomerList"
          component={Customers}
          options={{ title: 'Customers' }}
        />
        <Stack.Screen
          name="CustomerDetail"
          component={CustomerDetail}
          options={{ title: 'Customer Detail' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

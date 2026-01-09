import React from 'react';
import { View, Text, StyleSheet, Button, TextInput } from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../app/Navigator';
import { Customer } from '../models/Customer';
import { useCustomerStore } from '../store/customerStore.ts';

 type CustomerDetailRouteProp = RouteProp<RootStackParamList, 'CustomerDetail'>;

export default function CustomerDetail() {
  const route = useRoute<CustomerDetailRouteProp & { params: { customer: Customer; isEdit?: boolean } }>();
  const navigation = useNavigation();
  const customer: Customer = route.params.customer;
  const isEditParam = route.params.isEdit;

  const [isActive, setIsActive] = React.useState(customer.isActive);
  // Always edit mode
  const isEditing = true;
  const [name, setName] = React.useState(customer.name);
  const [email, setEmail] = React.useState(customer.email);

  const handleToggleActive = () => {
    setIsActive((prev) => !prev);
  };

  

  const updateCustomer = useCustomerStore((state) => state.updateCustomer);
  const handleSave = () => {
    updateCustomer({ ...customer, name, email, isActive });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Customer</Text>
      <Text>Name:</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        autoFocus
      />
      <Text>Email:</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <Text>Status: {isActive ? 'Active' : 'Inactive'}</Text>
      <Button
        title={isActive ? 'Deactivate' : 'Activate'}
        onPress={handleToggleActive}
      />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
    width: 240,
  },
});

import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { Shoppinglist } from '../../types/typesForLists';
import { useNavigation } from 'expo-router';


export default function NewListScreen() {
  const [title, setTitle] = useState('');
  const navigation = useNavigation<any>();

  const handleSave = () => {
    if (!title.trim()) return;
    const newList: Shoppinglist = {
      id: Date.now().toString(),
      name:title,
      products: [],
    };
    navigation.goBack();
  };

  return (
    <View>
      <TextInput
        placeholder="Navn på handleliste"
        value={title}
        onChangeText={setTitle}
      />
      <Button title="Lagre" onPress={handleSave} />
    </View>
  );
}



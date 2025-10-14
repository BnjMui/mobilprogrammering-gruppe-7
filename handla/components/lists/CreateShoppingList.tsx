import React, { useState } from 'react';
import { View, TextInput, Button, Text, Pressable} from 'react-native';
import { Shoppinglist } from '../../types/typesForLists';
import { useNavigation } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

type CreateNewShoppingListProps = {
  setShoppinglists: () => void;
}

type ShoppingList = {
  title: string,
  products: PlaceholderProductType[]
}

type PlaceholderProductType = {
  title: string;
  amount: string;
}

export default function CreateShoppingList(props: CreateNewShoppingListProps) {
  const {setShoppinglists} = props;

  const [shoppingListTitle, setShoppingListTitle] = useState<ShoppingList["title"]>("");
  const [shoppingListProducts ,setShoppingListProducts] = useState<ShoppingList["products"]>([]);
  const [currentProduct, setCurrentProduct] = useState<PlaceholderProductType>({
    title: "",
    amount: "",
  });

  const handleChange = (field: keyof PlaceholderProductType, value: string)=> {
    setCurrentProduct((prev) => ({
      ...prev,
      [field]: value,
    })
    )
  }

  const onAddProduct = () => {}

  const onDeleteProduct = () => {}

  const onEditProduct = () => {}

  const clearProductFields = () => {}

  const onSubmit = () => {}

  return (
    <SafeAreaView>
      <Text>Tittel</Text>
      <TextInput placeholder='Handleliste 1... etc.' value={shoppingListTitle} onChangeText={setShoppingListTitle}/>

      <Button title='Legg til nytt produkt'/>

      <Text>Produktnavn</Text>
      <TextInput placeholder='Produkt... eks Fiskekaker....' value={currentProduct?.title} onChangeText={(value) => handleChange("title", value)}/>

      <Text>Antall</Text>
      <TextInput keyboardType='numeric' value={currentProduct.amount} onChangeText={(value) => handleChange("amount", value)}/>
        <Button title='Fullfør' onPress={onAddProduct}/>
        <Button title='Avbryt' />

    </SafeAreaView>
  );
}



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
  const [showProductFields, setShowProductFields] = useState<boolean>(false);

  const handleChange = (field: keyof PlaceholderProductType, value: string)=> {
    setCurrentProduct((prev) => ({
      ...prev,
      [field]: value,
    })
    )
  }

  // TODO
  // Legge til funksjonalitet for å "velge" et produkt i listen å redigere/slette, ikke lagt inn knapp for dette på produktene per nå.
  // Heller ikke lagt inn logikk for å vise produkter som blit lagt til i listen per nå.

  // TODO
  const onAddProduct = () => {}

  const onDeleteProduct = () => {}

  const onEditProduct = () => {}

  const clearProductFields = () => {}

  const onSubmit = () => {}

  return (
    <View>
      <Text>Tittel</Text>
      <TextInput placeholder='Handleliste 1... etc.' value={shoppingListTitle} onChangeText={setShoppingListTitle}/>

      <Button title='Legg til nytt produkt' onPress={() => setShowProductFields(true)} />

      {showProductFields ?
      (
      <View>
      <Text>Produktnavn</Text>
      <TextInput placeholder='Produkt... eks Fiskekaker....' value={currentProduct?.title} onChangeText={(value) => handleChange("title", value)}/>

      <Text>Antall</Text>
      <TextInput placeholder='1' keyboardType='numeric' value={currentProduct.amount} onChangeText={(value) => handleChange("amount", value)}/>

        <Button title='Fullfør' onPress={onAddProduct}/>
        <Button title='Avbryt' onPress={() => setShowProductFields(false)}/>
      </View>
      ) : null}
    </View>
  );
}



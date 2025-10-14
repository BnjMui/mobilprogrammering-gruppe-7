import { useState } from "react";
import { Shoppinglist } from "../../types/typesForLists";
import { useRouter } from "expo-router";
import { Button, FlatList, View } from "react-native";
import ListCard from "./ListCard";

const data: Shoppinglist[] = [
  {
    id: "list-1",
    name: "Ukens mat",
    products: [
      {
        id: "p1",
        name: "Tine Lett Melk",
        quantity: 2,
        price: 20,
        onList: true,
      },
      { id: "p2", name: "Grovt Brød", quantity: 1, price: 30, onList: true },
      {
        id: "p3",
        name: "Taco lefter, 6stk, Mais",
        quantity: 1,
        price: 45,
        onList: true,
      },
    ],
  },
  {
    id: "list-2",
    name: "Rengjøring",
    products: [
      { id: "p4", name: "Omo Color", quantity: 1, onList: false },
      { id: "p5", name: "Lano Handsåpe", quantity: 1, onList: false },
      { id: "p6", name: "Latex hansker 50stk, L", quantity: 1, onList: false },
    ],
  },
];

export default function ListsScreen() {
  const [lists, setLists] = useState<Shoppinglist[]>(data);

  const router = useRouter();

  return (
    <View>
      <Button
        title="+ Handleliste"
        onPress={() => {
          router.navigate("/createShoppingList");
        }}
      />
      <FlatList
        data={lists}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ListCard list={item} />}
      />
    </View>
  );
}

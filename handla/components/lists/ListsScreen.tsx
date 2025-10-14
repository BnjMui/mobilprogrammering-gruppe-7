import { useState } from "react";
import { Shoppinglist } from "../../types/typesForLists";
import { useNavigation, useRouter } from "expo-router";
import { Button, FlatList, View } from "react-native";
import ListCard from "./ListCard";


export default function ListsScreen(){
    const router = useRouter()
    const [lists, setLists] = useState<Shoppinglist[]>([]);
    const navigation = useNavigation<any>();
    return(
        <View>
            <Button title="Ny liste"/>
            <FlatList data={lists} keyExtractor={(item) => item.id}
                renderItem={({item}) => <ListCard list={item}/>}/>
        </View>
    )
}
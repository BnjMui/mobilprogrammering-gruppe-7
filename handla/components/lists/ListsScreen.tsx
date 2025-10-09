import { useState } from "react";
import { Shoppinglist } from "../../types/typesForLists";
import { useNavigation } from "expo-router";
import { Button, FlatList, View } from "react-native";
import ListCard from "./ListCard";


export default function ListsScreen(){
    const [lists, setLists] = useState<Shoppinglist[]>([]);
    const navigation = useNavigation<any>();
    return(
        <View>
            <Button title="Ny liste" onPress={navigation.navigate('NewList')}/>
            <FlatList data={lists} keyExtractor={(item) => item.id}
                renderItem={({item}) => <ListCard list={item} onPress={() => navigation.navigate('ListDetails', {listId: item.id})}/>}/>
        </View>
    )
}
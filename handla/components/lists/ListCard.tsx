import { Pressable, Text } from "react-native";
import { Shoppinglist } from "../../types/typesForLists";

interface ListCardProps{
    list: Shoppinglist

}

const ListCard: React.FC<ListCardProps> = ({list}) => {
    return(
        <Pressable>
            <Text>{list.name}</Text>
            <Text>{list.products.length} produkter</Text>
        </Pressable>
    )
}
export default ListCard;
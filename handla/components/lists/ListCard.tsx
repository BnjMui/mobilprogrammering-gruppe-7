import { Pressable, Text } from "react-native";
import { Shoppinglist } from "../../types/typesForLists";

interface ListCardProps{
    list: Shoppinglist
    onPress: ()=> void
}

const ListCard: React.FC<ListCardProps> = ({list, onPress}) => {
    return(
        <Pressable onPress={onPress}>
            <Text>{list.name}</Text>
            <Text>{list.products.length} produkter</Text>
        </Pressable>
    )
}
export default ListCard;
import CreateShoppingList from "../components/lists/CreateShoppingList";
import { View } from "react-native";

export default function createShoppingListScreen() {
    return (
        <View>
            <CreateShoppingList setShoppinglists={() => {}} />
        </View>
    )
}
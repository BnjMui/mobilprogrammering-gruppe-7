import { SafeAreaView } from "react-native-safe-area-context";
import CreateShoppingList from "../components/lists/CreateShoppingList";

export default function createShoppingListScreen() {
    return (
        <SafeAreaView>
            <CreateShoppingList setShoppinglists={() => {}} />
        </SafeAreaView>
    )
}
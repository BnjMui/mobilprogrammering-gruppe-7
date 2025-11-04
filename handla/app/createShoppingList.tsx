import { StyleSheet, View } from "react-native";
import CreateShoppingList from "../components/lists/CreateShoppingList";

export default function createShoppingListScreen() {
    return (
        <View style={styles.container}>
            <CreateShoppingList setShoppinglists={() => {}} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
});

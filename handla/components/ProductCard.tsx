import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { ProductData } from "../app/productListScreen";

type ProductCardProps = ProductData;

export default function ProductCard(props: ProductCardProps) {
    const {imgSource, title, brand, prices} = props;
    return (
        <View style={styles.productCardContainer}>
            <View style={styles.imageContainer}>
            <Image source={imgSource  ?? "https://bilder.ngdata.no/7044618874687/kmh/large.jpg"} style={styles.image} contentFit="contain"/>

            </View>
            
            <Text style={styles.titleText}>{title}</Text>
            <Text>{brand}</Text>
            <View>
                {prices?.length != 0
                ? 
                prices?.map((priceData, index) => (
                    <View key={index} style={styles.priceView}>
                        <Text>{priceData.storeName}</Text>
                        <Text>{priceData.price},-</Text>
                    </View>
                ))
                :
                <Text>Ingen prisdata tilgjengelig</Text>}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    productCardContainer: {
        padding: 10,
        borderRadius: 16,
        backgroundColor: "lightgray",
        width: "47%"
    },
    imageContainer: {
        backgroundColor: "white"
    },
    image: {
        aspectRatio: 10/7,
        width: "100%",
        height: "auto",
    
    },
    titleText: {
        fontWeight: "bold",
    },
    brandText: {

    },
    priceView: {

    },
})
import { PropsWithChildren } from "react";
import { Text, View } from "react-native";

export default function OfferView({children}: PropsWithChildren) {
    return (
                <View>
                  <Text style={{marginBottom: 15}}>Ukens beste tilbud</Text>
                  {children}
                </View>
    );
}
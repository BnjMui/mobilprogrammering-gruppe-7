import React, { useState } from 'react';
import { View, FlatList, Button, Text } from 'react-native';
import { Product } from "../../types/typesForLists";
import { useRouter } from 'expo-router';
import ProductItem from './ProductItem';
import { RouteProp } from '@react-navigation/native';

export default function ListScreen() {
  const route = useRouter<RouteProp<{ params: { listId: string } }, 'params'>>();
  const [products, setProducts] = useState<Product[]>([]);

  const toggleProduct = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, onList: !p.onList } : p))
    );
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductItem product={item} onToggle={() => toggleProduct(item.id)} />
        )}
        ListEmptyComponent={<Text>Ingen produkter enda.</Text>}
      />
      <Button title="Legg til produkt" onPress={() => {}} />
    </View>
  );
}

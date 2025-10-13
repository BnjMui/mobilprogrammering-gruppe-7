import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Product } from "../../types/typesForLists";

interface Props {
  product: Product;
  onToggle: () => void;
}

const ProductItem: React.FC<Props> = ({ product, onToggle }) => {
  return (
    <Pressable onPress={onToggle} >
      <Text>
        {product.name} ({product.quantity})
      </Text>
    </Pressable>
  );
};


export default ProductItem;

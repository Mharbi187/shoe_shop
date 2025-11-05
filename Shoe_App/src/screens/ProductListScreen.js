import { FlatList, StyleSheet, View, Pressable, Text } from 'react-native';
import { useLayoutEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import products from '../data/products';
import ProductListItem from '../components/ProductListItem';

const ProductListScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <Pressable 
                    onPress={() => navigation.navigate('Cart')}
                    style={styles.cartButton}
                >
                    <Text style={styles.cartIcon}>🛒</Text>
                </Pressable>
            ),
        });
    }, [navigation]);

    return (
        <FlatList 
            data={products} 
            renderItem={({item}) => (
                <View style={styles.itemContainer}>
                    <ProductListItem product={item} />
                </View>
            )}
            numColumns={2}
            keyExtractor={(item) => item.id}
            contentContainerStyle={[
                styles.listContent,
                { paddingBottom: insets.bottom + 10 }
            ]}
        />
    );
};

const styles = StyleSheet.create({
    listContent: {
        padding: 5,
    },
    itemContainer: {
        width: "50%",
    },
    cartButton: {
        marginRight: 15,
    },
    cartIcon: {
        fontSize: 24,
    },
});

export default ProductListScreen;

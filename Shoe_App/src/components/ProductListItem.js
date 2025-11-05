import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const ProductListItem = ({ product }) => {
    const navigation = useNavigation();

    return (
        <Pressable 
            style={styles.container}
            onPress={() => navigation.navigate('ProductDetails', { product })}
        >
            <Image source={{ uri: product.image }} style={styles.image} />
            <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
            <Text style={styles.price}>${product.price}</Text>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: 8,
        backgroundColor: '#fff',
        borderRadius: 15,
        overflow: 'hidden',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    image: {
        width: '100%',
        aspectRatio: 1,
        backgroundColor: '#f5f5f5',
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        marginTop: 10,
        marginHorizontal: 10,
        color: '#333',
    },
    price: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
        marginTop: 5,
        marginBottom: 10,
        marginHorizontal: 10,
    },
});

export default ProductListItem;

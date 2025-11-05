import {StyleSheet , Text , View , Image , FlatList , useWindowDimensions , ScrollView ,Pressable, Alert} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { addToCart } from '../store/cartSlice';

const ProductDetailsScreen = () => {
    const route = useRoute();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const insets = useSafeAreaInsets();
    const product = route.params?.product;
    const { width } = useWindowDimensions();
    const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || null);

    const handleAddToCart = () => {
        if (!selectedSize) {
            Alert.alert('Select Size', 'Please select a size before adding to cart');
            return;
        }
        
        dispatch(addToCart({ product, size: selectedSize }));
        Alert.alert(
            'Added to Cart',
            `${product.name} (Size ${selectedSize}) has been added to your cart!`,
            [
                { text: 'Continue Shopping', style: 'cancel' },
                { text: 'View Cart', onPress: () => navigation.navigate('Cart') }
            ]
        );
    };

    if (!product) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Product not found</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}>
                <FlatList
                    data={product.images}
                    renderItem={({ item }) => (
                    <Image source={{ uri: item }} style={{ width, aspectRatio: 1 }} />
                    )}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    pagingEnabled
                />
                <View style={{ padding: 20 }}>
                    <Text style={styles.title}>{product.name}</Text>
                    <Text style={styles.price}>${product.price}</Text>
                    
                    {/* Size Selector */}
                    <Text style={styles.sizeLabel}>Select Size:</Text>
                    <View style={styles.sizeContainer}>
                        {product.sizes.map((size) => (
                            <Pressable
                                key={size}
                                style={[
                                    styles.sizeButton,
                                    selectedSize === size && styles.sizeButtonSelected
                                ]}
                                onPress={() => setSelectedSize(size)}
                            >
                                <Text style={[
                                    styles.sizeText,
                                    selectedSize === size && styles.sizeTextSelected
                                ]}>
                                    {size}
                                </Text>
                            </Pressable>
                        ))}
                    </View>
                    
                    <Text style={styles.description}>{product.description}</Text>
                </View>
            </ScrollView>
            <Pressable 
                onPress={handleAddToCart} 
                style={[
                    styles.button,
                    { bottom: insets.bottom + 20 }
                ]}
            >
                <Text style={styles.buttonText}>Add to Cart</Text>
            </Pressable>
        </View>
    );
};

const styles=StyleSheet.create({
    title:{
        fontSize:34,
        fontWeight: 'bold',
        marginVertical: 10,
    },
    price:{
        fontWeight:'500',
        fontSize:24,
        letterSpacing:1.5,
        color: '#000',
        marginBottom: 15,
    },
    sizeLabel: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 10,
        marginBottom: 10,
    },
    sizeContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 20,
    },
    sizeButton: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginRight: 10,
        marginBottom: 10,
        backgroundColor: '#fff',
    },
    sizeButtonSelected: {
        backgroundColor: '#000',
        borderColor: '#000',
    },
    sizeText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    sizeTextSelected: {
        color: '#fff',
    },
    description:{
        marginVertical:10,
        fontSize:16,
        lineHeight:24,
        fontWeight:'300',
        color: '#666',
    },
    button:{
        position : 'absolute',
        backgroundColor:'black',
        width:'90%',
        alignSelf:"center",
        padding:20,
        borderRadius:100,
        alignItems:"center",
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    buttonText:{
        color:"white",
        fontWeight:'600',
        fontSize:18,
    },
});

export default ProductDetailsScreen;
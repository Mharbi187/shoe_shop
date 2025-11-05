import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from './src/store/store';
import ProductListScreen from './src/screens/ProductListScreen';
import ProductDetailsScreen from './src/screens/ProductScreen';
import ShoppingCart from './src/screens/ShoppingCart';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Stack.Navigator
            screenOptions={{
              headerStyle: {
                elevation: 4,
                shadowOpacity: 0.3,
                height: 100,
              },
              headerTitleStyle: {
                fontWeight: 'bold',
                fontSize: 20,
              },
              headerStatusBarHeight: 40,
            }}
          >
            <Stack.Screen 
              name="Products" 
              component={ProductListScreen}
              options={{ title: 'Shoe Shop' }}
            />
            <Stack.Screen 
              name="ProductDetails" 
              component={ProductDetailsScreen}
              options={{ 
                title: 'Product Details',
                headerStyle: {
                  elevation: 4,
                  shadowOpacity: 0.3,
                  height: 100,
                },
                headerTitleStyle: {
                  fontWeight: 'bold',
                  fontSize: 20,
                },
                headerStatusBarHeight: 40,
              }}
            />
            <Stack.Screen 
              name="Cart" 
              component={ShoppingCart}
              options={{ 
                title: 'Shopping Cart',
                headerStyle: {
                  elevation: 4,
                  shadowOpacity: 0.3,
                  height: 100,
                },
                headerTitleStyle: {
                  fontWeight: 'bold',
                  fontSize: 20,
                },
                headerStatusBarHeight: 40,
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </SafeAreaProvider>
  );
}

import { SafeAreaProvider } from 'react-native-safe-area-context';
import WishlistScreen from './src/presentation/WishlistScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <WishlistScreen />
    </SafeAreaProvider>
  );
}

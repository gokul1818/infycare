import { Provider } from 'react-redux';
import { store } from './src/store';
import RootNavigator from './src/navigation/RootNavigator';
import { PaperProvider } from 'react-native-paper';
import { lightTheme, darkTheme } from './src/app/Theme';
import { useColorScheme } from 'react-native';

export default function App() {
  const scheme = useColorScheme();

  return (
    <Provider store={store}>
      <PaperProvider theme={scheme === 'dark' ? darkTheme : lightTheme}>
        <RootNavigator />
      </PaperProvider>
    </Provider>
  );
}

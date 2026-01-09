import { enableScreens } from 'react-native-screens';
enableScreens(true);

import AppNavigator from './app/Navigator.tsx';

export default function App() {
  return <AppNavigator />;
}

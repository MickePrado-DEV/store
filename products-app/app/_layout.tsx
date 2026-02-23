import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/presentation/theme/hooks/use-color-scheme';
import { useThemeColor } from '@/presentation/theme/hooks/use-theme-color';
import {
	DarkTheme,
	DefaultTheme,
	ThemeProvider,
} from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			retry: false,
		},
	},
});

export default function RootLayout() {
	const colorScheme = useColorScheme();
	const backgroundColor = useThemeColor({}, 'background');

	const [loaded] = useFonts({
		//InterRegular: require('../assets/fonts/Inter-Regular.ttf'),
		//InterMedium: require('../assets/fonts/Inter-Medium.ttf'),
		//InterSemiBold: require('../assets/fonts/Inter-SemiBold.ttf'),
		//InterBold: require('../assets/fonts/Inter-Bold.ttf'),
	});

	useEffect(() => {
		if (loaded) {
			SplashScreen.hideAsync();
		}
	}, [loaded]);

	if (!loaded) {
		return null;
	}
	return (
		<GestureHandlerRootView style={{ flex: 1, backgroundColor }}>
			<QueryClientProvider client={queryClient}>
				<ThemeProvider
					value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
					<Stack
						screenOptions={{
							headerShown: false,
						}}
					/>
				</ThemeProvider>
			</QueryClientProvider>
		</GestureHandlerRootView>
	);
}

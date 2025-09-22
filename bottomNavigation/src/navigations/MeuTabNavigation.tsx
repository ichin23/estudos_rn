import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { ScreenPerfil } from '../screens'
import { colors } from '../styles/colors'
import { Ionicons } from '@expo/vector-icons'
import { ImagemStackNavigation } from './ImagemStackNavigation'

const Tab = createBottomTabNavigator({
    screens: {
        Perfil: ScreenPerfil,
        Imagens: ImagemStackNavigation
    }
})

export function BottomTabNavigation() {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveBackgroundColor: colors.primary,
                tabBarActiveTintColor: colors.white,
                headerShown: true,
                headerStyle: {
                    backgroundColor: colors.primary
                },
                headerTitleStyle: {
                    color: colors.white
                },
                tabBarInactiveBackgroundColor: colors.primary,
                tabBarInactiveTintColor: colors.white,
            }}
        >
            <Tab.Screen name='Perfil' component={ScreenPerfil} 
                options={{
                    tabBarIcon: () => (
                        <Ionicons name="person" size={24} color={colors.white} />
                    ),
                }}
            />
            <Tab.Screen name='Imagens' component={ImagemStackNavigation} 
                options={{
                    tabBarIcon: () => (
                        <Ionicons name="image" size={24} color={colors.white} />
                    ),
                }}
            />
        </Tab.Navigator>
    )
}
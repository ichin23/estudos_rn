import { createDrawerNavigator } from '@react-navigation/drawer'
import { colors } from '../styles/colors'
import { ImagemStackNavigation } from './ImagemStackNavigation'
import { PerfilScreen } from '../screens/Perfil'

const Drawer = createDrawerNavigator({
    initialRouteName: 'Meu',
    screens: {
        Meu: PerfilScreen,
        Imagem: ImagemStackNavigation
    }
})

export function MainDrawerNavigation() {
    return (
        <Drawer.Navigator screenOptions={{
            headerStyle: { backgroundColor: colors.primary },
            headerTintColor: colors.white,
            drawerStyle: {
                backgroundColor: colors.primary,
            },
            drawerActiveTintColor: colors.white,
            drawerInactiveTintColor: colors.white
        }}>
            <Drawer.Screen component={PerfilScreen} name='Meu' />
            <Drawer.Screen component={ImagemStackNavigation} name='Imagem' />
        </Drawer.Navigator>
    )
}

import { NavigationContainer } from "@react-navigation/native";
import { BottomTabNavigation } from "./MeuTabNavigation";


export function Navigation() {
    return (
        <NavigationContainer>
           <BottomTabNavigation />
        </NavigationContainer>
    )
}
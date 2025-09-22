import { NavigationContainer } from "@react-navigation/native";
import { MainDrawerNavigation } from "./MainDrawerNavigation";
import { useState } from "react";


export function Navigation() {
    return (
        <NavigationContainer>
            <MainDrawerNavigation />
        </NavigationContainer>
    )
}
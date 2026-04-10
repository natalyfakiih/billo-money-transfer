import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BilloApp from "./Home";
import Send from "./Send";
import Transactions from "./Transactions";
import Receive from "./Receive";
import QRCodeReader from "./QRcode";
import Menu from "./HomeMenu";
import BalanceTransactions from "./ActivityBalance";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={BilloApp}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Send"
          component={Send}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Receive"
          component={Receive}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Transactions"
          component={Transactions}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="QRcode"
          component={QRCodeReader}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="HomeMenu"
          component={Menu}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ActivityBalance"
          component={BalanceTransactions}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

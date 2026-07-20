import React from "react";
import { View, Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import { styles } from "./Styles";
import { BatLogo } from "../../componentes/BatLogo/BatLogo";
import { BatTextinput } from "../../componentes/BatTextInput/BatTextInput";
import { BatButtom } from "../../componentes/BatButtom/BatButtom";

export function Home() {
  return (
    <View style={styles.appContainer}>
      <View style={styles.logoContainer}>
        <BatLogo />
      </View>
      <View style={styles.inputContainer}>
        <BatButtom />
      </View>
      <StatusBar style="light" />
    </View>
  );
}

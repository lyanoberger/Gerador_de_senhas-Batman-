import React, { useState } from "react";
import { Text, Pressable } from "react-native";
import { styles } from "./BatButtomStyles";
import { BatTextinput } from "../BatTextInput/BatTextInput";
import generatePass from "../../services/passwordService";
import * as Clipboard from "expo-clipboard";

export function BatButtom() {
  const [pass, setpass] = useState("");

  function handleGenerateButton() {
    let generateToken = generatePass();
    setpass(generateToken);
  }

  function handleCopyButton() {
    Clipboard.setStringAsync(pass);
  }

  return (
    <>
      <BatTextinput pass={pass} />
      <Pressable style={styles.button} onPress={handleGenerateButton}>
        <Text style={styles.text}>GENERATE</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => {
          handleCopyButton;
        }}
      >
        <Text style={styles.text}>⚡COPY</Text>
      </Pressable>
    </>
  );
}
("");

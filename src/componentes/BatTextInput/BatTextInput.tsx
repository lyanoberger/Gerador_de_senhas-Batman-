import React from "react";
import { View, TextInput } from "react-native";

import { styles } from "./BatTextInputStyles";
interface BatTextInputProps {
  pass: string;
}

export function BatTextinput(props: BatTextInputProps) {
  return (
    <TextInput
      style={styles.inputer}
      placeholder="pass"
      value={props.pass}
    ></TextInput>
  );
}

import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './BatLogoStyles';

// Caminho corrigido: de src/componentes/BatLogo/ até a raiz do projeto
// são 3 níveis (../../../), onde fica a pasta /assets
import batLogo from '../../../assets/bat-logo.png';

export function BatLogo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>BAT PASS GENERATOR</Text>
      <Image source={batLogo} style={styles.logo} />
    </View>
  );
}

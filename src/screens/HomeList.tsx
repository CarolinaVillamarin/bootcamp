import React from 'react';
import { View, Text, Button } from 'react-native';

export default function HomeList({ navigation }: any) {
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text>Semana 03 - Home List</Text>
      <Button title="Open detail id=100" onPress={() => navigation.navigate('HomeDetail', { id: '100' })} />
    </View>
  );
}

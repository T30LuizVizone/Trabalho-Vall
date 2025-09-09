import {View, StyleSheet} from 'react-native'
import  Quadrado from './components/Quadrado'
export default function app(){
 
  return(
    <View style={estilos.container}>
      <Quadrado cor="#FFD000"/>
      <Quadrado cor="red"/>
      <Quadrado />
      <Quadrado cor="red"/>
    </View>
    
  )
}

const estilos = StyleSheet.create ({
  container: {
    flex: 1,
    flexDirection: 'row-reverse',
    justifyContent: 'space-evenly',
    backgroundColor: '#ffd2cb',    
  },

  quadrado:{
   width: 50,
   height: 50,
   backgroundColor: '#FFD000', 
  },

  quadrado2 :{
    width: 50,
    height: 50,
    backgroundColor: '#FF0000', 
   }
})
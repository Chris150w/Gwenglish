import React, {useState, Children} from 'react';
import { useKeepAwake } from 'expo-keep-awake';

import {
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";

const colorList = ['red','orange','yellow','green','indigo','white'];
var palette = {
  fg: colorList[Math.floor(Math.random()*colorList.length)],
  bg: "black",
};



function App() {  
  useKeepAwake();
  const [bodyText, upText] = useState("Click input to begin");
const Switcheroo = ({label, index}) => {
  const toggleSwitch = (index) => {
      setSubLists(prev => {
      const updated = [...prev]
      updated[index] = !updated[index]
      console.log(updated)
      return updated
    })
  }
  return (
    <View style={styles.switchContainer}>
      <Switch
        thumbColor={subLists[index] ?  'white' : palette.fg }
        onValueChange={()=> { toggleSwitch(index); }}/>
      <Text style={styles.options}>{label}</Text>
    </View>
  )
}
 
  const loadQuiz = async(len) =>{
    let quiz = await import("./quiz");
    let {cabinets} = await import("./wordList");
    let buffer = []

    for (let q=0;q<subLists.length;q++) {
      console.log(subLists[q])
      if(subLists[q]){buffer.push(cabinets[q])}
    }
    let wordLib = []
    for (let z of buffer){
      wordLib = wordLib.concat([...Object.values(z)])
    }
    console.log(wordLib)
    return quiz.default({len,wordLib})
  }
  const [subLists, setSubLists] = useState([false, false, false]);


  return (
    <View style={styles.app}>
      <View style={styles.header}>
        <Text style={styles.headerText} id="title">
          {` ██████╗ ██╗    ██╗███████╗███╗   ██╗ ██████╗ ██╗     ██╗███████╗██╗  ██╗
██╔════╝ ██║    ██║██╔════╝████╗  ██║██╔════╝ ██║     ██║██╔════╝██║  ██║
██║  ███╗██║ █╗ ██║█████╗  ██╔██╗ ██║██║  ███╗██║     ██║███████╗███████║
██║   ██║██║███╗██║██╔══╝  ██║╚██╗██║██║   ██║██║     ██║╚════██║██╔══██║
╚██████╔╝╚███╔███╔╝███████╗██║ ╚████║╚██████╔╝███████╗██║███████║██║  ██║
 ╚═════╝  ╚══╝╚══╝ ╚══════╝╚═╝  ╚═══╝ ╚═════╝ ╚══════╝╚═╝╚══════╝╚═╝  ╚═╝
                                                                         `}
        </Text>
      </View>


      <View style={styles.body}>
        <Text style={styles.bodyText}>{bodyText}</Text>
        
        <Switcheroo label={'Regular'} index={0}/>
        <Switcheroo label={'Irregular'} index={1}/>
        <Switcheroo label={'Abnormal'} index={2}/>
      <View style={styles.footer}>
        <Text style={styles.body}
        onPress={()=> loadQuiz(3)}
        >Gween</Text>
        </View>    
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  app: {
    fontFamily: "Courier",
    width: "100%",
    flex: 1,
  },
  header: {
    flex: 2,
    backgroundColor: palette.bg,
    color: palette.fg,
    alignItems: "center",
    justifyContent: "center",
    width:'100% ',
  },
  headerText: {
    color: palette.fg,
    fontSize: 7,
    fontFamily: "Courier",
    textAlign: "center",
  },
  body: {
    flex: 10,
    backgroundColor: palette.bg,
    color: palette.fg,
  },
  bodyText: {
    flex: 1,
    backgroundColor: palette.bg,
    color: palette.fg,
  },
  textInput: {
    backgroundColor: palette.fg,
    padding: 10,
    borderColor: "#000",
    borderWidth: 1,
    margin: 100 ,
    position:"absolute",
    bottom:100,
  },
  options:{
    backgroundColor: palette.fg,
    color: palette.bg,
    height:40, 
    padding:10,
    flex:1,
  },
  footer:{
    color:'white',
    flex:0.33,
  },
  switchContainer:{
    backgroundColor:'#00000022',
    bottom:100,
    width:200,
    flex:1,
    flexDirection:'row',
  }
});



export default App;

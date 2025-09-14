import React, {useState} from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  TextInput,
} from "react-native";

const colorList = ['red','orange','yellow','green','indigo','white'];
var palette = {
  fg: colorList[Math.floor(Math.random()*colorList.length)] ,
  bg: "black",
};

function App() {
  const [bodyText, upText] = useState("Click input to begin");
  const answer = () => {
    upText("coming soon");
  };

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
        <Text style={styles.body}>{bodyText}</Text>
        <TextInput editable style={styles.textInput} onSubmitEditing={answer} />
      </View>
    </View>
  );
}

const answer = () => {
  palette.fg ="grey";
};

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
  textInput: {
    backgroundColor: palette.fg,
    padding: 10,
    borderColor: "#000",
    borderWidth: 1,
    margin: 100,
  },
});

export default App;

import { Alert } from "react-native";
const pronounList = ["yo","tú","él/ella/usted","nosotros/nosotras","vosotros/vosotras","ellos/ellas/ustedes"]


const shuffle = (array) => {var currentIndex = array.length,  randomIndex;while (0 !== currentIndex) {randomIndex = Math.floor(Math.random() * currentIndex);currentIndex--;[array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];};return array;}


const quiz = ({len,wordLib}) => {

  let subLib = wordLib.slice(0,len);
 
    shuffle(subLib)
    for (let q = 0; q < 3; q++) {
      let word = q, pronoun = Math.floor(Math.random()*6)
     Alert.prompt(`${subLib[word]['verb']},`, `${pronounList[pronoun]}`,(answer)=>{
        if( answer == Object.values(subLib[word])[pronoun+1]) {console.log('CORRECT') }
        else{console.error(answer) ; console.log(Object.values(subLib[word])[pronoun+1])}
      })
      
    }
}

export default quiz;
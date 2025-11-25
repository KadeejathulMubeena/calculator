import './App.css';
import Wrapper from './wrapper/Wrapper';
import Screen from './screen/Screen';
import Buttonbox from './buttonbox/Buttonbox';
import Button from './button/Button';
import { useState } from 'react';

function App() {
  const btnValues = [
    ["C","+-","%","/"],
    [7,8,9,"X"],
    [4,5,6,"+"],
    [1,2,3,"-"],
    [0,".","="]
  ]

  const [calc,setCalc] = useState({
    sign:"",
    res:0,
    num:0
  })

  const resetHandler = ()=>{
    setCalc({
      ...calc,
      sign:"",
      num:0,
      res:0
    })
  }

  const invertClickHandler = ()=>{
    setCalc({
      ...calc,
      num:calc.num?calc.num * -1:calc.num,
      res:calc.res?calc.res * -1:calc.res

    })
  }
  const commaClickHandler=(e)=>{
    e.preventDefault();
    const value = e.target.innerHTML;
    setCalc({
      ...calc,
      num:calc.num.toString().includes(".")?calc.num:calc.num+value
    })

  }
  const numHandler=(e)=>{
    e.preventDefault();
    const value = e.target.innerHTML;
    if(calc.num.toString.length < 16){
      setCalc({
        ...calc,
        num:calc.num === 0 && value === "0"?
        "0":calc.num % 1 === 0 ?
        Number(calc.num + value):
        calc.num + value,
        res:!calc.sign?0:calc.res
      })
    }

  }
  const percentClickHandler=()=>{
    let num = calc.num ? parseFloat(calc.num) : 0;
    let res = calc.res ? parseFloat(calc.res): 0;

    setCalc({
      ...calc,
      num: (num /= Math.pow(100, 1)),
      res: (res /= Math.pow(100, 1)),
      sign: "",
    });

  }
  const signHandler=(e)=>{
    e.preventDefault();
    const sign = e.target.innerHTML;
    setCalc({
      ...calc,
      sign:sign,
      res:!calc.res && calc.num? calc.num:calc.res,
      num:0
      
    })
    
  }
  const equalHandler=()=>{
    if(calc.sign && calc.num){
      const math = (a,b,sign)=>{
        switch (sign){
          case "+":
            return a + b;
            case "-":
              return a - b;
              case "X":
                return a * b;
                case "/":
                  return b === 0 ? "can't divide by 0":a / b;
                  default:
                    return 0 ;

        }
         
      }
      const result = math(Number(calc.res),Number(calc.num),calc.sign)
      
      
      setCalc({
        ...calc,
        res: result,
        sign:"",
        num:0
      })
    }
  }
  return (
    <div className="App">
     <Wrapper>
        <Screen result={calc.num?calc.num:calc.res}></Screen>
     
        <Buttonbox>
            {
              btnValues.flat().map((btn,i)=>{
                return <Button
                className={btn==="="?"equal":"button"}
                value={btn}
                key={i}
                onClick={
                  btn==="C"?resetHandler:
                  btn==="+-"?invertClickHandler:
                  btn==="%"?percentClickHandler:
                  btn==="."?commaClickHandler:
                  btn==="+"||btn==="-"||btn==="/"||btn==="X"?
                  signHandler:
                  btn==="="?
                  equalHandler:
                  numHandler
                }
                ></Button>
              })
            }
        </Buttonbox>
     </Wrapper>
    </div>
  );
}

export default App;

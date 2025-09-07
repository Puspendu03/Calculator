const buttonValues = [
  "AC", "+/-", "%", "÷",
  "7", "8", "9", "X",
  "4", "5", "6", "-",
  "1", "2", "3", "+",
  "0", ".", "="
];

const rightSymbols = ["÷", "X", "-", "+", "="];

const topSymbols = ["AC", "+/-", "%"];
let a=0;
let operator=null;
let b=null;

function clearAll(){
    a=0;
    operator=null;
    b=null;
}

const display=document.getElementById("display")


for (let i = 0; i < buttonValues.length; i++) {
    let values=buttonValues[i];
    let button=document.createElement("button");
    button.innerText = values;

    if(values==0){
        button.style.width= "200px";
        button.style.gridColumn= "span 2";

    }

    if (rightSymbols.includes(values)){
        button.style.backgroundColor= "#FF9500";
    }
    else if (topSymbols.includes(values)){
        button.style.backgroundColor= "#D4D4D2";
        button.style.color= "#1C1C1C"
    }

    button.addEventListener("click" ,function(){
        if(rightSymbols.includes(values)){
            if(values== "="){
                if(a!=null){
                    b=display.value;
                    let numA= Number(a);
                    let numB= Number(b);

                    if(operator=="÷"){
                        display.value=numA/numB;
                    }
                    else if(operator=="X"){
                        display.value=numA*numB;
                    }
                    else if(operator=="-"){
                        display.value=numA-numB;
                    }
                    else if(operator=="+"){
                        display.value=numA+numB;
                    }
                    clearAll();
                }
            }
            else{
                operator=values;
                a=display.value;
                display.value="";
            }
        }

        else if(topSymbols.includes(values)){
            if(values=="AC"){
                clearAll();
                display.value="";
            }
            else if(values=="+/-"){
                if(display.value!="" && display.value !="0"){
                    if(display.value[0]=="-"){
                        display.value=display.value.slice(1);
                    }
                    else{
                        display.value= "-" + display.value;
                    }
                }

            }
            else if(values=="%"){
                display.value=Number(display.value)/100;
            }
        }
        else{
            if(values=="."){
                if(display.value!="" && !display.value.includes(values)){
                    display.value +=values;
                }
            }
            else if(display.value==0){
                display.value =values;
            }
            else{
                display.value += values;
            }
        }
    });


    document.getElementById("buttons").appendChild(button);
    
}
let aritmatikaAngka1,aritmatikaAngka2,hasilOperatorAritmatika,operatorAritmatika;
document.getElementById('buttonAritmatika').onclick = function(){
    aritmatikaAngka1 = document.getElementById(`aritmatikaAngka1`).value;
    operatorAritmatika = document.getElementById(`operatorAritmatika`).value;
    aritmatikaAngka2 = document.getElementById(`aritmatikaAngka2`).valueAsNumber;
    
    hasilOperatorAritmatika = eval(aritmatikaAngka1 + operatorAritmatika + aritmatikaAngka2);
    document.getElementById(`hasilOperatorAritmatika`).textContent = hasilOperatorAritmatika;
};

let boolean1,operatorLogika,boolean2,hasilOperatorLogika

document.getElementById(`buttonLogika`).onclick = function(){
    boolean1 = document.getElementById(`boolean1`).value;
    operatorLogika = document.getElementById(`operatorLogika`).value;
    boolean2 = document.getElementById(`boolean2`).value;

    hasilOperatorLogika = eval(boolean1 + operatorLogika + boolean2);
    document.getElementById(`hasilOperatorLogika`).textContent = hasilOperatorLogika;
};
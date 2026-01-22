function getnumber(num){

    var result=document.getElementById("show");
    result.value+=num;
}


function getresult(){

    var result=document.getElementById("show");
    result.value=eval(result.value)
}

function clearresult(){

    var result=document.getElementById("show");
    result.value=" ";
}

function backspace(){

    var result=document.getElementById("show");
    result.value= result.value.slice(0,-1);
}
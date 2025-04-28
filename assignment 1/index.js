let justReset= false;
function showValue(button){
    const input=document.getElementById("display");
    
    if (justReset){
        input.value="";
        justReset=false;
    }    
    input.value+= button.innerText;      
}
function deletelast(){
    const input= document.getElementById("display");
    input.value= input.value.slice(0,-1);
    
}    

function resetInput(){
    const input= document.getElementById("display");
    input.value="0"
    justReset=true;

}

function calculate() {
    const input = document.getElementById("display");
    let expression = input.value;
  
    
    expression = expression.replace(/x/g, '*');
  
    try {
      const result = eval(expression);
      input.value = result;
    } catch (e) {
      input.value = "Error";
    }
  }
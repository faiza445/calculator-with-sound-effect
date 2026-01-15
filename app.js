// console.log(eval("2+2"));
// //expected result is 4
// console.log(eval(new String("2+2")));
// //expected output:2+2
// console.log(eval("2+2") === eval("4"));
// //expected output:true
// console.log(eval("2+2") === (new String("2+2")));
// //expected output:false



let input= document.getElementById("data");

function ClearData() {
    input.value = "";
}
function addValue(value){
input.value += value;
} 
function result(){
    try {
        input.value = eval(input.value);
    } 
    catch {
        input.value="Error"

    }
}
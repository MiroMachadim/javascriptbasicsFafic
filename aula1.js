const pi=3.14; //não pode se alterar
let nome = "Miro"; // pode se alterar
var idade = 30; // pode se alterar, legado, funciona fora do escopo
console.log(pi); //mostra
for(let i = 0;i<5;i++){
    console.log(i);
}
//dinamicamente tipado, não precisa declarar o tipo
//não declarar a variavel e usar = null são coisas diferentes
let var1;
let var2 = null;
console.log(var1);
console.log(var2);
// e=&& ou=||
switch(pi){
    case 3.14:
        console.log("pi é 3.14");
        break;
    default:
        console.log("pi não é 3.14");
}
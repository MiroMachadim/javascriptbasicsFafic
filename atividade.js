//1
let lista = [10,9,16,12,2,3,4,5,6,7]
const media = (lista) =>{
    let soma = 0;
    for (let i = 0; i < lista.length; i++){
        soma += lista[i];
    }
    return soma/lista.length;
} 
console.log(media(lista));
//2
let lista2 = [1,10,5,8,-1,3];
const minMax = (lista) => {
    let min = lista[0];
    let max = lista[0];
    for (let i = 1; i < lista.length;i++){
        if (lista[i] < min){
            min = lista[i];
        } else if (lista[i] > max){
            max = lista[i];
        } 
    }
    return "min:" + String(min) + " max:" + String(max);
}
console.log(minMax(lista2));
//3
let lista3 = [1,212,123,10,-1,3];
const parImpar= (lista) => {
    let par= 0;
    let impar= 0; 
    for (let i = 0; i < lista.length;i++){
        if (lista[i] % 2 == 0){
            par++;
        } else {
            impar++;
        } 
    }
    return "par:" + String(par) + " impar:" + String(impar);
}
console.log(parImpar(lista3));
//4
let lista4 = [11,21,13,10,-5,8];
const encontrar = (lista,num) => {
    for (let i = 0; i < lista.length;i++){
        if (lista[i] == num){
            return "numero encontrado!, posição: " + String(i);
    }
    return "numero não encontrado";
}}
console.log(encontrar(lista4,11));
console.log(encontrar(lista4,9));
//5
let lista5=[5,2,4,-1,3];
const reverter = (lista) => {
    let novalista=[];
    for (let i=lista.length-1;i>=0;i--){
        novalista.push(lista[i]);
    }
    return novalista;
}
console.log(reverter(lista5));
//6
let lista6=[1,2,3,4,5];
let lista7=[3,5,3,2,7,0];
const valorrepetido = (lista1,lista2) => {
    let listanova = [];
    for(let i=0;i < lista1.length;i++){
        let stringLista2 = lista2.toString();
        let stringI = String(lista1[i]);
        let novalistaString = listanova.toString();
        if (stringLista2.includes(stringI) && !novalistaString.includes(stringI)){
            listanova.push(stringI);
        }

}   return listanova;
}
console.log(valorrepetido(lista6,lista7));
//7
let lista8= [2,2,3,4,5,2,3,45,5,5,1,3];
const ignorar = (lista) =>{
    let repetiu = false;
    let repetido = "";
    for (let i=0;i<lista.length;i++){
        let stringI = String(lista[i]);
        if (!repetido.includes(stringI)){
            for (let j = i+1;j<lista.length;j++){
                if(lista[i] == lista[j]){
                    repetiu = true;
                    break;
                }
            }
            if(repetiu){
                repetido += " " + stringI;
            }
            repetiu = false;
        }
    }
    return repetido;
}
console.log(ignorar(lista8));
//8
function sort(lista){
    let maior;
    let posicao;
    for (let i = 0;i<lista.length;i++){
        maior = lista[i];
        for(let j=i+1;j<lista.length;j++){
            if (maior < lista[j]){
                maior = lista[j];
                posicao = j;
            }
        lista[posicao] = lista[i];
        lista[i] = maior;
        }
    }
    return lista;
}
let lista9=[1,2,3,4,5];
console.log(sort(lista9));
//9
//explicando esse aqui para ficar mais compreensivel
function mover(lista,mover){
    let listanova = [];
    let tamanho = lista.length; 
    //função com objetivo de saber a posição do array, fiz separado para n ficar muito cheio 
    function calculoMover(size,pos,n){
        let value = n + pos;
        if (value >= size){
            value = (value - size); 
        }
        return value;
    }
    for (let i = 0;i<tamanho;i++){
        let pos = calculoMover(tamanho,i,mover);
        console.log(pos);
        listanova[pos] = lista[i];
    }
    return listanova;
}
let lista10 = [1,2,3,4,5,6,7];
console.log(mover(lista10,2));
//Selecão de elementos
const multiplicationForm = document.querySelector('#multiplication-form')
const numberInput = document.querySelector('#number')
const multiplicationInput = document.querySelector('#multiplicator')

const multiplicationTitle = document.querySelector('#multiplication-title span');

const multiplicationTable = document.querySelector('#multiplication-operations');


//Funções
const createTable = (number, multiplicatorNumber) => {
   
    multiplicationTable.innerHTML = ''; //limpa a tabela antes de criar uma nova

    for(i = 1; i <= multiplicatorNumber; i++){

        const result = number * i;

        const template = `<div class = "row">
        <div class = "operation">${number} x ${i} =  </div>
        <div class= "result">${result}</div>
        </div>`

        const parser = new DOMParser();

        const htmlTemplate = parser.parseFromString(template, 'text/html'); //transforma uma string em html

        const row = htmlTemplate.querySelector('.row');

        multiplicationTable.appendChild(row); //adiciona a linha na tabela
    }

    multiplicationTitle.innerText = number; //atualiza o título(span) da tabuada
};


//Eventos
multiplicationForm.addEventListener('submit', (e) =>{
    e.preventDefault(); //nao envia até ter o número

    const multiplicationNumber = +numberInput.value;

    const multiplicatorNumber = +multiplicationInput.value;

    if(!multiplicationNumber || !multiplicatorNumber) return; //se nao tiver número, nao faz nada

    createTable(multiplicationNumber, multiplicatorNumber);
})
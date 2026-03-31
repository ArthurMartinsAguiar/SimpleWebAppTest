/*
    MUDANÇAS PRA FAZER:
        (DONE) - INSERIR ATIVO E PASSIVO COMO VALOR NO BANCO DE DADOS
        (DONE) - CORRIGIR O UPDATEDISPLAY
        (PARTIAL DONE) - CORRIGIR A FUNÇÃO DE VERIFICAÇÃO DE INPUTS
        (PARTIAL DONE) - ATUALIZAR ATIVO E PASSIVO DE ACORDO COM A REMOÇÃO E INSERÇÃO DE DADOS NO BD
        - REFATORAR NO GERAL (ADICIONAR MAIS FUNCIONALIDADES)
        - USAR CSS PRA INTERFACE
        - IMPLEMENTAR HTML COM REACT
        - NAO SEI OQ MAIS, PENSAR DPS
*/

import {Database} from './data/db/Database.js';
import {Repository} from './data/Repository.js';
import { AccountEntry } from './model/AccountEntry.js';

async function getDatabase(){
    const database = await Database.openDatabase();    
    return database;
}

async function storeAccountResult(repository = new Repository(), accountEntry = new AccountEntry()){
    await repository.storeAccountEntry(accountEntry);
}

async function getAllAccountEntries(repository = new Repository()){
    const result = await repository.getAccountEntries();
    return result;
}

async function clearAllAccountEntries(repository = new Repository()){
    const result = await repository.deleteAllEntries();
    return result;
}

function checkInputsValues(){
    const value_input = document.getElementById("value_input");
    const description_input = document.getElementById("description_input");
    const category_input = document.getElementById("category_input");
    const nature_input = document.getElementById("nature_input");

    const v = value_input.value;
    const d = description_input.value;
    const c = category_input.value;
    const n = nature_input.value; 

    clearElements([value_input, description_input, category_input, nature_input]);

    if( !isBlank(v)  
        && !isBlank(d) 
        && !isBlank(c) 
        && !isBlank(n)
        && (n == "debit" || n == "credit")
    ){
        const parsedValue = parseFloat(v);
        if(parsedValue > 0.0) return new AccountEntry(parseFloat(v), d, c, n);
    }
    return null;
}

function isBlank(string = new String()){
    return string == "";
}

function clearElements(arrayOfElements){
    arrayOfElements.forEach(el => {
        el.value = "";
    });
}

function updateDisplay(repository = new Repository()){
    const creditAmount = document.getElementById("ativos");
    const debitAmount = document.getElementById("passivos");
    const accountsEntriesList = document.getElementById("accountsEntriesList");
    accountsEntriesList.replaceChildren();
    
    const accountValues = repository.getAccountValues();
    accountValues.then((value) => {
        console.log(value);
        creditAmount.textContent = value.creditAmount;
        debitAmount.textContent = value.debitAmount;
    });

    const getPromise = getAllAccountEntries(repository);
        getPromise.then((valueResults) => {
        const accountEntries = valueResults;
        accountEntries.forEach(element => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${element.value}\t|${element.description}\t|${element.accountEntryCategory} </strong>`;
            accountsEntriesList.appendChild(li);
        });
    });
}

function main(){
    const promise = getDatabase();
    promise.then((promiseValue) => {
    const repository = new Repository(promiseValue);
    updateDisplay(repository); 
        const btn = document.getElementById("sendButton");
        btn.addEventListener('click', () => {
            const result = checkInputsValues();
            if(result != null) storeAccountResult(repository, result);
            else console.log("Insert valid values");
            updateDisplay(repository);
        });       
    });
}

main();
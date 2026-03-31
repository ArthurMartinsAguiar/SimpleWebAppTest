import { AccountValues } from "../../model/AccountValues.js";

export class Database{
    
    static openDatabase(){
        return new Promise((resolve, reject) => {
            const request = window.indexedDB.open("FinanceDatabaseApp", 1);
            
            request.onupgradeneeded = (event) => {
                console.log("Creating database schema!");
                const db = event.target.result;
                Database.createSchema(db);
            };

            request.onerror = (event) =>{
                console.log("Error: ", event.target.error);
                reject(event.target.error);
            }

            request.onsuccess = (event) => {
                console.log("Database opened successfully!");
                const db = event.target.result
                resolve(db);
            }

        });
    }

    static createSchema(database){
        database.onerror = () => {
            console.log("Error loading database");
            return;
        }

        if(!database.objectStoreNames.contains("AccountEntries")){
            const objectEntryStore = database.createObjectStore("AccountEntries", {
                keyPath: "id",
                autoIncrement: true,
            });

            objectEntryStore.createIndex("value", "value", {unique: false});
            objectEntryStore.createIndex("description", "description", {unique: false});
            objectEntryStore.createIndex("accountEntryCategory", "accountEntryCategory", {unique: false});
            objectEntryStore.createIndex("accountNature", "accountNature", {unique: false});
        }

        if(!database.objectStoreNames.contains("AccountValues")){
            const objectAccountStore = database.createObjectStore("AccountValues", {
                keyPath: "id",
                autoIncrement: false,
            });

            objectAccountStore.createIndex("creditAmount", "creditAmount", {unique:false});
            objectAccountStore.createIndex("debitAmount", "debitAmount", {unique:false});

            objectAccountStore.transaction.oncomplete = (event) => {
                const transaction = database.transaction("AccountValues", "readwrite");
                const objectAccountStoreTransaction = transaction.objectStore("AccountValues");
                const request = objectAccountStoreTransaction.add(new AccountValues());
                request.onsuccess = () => {
                    console.log("LOG - ACCOUNT VALUES STARTED WITH ZERO!");
                }
                request.onerror = (event) => {
                    console.log(event.target.error);
                }
            }
        }
    }
}
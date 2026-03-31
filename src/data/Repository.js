export class Repository {

    #database;
    constructor(database){
        this.#database = database;
    }

    storeAccountEntry(accountEntry) {
        return new Promise((resolve, reject) => { 
            const transaction = this.#database.transaction(["AccountEntries", "AccountValues"], "readwrite");
            const accountEntryStore = transaction.objectStore("AccountEntries");
            
            const request = accountEntryStore.add(accountEntry);
            request.onsuccess = () => { 
                console.log("Account Entry Inserted!"); 
                this.updateAccountValues(transaction, accountEntry.value, accountEntry.accountNature);
            };   
            request.onerror = () => { 
                console.log("Account Entry not inserted!");
            };
            
            transaction.oncomplete = () => { resolve(); };
            transaction.onerror = () => { reject(transaction.error); };
        });
    }

    getAccountEntries(){
        return new Promise((resolve, reject) => {
            let accountEntries = [];
            const transaction = this.#database.transaction(["AccountEntries"], "readonly");
            const accountEntryStore = transaction.objectStore("AccountEntries");
            
            accountEntryStore.getAll().onsuccess = (event) => {
                accountEntries = event.target.result;
            };
            
            transaction.oncomplete = () => { resolve(accountEntries); };
        });
    }

    deleteAllEntries(){
        return new Promise((resolve, reject) => { 
            const transaction = this.#database.transaction(["AccountEntries"], "readwrite");
            transaction.oncomplete = () => { resolve(console.log("Transaction to clear data ended!")); };
            console.log("Transaction to clear data started!");
                
            const accountEntryStore = transaction.objectStore("AccountEntries");
            const request = accountEntryStore.clear();
            request.onsuccess = () => { console.log("Data cleared!"); };   
            request.onerror = () => { reject("Failed to clear data!"); };
            console.log("Request to clear data started!");   
        });
    }

    //
    updateAccountValues(transaction, value, accountNature){
        const accountValueStore = transaction.objectStore("AccountValues");
        const request = accountValueStore.get(1);
        request.onsuccess = (event) => {
            const currentAccountValues = event.target.result;
            switch(accountNature){
                case "credit": {
                    currentAccountValues.creditAmount += value;
                    break;
                };
                case "debit": {
                    currentAccountValues.debitAmount += value;
                    break;
                }
                default: { break; };
            }
            const updateRequest = accountValueStore.put(currentAccountValues);
            updateRequest.onsuccess = () => {
                console.log("Updating account values!");
            }
        }
    }

    getAccountValues(){
        return new Promise((resolve, reject) => {
            let currentAccountValues;
            const transaction = this.#database.transaction("AccountValues", "readonly");
            const accountValueStore = transaction.objectStore("AccountValues");
            const request = accountValueStore.get(1);
            request.onsuccess = (event) => {
                currentAccountValues = event.target.result;
            }
            request.onerror = (event) => {
                console.log(event.target.error);
            }
            transaction.oncomplete = () => { resolve(currentAccountValues); };
            
        });
    }
}



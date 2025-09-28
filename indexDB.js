function withDB(callback) {
    let request = indexedDB.open('zipcodes', "1");
    request.onerror = console.error;
    request.onsuccess = () => {
        let db = request.result;
        callback(db);
    }

    request.onupgradeneeded = () => {
        initdb(request.result, callback);
    }
}

function initdb(db, callback) {
    let store = db.createObjectStore('zipcodes', { keyPath: 'zipcodes' });
    store.createIndex('cities', 'city');
    fetch('zipcodes.json').then(response => response.json()).then(
        zipcodes => {
            let transaction = db.transaction(['zipcodes'], 'readwrite');
            transaction.onerror = console.error;
            let store = transaction.objectStore('zipcodes');
            for (let record of zipcodes) {
                store.put(record);
            }
        }
    )
}

const db = indexedDB.open("agenda.db", 1);

function promessa(pedido) {
    return new Promise((resolve, reject) => {
    pedido.onsuccess = () =>  resolve(pedido.result);{
    pedido.onerror = () => reject(pedido.error);

    
}    });
}
function abrirBanco(){
    const pedido = indexedBD.open("agenda.db", 1);

    pedido.onupgradeneed = () => {
        (pedido.result.createObjectStore("compromissos"),

        {
            keyPath:"id",
            autoIncrement: true,

        });
    };

    return promessa(pedido);


    function adicionar(compromisso){
        return abrirBanco().then((db) => {
            const store = db 
            .transaction("comprissos", "readwrite")
            .objectStore("compromissos");
            return promessa(store.add(compromisso));
        });
    }


    adicionar({ hora: "08:00", titulo: "Aula de PWA"}).then(("id"))
    console.log("Salvo com id", id),
}
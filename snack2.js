/* 🏆 Snack 2

Crea la funzione lanciaDado() che restituisce una Promise che, dopo 3 secondi, genera un numero casuale tra 1 e 6. 
Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.

🎯 Bonus: HOF con closure per memorizzare l'ultimo lancio
Modifica la funzione in creaLanciaDado(), che restituisce una closure che memorizza l'ultimo risultato. 
Se il numero esce due volte di fila, stampa "Incredibile!". */

const creaLanciaDado = () => {
    let ultimoRisultato = 0;
    return () => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const rejectChance = Math.floor((Math.random() * 10) + 1);
                if (rejectChance <= 2) {
                    reject("Il dado si è incastrato.");
                } else {
                    const number = Math.floor((Math.random() * 6) + 1);
                    resolve(number);
                    number === ultimoRisultato && console.log("Incredibile!");
                    ultimoRisultato = number
                }
            }, 3000)
        })
            .then(res => console.log(res))
            .catch(error => console.log(error))
    }
}

const lanciaDado = creaLanciaDado();

lanciaDado();
lanciaDado();
lanciaDado();
lanciaDado();
lanciaDado();
lanciaDado();
lanciaDado();
lanciaDado();
lanciaDado();
lanciaDado();



function Gioco(lanci){
    let giocatore_1 = 0;
    let giocatore_2 = 0;

    for (let i = 0; i < lanci; i++) {
        let dado_1 = Math.floor(Math.random() * 6) + 1;
        let dado_2 = Math.floor(Math.random() * 6) + 1;

        giocatore_1 += dado_1;
        giocatore_2 += dado_2;

    }
    if (giocatore_1 > giocatore_2) { 
        return " Player 1 ha vinto con " + giocatore_1 + " punti";}
        else if (giocatore_2 > giocatore_1) { 
            return "Player 2 ha vinto con " + giocatore_2 + " punti";
        } else if (giocatore_1 === giocatore_2) {
            return " Pareggio con " + giocatore_1 + " punti ciascuno";
        }
    }

    let lanci = Number(prompt
        ("Inserisci il numero di lanci devono fare i Player:"));

    let risultato = Gioco(lanci);
    console.log(risultato);





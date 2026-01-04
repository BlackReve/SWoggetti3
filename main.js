let bowling = {
    players: [
        {name: 'Livio', scores: []},
        {name: 'Paola', scores: []},
        {name: 'Filippo', scores: []},
        {name: 'Giuseppe', scores: []}
    ],


makeScore: function() {
    this.players.forEach(giocatore => {
        for(let i = 1; i <= 10; i++) {
    giocatore.scores.push(Math.floor(Math.random() * (10 - 1 +1) + 1));
        }
        console.log(giocatore.scores);
        
}) 
},

finalResult: function() {
    this.players.forEach(giocatore => {
        let tot = giocatore.scores.reduce((acc, num) => acc + num)
        giocatore.totale = tot
    }) 
    this.players.sort((a, b) => b.totale - a.totale)
},

newPlayer: function(nome) {
    let newPlayer = {name: nome, scores: []}
    for(let i = 1; i <= 10; i++) {
        newPlayer.scores.push(Math.floor(Math.random() * (10 - 1 +1) + 1));
    }
    this.players.push(newPlayer);
    console.log(newPlayer.scores);
    
},

winner: function() {
    let winner = this.players[0]
    console.log(`IL VINCITORE E' ${winner.name} CON ${winner.totale}`);
}


}

bowling.makeScore();
bowling.finalResult();
bowling.newPlayer('Mario');
bowling.winner();

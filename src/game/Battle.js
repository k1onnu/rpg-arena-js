function play(players) {
    console.log('НАЧАЛО БИТВЫ\n');
    let round = 0;
    let alivePlayers = players.filter(p => !p.isDead());
  
    while (alivePlayers.length > 1) {
      round++;
      console.log(`--- Раунд ${round} ---`);
      
      for (let player of players) {
        if (player.isDead()) continue;
        console.log(`\nХод ${player.name} (${player.description})`);
        player.turn(players);
        alivePlayers = players.filter(p => !p.isDead());
        if (alivePlayers.length <= 1) break;
      }
      
      console.log(`\nСтатус после раунда ${round}:`);
      players.forEach(p => {
        console.log(`${p.name} (${p.description}): жизнь=${p.life}, мана=${p.magic}, позиция=${p.position}`);
      });
    }
  
    console.log('\nРЕЗУЛЬТАТ БИТВЫ');
    if (alivePlayers.length === 1) {
      console.log(`ПОБЕДИТЕЛЬ: ${alivePlayers[0].name} (${alivePlayers[0].description})`);
    } else {
      console.log('НИЧЬЯ (все мертвы)');
    }
  }
  
  module.exports = { play };
const { play } = require('../src/game/Battle');
const Warrior = require('../src/characters/Warrior');
const Archer = require('../src/characters/Archer');
const Mage = require('../src/characters/Mage');

describe('Battle System Tests', () => {
  let consoleLogSpy;

  beforeEach(() => {
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
  });

  test('play() determines winner when one player remains', () => {
    const warrior = new Warrior(0, 'Сильный Воин');
    const archer = new Archer(5, 'Слабый Лучник');
    
    archer.life = 0;
    
    const players = [warrior, archer];
    
    play(players);
    
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('ПОБЕДИТЕЛЬ'));
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Сильный Воин'));
  });

  test('play() handles empty players array', () => {
    const players = [];
    
    play(players);
    
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('НИЧЬЯ'));
  });

  test('play() handles all players dead', () => {
    const warrior = new Warrior(0, 'Мертвый Воин');
    const archer = new Archer(5, 'Мертвый Лучник');
    
    warrior.life = 0;
    archer.life = 0;
    
    play([warrior, archer]);
    
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('НИЧЬЯ'));
  });

  test('Players take turns in correct order', () => {
    const warrior = new Warrior(0, 'Воин');
    const archer = new Archer(3, 'Лучник');
    const mage = new Mage(6, 'Маг');
    
    const warriorTurnSpy = jest.spyOn(warrior, 'turn');
    const archerTurnSpy = jest.spyOn(archer, 'turn');
    const mageTurnSpy = jest.spyOn(mage, 'turn');
    
    play([warrior, archer, mage]);
    
    expect(warriorTurnSpy).toHaveBeenCalled();
    expect(archerTurnSpy).toHaveBeenCalled();
    expect(mageTurnSpy).toHaveBeenCalled();
  });

  test('Dead players do not take turns', () => {
    const warrior = new Warrior(0, 'Живой Воин');
    const archer = new Archer(3, 'Мертвый Лучник');
    const anotherWarrior = new Warrior(6, 'Другой Воин');
    
    archer.life = 0;
    
    const warriorTurnSpy = jest.spyOn(warrior, 'turn');
    const archerTurnSpy = jest.spyOn(archer, 'turn');
    const anotherTurnSpy = jest.spyOn(anotherWarrior, 'turn');
    
    play([warrior, archer, anotherWarrior]);
    
    expect(warriorTurnSpy).toHaveBeenCalled();
    expect(anotherTurnSpy).toHaveBeenCalled();
    expect(archerTurnSpy).not.toHaveBeenCalled();
  });

  test('Battle ends when only one player remains alive', () => {
    const strongWarrior = new Warrior(0, 'Сильный');
    const weakArcher = new Archer(2, 'Слабый');
    const weakMage = new Mage(4, 'Слабый Маг');
    
    weakArcher.life = 1;
    weakMage.life = 1;
    
    play([strongWarrior, weakArcher, weakMage]);
    
    const aliveCount = [strongWarrior, weakArcher, weakMage].filter(p => !p.isDead()).length;
    expect(aliveCount).toBe(1);
  });
});

describe('Integration: Full Battle Scenario', () => {
  test('Warrior defeats Archer at close range', () => {
    const warrior = new Warrior(0, 'Воин');
    const archer = new Archer(5, 'Лучник');
    
    // Воин двигается к лучнику
    while (warrior.position < archer.position && warrior.speed > 0) {
      const distance = archer.position - warrior.position;
      const moveDistance = Math.min(distance, warrior.speed);
      warrior.moveRight(moveDistance);
    }
    
    // Атакуем лучника
    for(let i = 0; i < 10 && !archer.isDead() && !warrior.isDead(); i++) {
      warrior.tryAttack(archer);
    }
    
    expect(archer.isDead()).toBe(true);
    expect(warrior.isDead()).toBe(false);
  });
});
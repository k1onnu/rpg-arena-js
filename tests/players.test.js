const Player = require('../src/core/Player');
const Warrior = require('../src/characters/Warrior');
const { Sword } = require('../src/core/Weapon');

describe('Player Tests', () => {
  test('getLuck returns number between 0 and 1', () => {
    const player = new Player(5, 'Test');
    const luck = player.getLuck();
    expect(luck).toBeGreaterThanOrEqual(0);
    expect(luck).toBeLessThanOrEqual(1);
  });

  test('takeDamage reduces life and does not go below 0', () => {
    const player = new Player(0, 'Test');
    player.takeDamage(30);
    expect(player.life).toBe(70);
    
    player.takeDamage(100);
    expect(player.life).toBe(0);
  });

  test('move methods respect speed limit', () => {
    const warrior = new Warrior(10, 'Test');
    warrior.moveLeft(5);
    expect(warrior.position).toBe(8);
    
    warrior.moveRight(3);
    expect(warrior.position).toBe(10);
    
    warrior.moveRight(10);
    expect(warrior.position).toBe(12);
  });

  test('isDead returns true when life is 0', () => {
    const player = new Player(0, 'Test');
    expect(player.isDead()).toBe(false);
    
    player.takeDamage(100);
    expect(player.isDead()).toBe(true);
  });
});
const { Sword, Bow, Knife, Arm } = require('../src/core/Weapon');

describe('Weapon Tests', () => {
  test('takeDamage reduces durability correctly', () => {
    const sword = new Sword();
    sword.takeDamage(100);
    expect(sword.durability).toBe(400);
    
    sword.takeDamage(500);
    expect(sword.durability).toBe(0);
  });

  test('getDamage returns correct values', () => {
    const bow = new Bow();
    expect(bow.getDamage()).toBe(10);
    
    bow.takeDamage(140);
    expect(bow.getDamage()).toBe(10);
    
    bow.takeDamage(60);
    expect(bow.getDamage()).toBe(0);
  });

  test('isBroken works correctly', () => {
    const knife = new Knife();
    expect(knife.isBroken()).toBe(false);
    
    knife.durability = 0;
    expect(knife.isBroken()).toBe(true);
  });

  test('Arm never breaks', () => {
    const arm = new Arm();
    arm.takeDamage(1000);
    expect(arm.durability).toBe(Infinity);
    expect(arm.getDamage()).toBe(1);
  });
});
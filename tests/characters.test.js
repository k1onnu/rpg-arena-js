const Warrior = require('../src/characters/Warrior');
const Archer = require('../src/characters/Archer');
const Mage = require('../src/characters/Mage');
const Dwarf = require('../src/characters/Dwarf');
const Crossbowman = require('../src/characters/Crossbowman');
const Demiurge = require('../src/characters/Demiurge');
const Sword = require('../src/core/Weapon').Sword;
const Bow = require('../src/core/Weapon').Bow;

describe('Warrior Tests', () => {
  let warrior;

  beforeEach(() => {
    warrior = new Warrior(5, 'Тестовый Воин');
  });

  test('Warrior has correct initial stats', () => {
    expect(warrior.life).toBe(120);
    expect(warrior.magic).toBe(20);
    expect(warrior.speed).toBe(2);
    expect(warrior.description).toBe('Воин');
    expect(warrior.weapon).toBeInstanceOf(Sword);
  });

  test('Warrior redirects damage to mana when life < 50% and luck > 0.8', () => {
    warrior.life = 50; // менее 50% от 120
    warrior.magic = 30;
    // Мокаем getLuck для возврата > 0.8
    warrior.getLuck = jest.fn(() => 0.9);
    
    warrior.takeDamage(20);
    
    expect(warrior.magic).toBe(10); // мана уменьшилась на 20
    expect(warrior.life).toBe(50); // жизнь не изменилась
  });

  test('Warrior takes damage to life when no mana left', () => {
    warrior.life = 50;
    warrior.magic = 5;
    warrior.getLuck = jest.fn(() => 0.9);
    
    warrior.takeDamage(20);
    
    expect(warrior.magic).toBe(0);
    expect(warrior.life).toBe(35); // 50 - (20-5) = 35
  });
});

describe('Mage Tests', () => {
  let mage;

  beforeEach(() => {
    mage = new Mage(3, 'Тестовый Маг');
  });

  test('Mage has correct initial stats', () => {
    expect(mage.life).toBe(70);
    expect(mage.magic).toBe(100);
    expect(mage.attack).toBe(5);
  });

  test('Mage takes half damage when mana > 50%', () => {
    mage.magic = 80; // > 50% от 100
    mage.life = 70;
    
    mage.takeDamage(40);
    
    expect(mage.life).toBe(50); // 70 - 20 (половина от 40)
    expect(mage.magic).toBe(68); // 80 - 12
  });

  test('Mage takes full damage when mana <= 50%', () => {
    mage.magic = 40; // <= 50%
    mage.life = 70;
    
    mage.takeDamage(30);
    
    expect(mage.life).toBe(40); // 70 - 30
    expect(mage.magic).toBe(40); // мана не уменьшилась
  });
});

describe('Archer Tests', () => {
  let archer;

  beforeEach(() => {
    archer = new Archer(2, 'Тестовый Лучник');
  });

  test('Archer has correct initial stats', () => {
    expect(archer.life).toBe(80);
    expect(archer.magic).toBe(35);
    expect(archer.agility).toBe(10);
    expect(archer.weapon).toBeInstanceOf(Bow);
  });

  test('Archer getDamage formula includes distance factor', () => {
    archer.attack = 5;
    archer.getLuck = jest.fn(() => 0.5);
    archer.weapon.getDamage = jest.fn(() => 10);
    archer.weapon.range = 3;
    
    const damageAtDist1 = archer.getDamage(1);
    const damageAtDist2 = archer.getDamage(2);
    const damageAtDist3 = archer.getDamage(3);
    
    // (5+10)*0.5*1/3 = 2.5
    expect(damageAtDist1).toBeCloseTo(2.5);
    // (5+10)*0.5*2/3 = 5
    expect(damageAtDist2).toBeCloseTo(5);
    // (5+10)*0.5*3/3 = 7.5
    expect(damageAtDist3).toBeCloseTo(7.5);
  });
});

describe('Dwarf Tests', () => {
  let dwarf;

  beforeEach(() => {
    dwarf = new Dwarf(0, 'Тестовый Гном');
  });

  test('Dwarf has correct stats', () => {
    expect(dwarf.life).toBe(130);
    expect(dwarf.attack).toBe(15);
    expect(dwarf.luck).toBe(20);
    expect(dwarf.description).toBe('Гном');
  });

  test('Every 6th hit deals half damage if luck > 0.5', () => {
    dwarf.getLuck = jest.fn(() => 0.6);
    dwarf.life = 130;
    
    // 5 обычных ударов
    for(let i = 0; i < 5; i++) {
      dwarf.takeDamage(10);
    }
    expect(dwarf.life).toBe(80); // 130 - 50
    
    // 6-й удар - уменьшен вдвое
    dwarf.takeDamage(10);
    expect(dwarf.life).toBe(75); // 80 - 5
    expect(dwarf.hitCounter).toBe(6);
  });
});

describe('Crossbowman Tests', () => {
  let crossbowman;

  beforeEach(() => {
    crossbowman = new Crossbowman(4, 'Тестовый Арбалетчик');
  });

  test('Crossbowman has LongBow', () => {
    expect(crossbowman.weapon.name).toBe('Длинный лук');
    expect(crossbowman.weapon.attack).toBe(15);
    expect(crossbowman.weapon.range).toBe(4);
  });
});

describe('Demiurge Tests', () => {
  let demiurge;

  beforeEach(() => {
    demiurge = new Demiurge(1, 'Тестовый Демиург');
  });

  test('Demiurge deals 1.5x damage when magic > 0 and luck > 0.6', () => {
    demiurge.magic = 50;
    demiurge.getLuck = jest.fn(() => 0.7);
    demiurge.attack = 6;
    demiurge.weapon.getDamage = jest.fn(() => 10);
    
    const damage = demiurge.getDamage(1);
    
    // (6+10)*0.7*1.5 = 16.8
    expect(damage).toBeCloseTo(16.8);
  });
});
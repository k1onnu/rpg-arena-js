const Warrior = require('./characters/Warrior');
const Archer = require('./characters/Archer');
const Mage = require('./characters/Mage');
const Dwarf = require('./characters/Dwarf');
const { play } = require('./game/Battle');

// Создаём персонажей
const warrior = new Warrior(0, 'Алёша Попович');
const archer = new Archer(3, 'Леголас');
const mage = new Mage(6, 'Гэндальф');
const dwarf = new Dwarf(1, 'Гимли');

console.log('ТЕСТ ХАРАКТЕРИСТИК');
console.log(`${warrior.name}: жизнь=${warrior.life}, мана=${warrior.magic}, скорость=${warrior.speed}`);
console.log(`${archer.name}: жизнь=${archer.life}, мана=${archer.magic}, ловкость=${archer.agility}`);
console.log(`${mage.name}: жизнь=${mage.life}, мана=${mage.magic}`);

console.log('\nТЕСТ ДВИЖЕНИЯ');
console.log(`Начальная позиция ${warrior.name}: ${warrior.position}`);
warrior.moveRight(5);
console.log(`После moveRight(5): ${warrior.position}`);
warrior.moveLeft(2);
console.log(`После moveLeft(2): ${warrior.position}`);

console.log('\nТЕСТ АТАКИ');
console.log(`Расстояние между ${warrior.name} (${warrior.position}) и ${archer.name} (${archer.position}) = ${Math.abs(warrior.position - archer.position)}`);
warrior.tryAttack(archer);
console.log(`${archer.name} жизнь: ${archer.life}`);

console.log('\nТЕСТ ОСОБЫХ СПОСОБНОСТЕЙ');
console.log('Тест Воина: снижаем жизнь до 50%');
warrior.life = 50;
warrior.magic = 20;
console.log(`До атаки: жизнь=${warrior.life}, мана=${warrior.magic}`);
warrior.takeDamage(15);
console.log(`После атаки: жизнь=${warrior.life}, мана=${warrior.magic}`);

console.log('\nТЕСТ ПОЛНОЙ БИТВЫ');
const players = [warrior, archer, mage, dwarf];
play(players);
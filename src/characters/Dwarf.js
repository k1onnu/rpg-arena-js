const Warrior = require('./Warrior');
const { Axe, Knife, Arm } = require('../core/Weapon');

class Dwarf extends Warrior {
  constructor(position, name) {
    super(position, name);
    this.life = 130;
    this.attack = 15;
    this.luck = 20;
    this.description = 'Гном';
    this.weapon = new Axe();
    this.weaponProgression = [Axe, Knife, Arm];
    this.hitCounter = 0;
  }

  takeDamage(damage) {
    this.hitCounter++;
    if (this.hitCounter % 6 === 0 && this.getLuck() > 0.5) {
      damage /= 2;
      console.log(`${this.name} уменьшает урон вдвое (каждый 6-й удар). Новый урон: ${damage.toFixed(2)}`);
    }
    super.takeDamage(damage);
  }
}

module.exports = Dwarf;
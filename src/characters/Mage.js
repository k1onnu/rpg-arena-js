const Player = require('../core/Player');
const { Staff, Knife, Arm } = require('../core/Weapon');

class Mage extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 70;
    this.magic = 100;
    this.attack = 5;
    this.agility = 8;
    this.description = 'Маг';
    this.weapon = new Staff();
    this.weaponProgression = [Staff, Knife, Arm];
    this.maxMagic = 100;
  }

  takeDamage(damage) {
    if (this.magic > this.maxMagic * 0.5) {
      const reducedDamage = damage / 2;
      this.magic = Math.max(0, this.magic - 12);
      console.log(`${this.name} использует магический щит, урон уменьшен вдвое до ${reducedDamage.toFixed(2)}. Мана: ${this.magic}`);
      super.takeDamage(reducedDamage);
    } else {
      super.takeDamage(damage);
    }
  }
}

module.exports = Mage;
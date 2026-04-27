const Mage = require('./Mage');
const { StormStaff, Knife, Arm } = require('../core/Weapon');

class Demiurge extends Mage {
  constructor(position, name) {
    super(position, name);
    this.life = 80;
    this.magic = 120;
    this.attack = 6;
    this.luck = 12;
    this.description = 'Демиург';
    this.weapon = new StormStaff();
    this.weaponProgression = [StormStaff, Knife, Arm];
    this.maxMagic = 120;
  }

  getDamage(distance) {
    let damage = super.getDamage(distance);
    if (this.magic > 0 && this.getLuck() > 0.6) {
      damage *= 1.5;
      console.log(`${this.name} усиливает урон магией! Новый урон: ${damage.toFixed(2)}`);
    }
    return damage;
  }
}

module.exports = Demiurge;
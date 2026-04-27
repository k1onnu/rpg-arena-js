const Player = require('../core/Player');
const { Bow, Knife, Arm } = require('../core/Weapon');

class Archer extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 80;
    this.magic = 35;
    this.attack = 5;
    this.agility = 10;
    this.description = 'Лучник';
    this.weapon = new Bow();
    this.weaponProgression = [Bow, Knife, Arm];
  }

  getDamage(distance) {
    if (distance > this.weapon.range) return 0;
    const weaponDamage = this.weapon.getDamage();
    
    if (distance === 0) {
      return (this.attack + weaponDamage) * this.getLuck() * this.weapon.range;
    }
    
    return (this.attack + weaponDamage) * this.getLuck() * distance / this.weapon.range;
  }
}

module.exports = Archer;
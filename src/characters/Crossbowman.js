const Archer = require('./Archer');
const { LongBow, Knife, Arm } = require('../core/Weapon');

class Crossbowman extends Archer {
  constructor(position, name) {
    super(position, name);
    this.life = 85;
    this.attack = 8;
    this.agility = 20;
    this.luck = 15;
    this.description = 'Арбалетчик';
    this.weapon = new LongBow();
    this.weaponProgression = [LongBow, Knife, Arm];
  }
}

module.exports = Crossbowman;
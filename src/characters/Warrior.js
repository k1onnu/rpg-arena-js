const Player = require('../core/Player');
const { Sword, Knife, Arm } = require('../core/Weapon');

class Warrior extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 120;
    this.speed = 2;
    this.description = 'Воин';
    this.weapon = new Sword();
    this.weaponProgression = [Sword, Knife, Arm];
    this.maxLife = 120;
  }

  takeDamage(damage) {
    if (this.life < this.maxLife * 0.5 && this.getLuck() > 0.8) {
      const manaDamage = Math.min(damage, this.magic);
      this.magic -= manaDamage;
      const remainingDamage = damage - manaDamage;
      if (remainingDamage > 0) {
        this.life = Math.max(0, this.life - remainingDamage);
      }
      console.log(`${this.name} перенаправляет ${manaDamage.toFixed(2)} урона в ману, остаток ${remainingDamage.toFixed(2)} в жизнь. Мана: ${this.magic}, жизнь: ${this.life}`);
    } else {
      super.takeDamage(damage);
    }
  }
}

module.exports = Warrior;
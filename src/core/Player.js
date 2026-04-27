const { Arm } = require('./Weapon');

class Player {
  constructor(position, name) {
    this.life = 100;
    this.magic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;
    this.description = 'Игрок';
    this.weapon = new Arm();
    this.position = position;
    this.name = name;
    this.weaponProgression = [Arm];
  }

  getLuck() {
    const randomNumber = Math.random() * 100;
    return (randomNumber + this.luck) / 100;
  }

  getDamage(distance) {
    if (distance > this.weapon.range) return 0;
    const weaponDamage = this.weapon.getDamage();
    
    if (distance === 0) {
      return (this.attack + weaponDamage) * this.getLuck();
    }
    
    return (this.attack + weaponDamage) * this.getLuck() / distance;
  }

  takeDamage(damage) {
    this.life = Math.max(0, this.life - damage);
  }

  isDead() {
    return this.life === 0;
  }

  moveLeft(distance) {
    const shift = Math.min(distance, this.speed);
    this.position -= shift;
  }

  moveRight(distance) {
    const shift = Math.min(distance, this.speed);
    this.position += shift;
  }

  move(distance) {
    if (distance < 0) {
      this.moveLeft(Math.abs(distance));
    } else {
      this.moveRight(distance);
    }
  }

  isAttackBlocked() {
    return this.getLuck() > (100 - this.luck) / 100;
  }

  dodged() {
    const threshold = (100 - this.agility - this.speed * 3) / 100;
    return this.getLuck() > threshold;
  }

  takeAttack(damage) {
    if (this.isAttackBlocked()) {
      console.log(`${this.name} блокирует атаку! Оружие ${this.weapon.name} получает урон ${damage}.`);
      this.weapon.takeDamage(damage);
      this.checkWeapon();
      return;
    }
    if (this.dodged()) {
      console.log(`${this.name} уклоняется от атаки!`);
      return;
    }
    console.log(`${this.name} получает ${damage.toFixed(2)} урона.`);
    this.takeDamage(damage);
  }

  checkWeapon() {
    if (this.weapon.isBroken()) {
      const currentClass = this.weapon.constructor;
      const index = this.weaponProgression.findIndex(cls => cls === currentClass);
      if (index !== -1 && index + 1 < this.weaponProgression.length) {
        const NextWeaponClass = this.weaponProgression[index + 1];
        this.weapon = new NextWeaponClass();
        console.log(`${this.name} берёт ${this.weapon.name}!`);
      }
    }
  }

  tryAttack(enemy) {
    const distance = Math.abs(this.position - enemy.position);
    if (distance > this.weapon.range) {
      console.log(`${this.name} не может атаковать ${enemy.name} - слишком далеко.`);
      return;
    }

    const wear = 10 * this.getLuck();
    this.weapon.takeDamage(wear);
    this.checkWeapon();

    let damage = this.getDamage(distance);
    if (this.position === enemy.position) {
      damage *= 2;
      console.log(`${this.name} атакует в упор! Урон удвоен.`);
    }

    console.log(`${this.name} атакует ${enemy.name} на дистанции ${distance}, нанося ${damage.toFixed(2)} урона.`);
    enemy.takeAttack(damage);

    if (this.position === enemy.position) {
      enemy.moveRight(1);
      console.log(`${enemy.name} отскакивает на 1 позицию вправо.`);
    }
  }

  chooseEnemy(players) {
    const aliveEnemies = players.filter(p => !p.isDead() && p !== this);
    if (aliveEnemies.length === 0) return null;
    return aliveEnemies.reduce((min, p) => p.life < min.life ? p : min);
  }

  moveToEnemy(enemy) {
    const direction = enemy.position - this.position;
    this.move(direction);
    console.log(`${this.name} двигается к ${enemy.name}. Новая позиция: ${this.position}`);
  }

  turn(players) {
    const enemy = this.chooseEnemy(players);
    if (!enemy) return;
    this.moveToEnemy(enemy);
    this.tryAttack(enemy);
  }
}

module.exports = Player;
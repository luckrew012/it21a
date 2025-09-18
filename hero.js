class Hero{

    #health;
    constructor(name,health,attack){

        this.name = name;
        this.#health = health;
        this.attack = attack;
    }


    getHealth(){
        return this.#health;
    }
    getStats(){
        console.log("Name:" + this.name)
        console.log("Health:" + this.#health)
        console.log("Attack:" + this.attack)
    }
}

class Warrior extends Hero{

useAbility(){
    console.log(`${this.name} uses power Strike`);
}

}

class Mage extends Hero{

    constructor(name,health,attack,mana){
    super(name,health,attack);
    this.mana = mana;

    }
    useAbility(){
        console.log(`${this.name} cast Fireball`)
    }
}
function performAbility(hero){
    console.log("n/");
    hero.useAbility();
}



const Thorin = new Warrior("Thorin",100,10);

Thorin.useAbility();
Thorin.getStats();

const gandal = new Mage("gandal",80,8,50)
gandal.useAbility();
gandal.getStats();

performAbility(Thorin);
performAbility(gandal);
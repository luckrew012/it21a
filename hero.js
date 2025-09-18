class Hero{

    #health;
    constructor(name,health,attack){

        this.name = name;
        this.#health = health;
        this.attack = attack;
        this.Items = [];
    }


    getHealth(){
        return this.#health;
    }

    getAttack(){

        console.log(this.attack);
    }

    getName(){
        console.log(this.name);

    }
    getStats(){
        console.log("/n");
        console.log("Name:" + this.name);
        console.log("Health:" + this.#health);
        console.log("Attack:" + this.attack);
    }
    addItem(item){
        this.Items.push(item);
    }

    totalAttack(){
        return this.attack + this.Items.reduce((sum,i)=>sum + i.bunosAttack,0);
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

class Item{

    constructor(name,bunosAttack){
        this.name = name;
        this.bunosAttack = bunosAttack;
    }
}


function performAbility(hero){
    console.log("/n");
    hero.useAbility();
}

const sword = new Item("Sword",5);
const staff = new Item("staff", 3);

const Thorin = new Warrior("Thorin",100,10);

//Thorin.useAbility();
//Thorin.getStats();

Thorin.getName();
Thorin.getAttack();
Thorin.addItem(sword);
console.log(Thorin.totalAttack());
Thorin.addItem(sword);
console.log(Thorin.totalAttack());
Thorin.addItem(sword);
console.log(Thorin.totalAttack());
Thorin.addItem(sword);
console.log(Thorin.totalAttack());

//const gandal = new Mage("gandal",80,8,50)
//gandal.useAbility();
//gandal.getStats();

//performAbility(Thorin);
//performAbility(gandal);
class Artysta {
    nazwa;

    constructor(nazwa) {
        if (this.constructor == Artysta) {
            throw new Error("Ktoś musi być artystą");
        }

        this.nazwa = nazwa;
    }

    tworzDzielo(nazwa) {
        console.log("Utworzono nowe dzieło o tytule: " + nazwa);
    }
    kontempluj() {
        console.log(this.nazwa + " kontempluje nad swoimi dziełami");
    }
}

class Rzezbiarz extends Artysta {
    constructor(nazwa) {
        super(nazwa);
    }
}

class Malarz extends Artysta {
    constructor(nazwa) {
        super(nazwa);
    }
}
class Pisarz extends Artysta {
    constructor(nazwa) {
        super(nazwa);
    }
}

try {
    const artysta = new Artysta("Artysta");
} catch (e) {
    console.log(e.message);
}

const artysta1 = new Rzezbiarz("Rzeźbiarz");
const artysta2 = new Malarz("Malarz");
const artysta3 = new Pisarz("Pisarz");

artysta1.tworzDzielo("Rzeźba");
artysta1.kontempluj();
artysta2.tworzDzielo("Obraz");
artysta2.kontempluj();
artysta3.tworzDzielo("Nowela");
artysta3.kontempluj();

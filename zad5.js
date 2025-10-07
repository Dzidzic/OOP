class Psowate {
    dajGlos() {
        console.log("WOF WOF");
    }
}

const Szczeniak = Object.create(Psowate);
Szczeniak.dajGlos = () => {
    console.log("hau hau");
};

const Pies = Object.create(Psowate);
Pies.dajGlos = () => {
    console.log("HAU HAU");
};

const Wilk = Object.create(Psowate);
Wilk.dajGlos = () => {
    console.log("GRAW");
};

Szczeniak.dajGlos();
Pies.dajGlos();
Wilk.dajGlos();

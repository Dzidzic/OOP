class SrodekTransportu {
    nazwaPojazdy;

    constructor(nazwaPojazdy) {
        this.nazwaPojazdy = nazwaPojazdy;

        if (this.constructor == SrodekTransportu) {
            throw new Error("Klasa ta jest abstrakcyjna");
        }
    }

    infoSrodkaTransportu() {
        console.log("Nazwa pojazdu: " + this.nazwaPojazdy);
    }
}

class Samolot extends SrodekTransportu {
    czyDlugieSkrzydla;

    constructor(nazwaPojazdy, czyDlugieSkrzydla) {
        super(nazwaPojazdy);

        this.czyDlugieSkrzydla = czyDlugieSkrzydla;
    }

    infoSrodkaTransportu() {
        const skrzydlaTekst = this.czyDlugieSkrzydla
            ? " ma długie skrzydła"
            : " nie ma długich skrzydeł";
        console.log("Samolot o nazwie: " + this.nazwaPojazdy + skrzydlaTekst);
    }
}

class Auto extends SrodekTransportu {
    iloscDrzwi;

    constructor(nazwaPojazdy, iloscDrzwi) {
        super(nazwaPojazdy, iloscDrzwi);

        this.iloscDrzwi = iloscDrzwi;
    }

    infoSrodkaTransportu() {
        console.log(
            "Auto o nazwie: " +
                this.nazwaPojazdy +
                " posiada dzrwi w ilości: " +
                this.iloscDrzwi
        );
    }
}

class Lodz extends SrodekTransportu {
    czyMaZagiel;

    constructor(nazwaPojazdy, czyMaZagiel) {
        super(nazwaPojazdy);

        this.czyMaZagiel = czyMaZagiel;
    }

    infoSrodkaTransportu() {
        const zagielTekst = this.czyMaZagiel ? " ma żagiel" : " nie ma żagla";

        console.log("Lodz o nazwie: " + this.nazwaPojazdy + zagielTekst);
    }
}

try {
    const test1 = new SrodekTransportu("Jakiś pojazd");
} catch (e) {
    console.log(e.message);
}

const test2 = new Samolot("Szybkie Loty", true);
const test3 = new Auto("Szybkie Auto", 5);
const test4 = new Lodz("Żaglówka", true);

test2.infoSrodkaTransportu();
test3.infoSrodkaTransportu();
test4.infoSrodkaTransportu();

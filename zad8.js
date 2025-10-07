class KalkulatorProsty {
    static dodaj(a, b) {
        return a + b;
    }

    static odejmij(a, b) {
        return a - b;
    }

    static pomnoz(a, b) {
        return a * b;
    }

    static podziel(a, b) {
        if (b === 0) {
            throw new Error("Nie można dzielić przez zero!");
        }
        return a / b;
    }
}

console.log("Dodawanie:", KalkulatorProsty.dodaj(5, 3));
console.log("Odejmowanie:", KalkulatorProsty.odejmij(10, 4));
console.log("Mnożenie:", KalkulatorProsty.pomnoz(6, 7));
console.log("Dzielenie:", KalkulatorProsty.podziel(15, 3));

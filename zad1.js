class KontoBankowe {
    #saldo = 0;

    constructor(cash) {
        this.#saldo = cash;
    }

    getSaldo() {
        return this.#saldo;
    }

    deposit(amount) {
        this.#saldo += amount;
    }

    withdraw(amount) {
        this.#saldo -= amount;
    }
}

const test = new KontoBankowe(500);

console.log(test.getSaldo());
test.withdraw(100);
console.log(test.getSaldo());
test.deposit(150);
console.log(test.getSaldo());

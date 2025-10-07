const Osoba = {
    hello() {
        console.log("Welcome");
    },
    gradeList: [5, 4, 5, 2, 3, 5, 1],
    calcAvg() {
        let sum = 0;
        for (let i = 0; i < this.gradeList.length; i++) {
            sum += this.gradeList[i];
        }

        return sum / this.gradeList.length;
    },
};

const Uczen = Object.create(Osoba);

console.log(Osoba.calcAvg());
console.log(Uczen.calcAvg());

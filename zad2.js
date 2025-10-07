class Person {
    static sayHi(firstName, lastName) {
        if (lastName === undefined) console.log("Mam na imię " + firstName);
        else console.log("Nazywam się " + firstName + " " + lastName);
    }
}

Person.sayHi("Mateusz");
Person.sayHi("Mateusz", "Dziedzic");

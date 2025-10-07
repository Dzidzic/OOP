// Klasa Użytkownik
class Uzytkownik {
    imie;
    email;
    haslo;

    constructor(imie, email, haslo) {
        this.imie = imie;
        this.email = email;
        this.haslo = haslo;
    }

    sprawdzHaslo(haslo) {
        const dlugoscOk = haslo.length >= 8;
        const zawieraLitere = /[a-zA-Z]/.test(haslo);
        const zawieraCyfre = /\d/.test(haslo);

        if (dlugoscOk && zawieraLitere && zawieraCyfre) return true;
        return false;
    }
}

const usersList = [];

document.getElementById("userForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const imie = document.getElementById("imie").value;
    const email = document.getElementById("email").value;
    const haslo = document.getElementById("haslo").value;

    const nowyUzytkownik = new Uzytkownik(imie, email, haslo);

    if (!nowyUzytkownik.sprawdzHaslo(haslo))
        alert("Hasło musi mieć min. 8 znaków i zawierać litery oraz cyfry!");
    else usersList.push(nowyUzytkownik);

    console.log(usersList);
});

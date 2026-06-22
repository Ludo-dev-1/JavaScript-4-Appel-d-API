// Fonction pour récuperer tous les personnages avec son nom, son adresse,sa rue, son code postale et sa ville
async function getCharacters() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const characterList = await response.json();

    // pour chaque personnage du tableau
    for (const oneCharacter of characterList) {
        // on affiche le nom du personnage
        console.log(oneCharacter.name, oneCharacter.address.street,oneCharacter.address.zipcode, oneCharacter.address.city);
    }
}
// on appelle la fonction getCharacters
getCharacters();

// Fonction pour récupérer les noms de chaque personnage dans un tableau
async function getCharactersName() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const characterList = await response.json();
    let characterArray =[];

    // pour chaque personnage du tableau
    for (const oneCharacter of characterList) {
        // on affiche le nom du personnage
        characterArray.push(oneCharacter.name)
    }
    console.log(characterArray)
}

getCharactersName();


// Fonction pour récupérer le nom d'un personnage par son mail
async function getCharactersByEmail(email) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users`);
    const characterList = await response.json();

    // pour chaque personnage du tableau
    for (const oneCharacter of characterList) {
        if(oneCharacter.email === email){
            // on affiche le nom du personnage
            console.log("Le nom du personnage avec l'email "+ email +" est " + oneCharacter.name)
        }
    }
}

getCharactersByEmail("Shanna@melissa.tv");


// Fonction pour récupérer le nom d'un personnage par son surnom ou une partie de son surnom
async function getCharactersByUsername(username) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users`);
    const characterList = await response.json();

    // pour chaque personnage du tableau
    for (const oneCharacter of characterList) {
        if(oneCharacter.username.includes(username)){
            // on affiche le nom du personnage
            console.log("Le nom du personnage avec le surnom de "+ username +" est " + oneCharacter.name)
        }
    }
}

console.log("--------")
getCharactersByUsername("Karia");
getCharactersByUsername("Elwyn");
getCharactersByUsername("Leopo");

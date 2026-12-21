const loginCred = {
    name: "dominion",
    age: "19",
    talent: "music"
}

console.log(Object.values(loginCred))

const firebaseConfig = {
    databaseURL: ""
}

const app = initializeApp(firebaseConfig)
const database = getDatabase(app)
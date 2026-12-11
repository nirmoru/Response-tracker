const lockScreen = document.getElementById("lockScreen");
const mainScreen = document.getElementById("mainScreen");
const userInput = document.getElementById("userInput");
const pwInput = document.getElementById("pwInput");
const pwSubmit = document.getElementById("pwSubmit");
const pwError = document.getElementById("pwError");

async function tryUnlock() {
    const email = userInput.value.trim().toLowerCase() + "@app.local";
    const { error } = await db.auth.signInWithPassword({
        email,
        password: pwInput.value
    });
    if ( error ) { pwError.style.display = "block"; return;}
    pwError.style.display = "none";
    lockScreen.style.display = "none";
    mainScreen.style.display = "block";
}

( async () => {
    const { data: { session } } = await db.auth.getSession();
    if ( session ){
        lockScreen.style.display = "block";
        mainScreen.style.display = "none";
    } else {
        lockScreen.style.direction = "block";
    }
})();

pwSubmit.addEventListener("click", tryUnlock);
pwInput.addEventListener("keydown", (e) => { if (e.key == "Enter") tryUnlock(); })
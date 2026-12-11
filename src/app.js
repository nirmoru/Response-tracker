// --- Time Format --- //

function isValidTime(hhmm) {
    if ( !/^\d{4}$/.test(hhmm) ) return false;
    const hh = parseInt(hhmm.slice(0, 2), 10);
    const mm = parseInt(hhmm.slice(2, 4), 10);
    return hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59;
}

function formatTimeDisplay(hhmm){
    return `${hhmm.slice(0, 2)}:${hhmm.slice(2,4)}`;
}

Mustache.escape = text => text;

async function getTemplate(key){
    const {data, error} = await db
        .from("action_template")
        .select("template")
        .eq("key", key)
        .single();

    if (error) {
        console.error("Fetch failed:", error.message);
        return null;
    }

    return data.template;
}

// --- Main Screen --- //
const nameInput1 = document.getElementById("nameInput1");
const nameInput2 = document.getElementById("nameInput2");
const actionInput = document.getElementById("action");
const timeInput = document.getElementById("timeInput");
const timeError = document.getElementById("timeError");
const outputText = document.getElementById("outputText");

async function refreshOutput(){
    const name1 = nameInput1.value;
    const name2 = nameInput2.value;
    const action = actionInput.value;
    const t = timeInput.value;
    const timeOk = isValidTime(t);
    timeError.style.display = (t.length > 0 && !timeOk ) ? "block" : "none";
    
    if (name1 && name2 && timeOk){
        const template = await getTemplate(action); 
        outputText.textContent = Mustache.render(template, {
            name1, name2, hhmm: formatTimeDisplay(t)
        })
    }
}

nameInput1.addEventListener("input", refreshOutput);
nameInput2.addEventListener("input", refreshOutput);
actionInput.addEventListener("input", refreshOutput);
timeInput.addEventListener("input", refreshOutput);
refreshOutput();

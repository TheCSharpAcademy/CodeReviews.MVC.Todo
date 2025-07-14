


//get by id
async function getItem(id) {
    const url = "https://localhost:7145/todoitems/" + id;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const json = await response.json();
        return json;

    } catch (error) {
        console.error(error.message);
    }
}

async function addItem(text) {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
        "name": text,
        "iscomplete": false
    });

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw
    };

    const response = await fetch("https://localhost:7145/todoitems/", requestOptions);
    const json = await response.json();
    return json;
}

//put updateItem()
async function updateItem(id, text) {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
        "name": text,
        "iscomplete": true
    });

    const requestOptions = {
        method: "PUT",
        headers: myHeaders,
        body: raw
    };

    const response = await fetch("https://localhost:7145/todoitems/" + id, requestOptions);
    const json = await response.json();
    return json;
}



//delete
async function deleteItem(id) {
    const url = "https://localhost:7145/todoitems/" + id;

    try {
        const response = await fetch(url, {
            method: "DELETE"
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const json = await response.json();
        return json;

    } catch (error) {
        console.error(error.message);
    }
}






async function getItems(){
    const url = "https://localhost:7145/todoitems/";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const json = await response.json();
        return json;

    } catch (error) {
        console.error(error.message);
    }
}
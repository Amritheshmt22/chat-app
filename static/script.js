const chatBox = document.getElementById("chat-box");

async function sendMessage() {

    const username = document.getElementById("username").value;
    const message = document.getElementById("message").value;

    if(username === "" || message === ""){
        alert("Please fill all fields");
        return;
    }

    await fetch('/send', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            username: username,
            message: message
        })
    });

    document.getElementById("message").value = "";

    loadMessages();
}

async function loadMessages() {

    const response = await fetch('/messages');
    const messages = await response.json();

    chatBox.innerHTML = "";

    messages.forEach(msg => {

        const div = document.createElement("div");

        const currentUser = document.getElementById("username").value;

        div.classList.add("message");

        if(msg.username === currentUser){
            div.classList.add("user-message");
        } else {
            div.classList.add("other-message");
        }

        div.innerHTML = `
            <div class="username">${msg.username}</div>
            <div>${msg.message}</div>
        `;

        chatBox.appendChild(div);
    });

    chatBox.scrollTop = chatBox.scrollHeight;
}

setInterval(loadMessages, 1000);
fetch("./chatbot.html")
.then(response => response.text())
.then(data => {

    document.getElementById("chatbot-container").innerHTML = data;

    document.getElementById("chatbot-box").style.display = "none";
    chargerHistorique();
});


function ouvrirChatbot(){

    document.getElementById("chatbot-box").style.display = "flex";

}



function fermerChatbot(){

    document.getElementById("chatbot-box").style.display = "none";

}
function chargerHistorique(){

    let messages = document.getElementById("messages");

    messages.innerHTML = "";

}
async function sendMessage(){
    console.log("sendMessage lancé");
    let input = document.getElementById("message");

    let message = input.value;


    if(message.trim() === ""){
        return;
    }
    let messages = document.getElementById("messages");
    messages.innerHTML +=
    `
    <div class="user-message">
    👤 ${message}
    </div>
    `;
    sauvegarderHistorique();
    input.value ="";
    messages.scrollTop = messages.scrollHeight;
    try{
        console.log("Envoi vers Flask...");
        let response = await fetch(
            "http://127.0.0.1:8000/chat",
            {
               method:"POST",

               headers:{
                  "Content-Type":"application/json"
               },

               body:JSON.stringify({
                  message:message
               })
            }
        );


    let data = await response.json();
    console.log("Réponse reçue :", data);
    messages.innerHTML +=
    `
    <div class="bot-message">
    🤖 ${data.response}
    </div>
    `;
    sauvegarderHistorique();
    messages.scrollTop = messages.scrollHeight;
    let typing = document.getElementById("typing");

        if(typing){
            typing.remove();
        }


    } catch(error){


        console.log("Erreur chatbot :", error);


        let typing = document.getElementById("typing");

        if(typing){
            typing.remove();
        }


        messages.innerHTML +=
        `
        <div class="bot-message">
            ❌ Erreur de connexion avec l'assistant
        </div>
        `;

    }

}
document.getElementById("message")
.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});
function sauvegarderHistorique(){

    let messages = document.getElementById("messages");

    localStorage.setItem(
        "historiqueChat",
        messages.innerHTML
    );

}
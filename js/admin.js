console.log("admin.js chargé");
const API_URL = "https://stage2026.onrender.com/api/users";
const savedUser = localStorage.getItem("user");

let currentUser = null;

try {

    if(savedUser && savedUser !== "undefined"){

        currentUser = JSON.parse(savedUser);

    }

} catch(error){

    console.log("Erreur localStorage :", error);

    localStorage.removeItem("user");

}

/*if(!currentUser || currentUser.role !== "Admin"){

    alert("Accès interdit");

    window.location.href="login.html";

}*/

// Récupérer les utilisateurs et afficher le tableau
async function getUsers() {

    try {

        const response = await fetch(API_URL);

        const users = await response.json();
        console.log("Utilisateurs reçus :", users);
        const table = document.getElementById("userTable");

        table.innerHTML = "";


        users.forEach(user => {

            const row = document.createElement("tr");


            row.innerHTML = `

                <td>${user.nom}</td>
                <td>${user.prenom}</td>
                <td>${user.email}</td>
                <td>${new Date(user.dateNaissance).toLocaleDateString()}</td>
                <td>${user.sexe}</td>
                <td>${user.etablissement}</td>
                <td>${user.specialite}</td>
                <td>${user.role}</td>

                <td>

                    <button onclick="modifierUser('${user._id}')">
                        Modifier
                    </button>


                    <button onclick="supprimerUser('${user._id}')">
                        Supprimer
                    </button>
                    <button onclick="makeAdmin('${user._id}')">
                        Donner rôle Admin
                    </button>
                </td>

            `;


            table.appendChild(row);

        });


    } catch(error) {

        console.log("Erreur récupération utilisateurs :", error);

    }

}



// Ajouter utilisateur
console.log("admin.js chargé");
document.getElementById("userForm").addEventListener("submit", async function(e){

    console.log("Formulaire détecté");

    e.preventDefault();


    const user = {


        nom: document.getElementById("nom").value,

        prenom: document.getElementById("prenom").value,

        email: document.getElementById("email").value,
        telephone: document.getElementById("telephone").value,
        dateNaissance: document.getElementById("dateNaissance").value,

        sexe: document.getElementById("sexe").value,

        etablissement: document.getElementById("etablissement").value,

        specialite: document.getElementById("specialite").value,
        password: document.getElementById("password").value,
        role: document.getElementById("role").value,
    };



    // Vérification des champs vides

    for(let key in user){

        if(user[key] === ""){

            alert("Veuillez remplir tous les champs");

            return;

        }

    }



    // Vérification email

    if(!user.email.includes("@")){

        alert("Email incorrect");

        return;

    }



    try{


        const response = await fetch(API_URL,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(user)

        });



        const data = await response.json();


        alert("Utilisateur ajouté avec succès");


        document.getElementById("userForm").reset();


        getUsers();



    }catch(error){

        console.log(error);

    }



});




// Supprimer utilisateur

async function supprimerUser(id){


    if(confirm("Voulez-vous supprimer cet utilisateur ?")){


        await fetch(API_URL + "/" + id,{

            method:"DELETE"

        });


        getUsers();


    }

}




// Modifier utilisateur (on prépare la fonction)

async function modifierUser(id) {


    const champ = prompt(
        "Quel champ voulez-vous modifier ?\n\n" +
        "1 - Nom\n" +
        "2 - Prénom\n" +
        "3 - Email\n" +
        "4 - Date naissance\n" +
        "5 - Sexe\n" +
        "6 - Etablissement\n" +
        "7 - Spécialité\n" +
        "8 - Rôle"
    );


    const champs = {

        "1":"nom",
        "2":"prenom",
        "3":"email",
        "4":"dateNaissance",
        "5":"sexe",
        "6":"etablissement",
        "7":"specialite",
        "8":"role"

    };


    const nomChamp = champs[champ];


    if(!nomChamp){

        alert("Choix incorrect");
        return;

    }



    let valeur;


// Vérification selon le champ choisi

if(nomChamp === "sexe"){


    valeur = prompt(
        "Choisir le sexe :\n\n" +
        "1 - Homme\n" +
        "2 - Femme\n" +
        "3 - Autre"
    );


    const sexe = {

        "1":"Homme",
        "2":"Femme",
        "3":"Autre"

    };


    valeur = sexe[valeur];


    if(!valeur){

        alert("Sexe invalide");
        return;

    }


}



else if(nomChamp === "role"){


    valeur = prompt(
        "Choisir le rôle :\n\n" +
        "1 - Utilisateur\n" +
        "2 - Admin"
    );


    const roles = {

        "1":"Utilisateur",
        "2":"Admin"

    };


    valeur = roles[valeur];


    if(!valeur){

        alert("Rôle invalide");
        return;

    }


}



else{


    valeur = prompt("Entrez la nouvelle valeur :");



}


    if(!valeur){

        alert("Valeur vide");
        return;

    }



    const modification = {};

    modification[nomChamp] = valeur;



    try {


        const response = await fetch(API_URL + "/" + id, {

            method:"PUT",

            headers:{

                "Content-Type":"application/json"

            },


            body:JSON.stringify(modification)


        });



        const data = await response.json();


        alert("Modification réussie");


        getUsers();



    }catch(error){


        console.log("Erreur modification :",error);


    }


}

async function makeAdmin(id){

    try {

        // Récupérer les utilisateurs
        const response = await fetch(API_URL);

        const users = await response.json();


        // Chercher l'utilisateur concerné
        const user = users.find(u => u._id === id);

        if(!user){

            alert("Utilisateur introuvable");
            return;

        }


        // Vérifier s'il est déjà Admin
        if(user.role === "Admin"){

            alert("Cet utilisateur est déjà Admin");

            return;

        }



        // Confirmation avant changement
        if(confirm("Voulez-vous transformer cet utilisateur en Admin ?")){


            await fetch(API_URL + "/" + id, {

                method:"PUT",

                headers:{

                    "Content-Type":"application/json"

                },


                body:JSON.stringify({

                    role:"Admin"

                })


            });



            alert("Utilisateur transformé en Admin avec succès");


            getUsers();


        }



    }catch(error){

        console.log("Erreur changement rôle :", error);

    }

}

// Charger les utilisateurs au démarrage

getUsers();
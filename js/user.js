const API_URL = "https://stage2026.onrender.com/api/users";


let userId;



async function chargerProfil(){


    const user = JSON.parse(localStorage.getItem("user"));



    if(!user){

        window.location.href="login.html";
        return;

    }


    userId = user._id;



    document.getElementById("nom").value = user.nom;

    document.getElementById("prenom").value = user.prenom;

    document.getElementById("email").value = user.email;

    document.getElementById("dateNaissance").value =
    user.dateNaissance.substring(0,10);

    document.getElementById("sexe").value = user.sexe;

    document.getElementById("etablissement").value = user.etablissement;

    document.getElementById("specialite").value = user.specialite;

    document.getElementById("role").value = user.role;


}



async function modifierProfil(){

    console.log("ID utilisateur :", userId);

    const modification = {

        nom: document.getElementById("nom").value,

        prenom: document.getElementById("prenom").value,

        email: document.getElementById("email").value,

        dateNaissance: document.getElementById("dateNaissance").value,

        sexe: document.getElementById("sexe").value,

        etablissement: document.getElementById("etablissement").value,

        specialite: document.getElementById("specialite").value

    };


    console.log("Données envoyées :", modification);


    const response = await fetch(API_URL + "/" + userId, {

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body: JSON.stringify(modification)

    });


    const result = await response.json();


    console.log("Réponse serveur :", result);

    localStorage.setItem("user", JSON.stringify(result));
    if(response.ok){

        document.getElementById("message").innerHTML =
        "Modifications enregistrées avec succès";


        // Mise à jour immédiate de l'affichage

        document.getElementById("nom").value = result.nom;

        document.getElementById("prenom").value = result.prenom;

        document.getElementById("email").value = result.email;

        document.getElementById("dateNaissance").value =
        result.dateNaissance.substring(0,10);

        document.getElementById("sexe").value = result.sexe;

        document.getElementById("etablissement").value =
        result.etablissement;

        document.getElementById("specialite").value =
        result.specialite;


    }else{

        document.getElementById("message").innerHTML =
        "Erreur lors de la modification";

    }

}

chargerProfil();
const API_URL = "https://stage2026.onrender.com/api/users";



document.getElementById("registerForm").addEventListener("submit", async function(e){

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

        password: document.getElementById("password").value

    };



    const confirmPassword = document.getElementById("confirmPassword").value;



    // Vérifier les champs vides

    for(let key in user){

        if(user[key] === ""){

            alert("Veuillez remplir tous les champs");

            return;

        }

    }



    // Vérifier email

    if(!user.email.includes("@")){

        alert("Email incorrect");

        return;

    }



    // Vérifier mot de passe

    if(user.password.length < 8){

        alert("Le mot de passe doit contenir au moins 8 caractères");

        return;

    }



    if(user.password !== confirmPassword){

        alert("Les mots de passe ne correspondent pas");

        return;

    }



    try{

        console.log(user);
        const response = await fetch(API_URL + "/register",{

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },


            body:JSON.stringify(user)


        });



        const data = await response.json();



        if(!response.ok){

            alert(data.message);

            return;

        }



        alert("Compte créé avec succès");


        window.location.href="login.html";



    }catch(error){


        console.log("Erreur inscription :",error);


    }



});
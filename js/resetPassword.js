const API_URL = "http://localhost:5000/api/users";


async function resetPassword(){


    const code = document.getElementById("code").value;

    const newPassword = document.getElementById("newPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("message");



    if(code === "" || newPassword === "" || confirmPassword === ""){

        message.innerHTML = "Veuillez remplir tous les champs";

        return;

    }



    if(newPassword !== confirmPassword){

        message.innerHTML = "Les mots de passe ne correspondent pas";

        return;

    }



    try{


        const response = await fetch(API_URL + "/reset-password",{


            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },


            body:JSON.stringify({

                code:code,

                password:newPassword

            })


        });



        const data = await response.json();



        if(response.ok){


            alert("Mot de passe modifié avec succès");


            window.location.href="login.html";


        }

        else{


            message.innerHTML = data.message;


        }



    }catch(error){


        console.log(error);

        message.innerHTML="Erreur serveur";


    }



}
const API_URL = "http://localhost:5000/api/users";
window.onload = function () {

    const emails = JSON.parse(localStorage.getItem("emails")) || [];

    const history = document.getElementById("emailHistory");

    history.innerHTML = "";

    emails.forEach(email => {

        const option = document.createElement("option");
        option.value = email;

        history.appendChild(option);

    });

};


async function login(){


    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    const error = document.getElementById("error");



    if(email === "" || password === ""){

        error.innerHTML = "Veuillez remplir tous les champs";

        return;

    }



    try{


        const response = await fetch(API_URL + "/login",{


            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },


            body:JSON.stringify({

                email:email,

                password:password

            })


        });



        const data = await response.json();

        if(!response.ok){

           error.innerHTML = data.message;
           return;

        }

        localStorage.setItem("user", JSON.stringify(data.user));
        let emails = JSON.parse(localStorage.getItem("emails")) || [];


if(!emails.includes(email)){

    emails.push(email);

}


localStorage.setItem("emails", JSON.stringify(emails));
        if(!response.ok){

            error.innerHTML = data.message;

            return;

        }



        // garder l'email dans l'historique du navigateur

        localStorage.setItem("lastEmail", email);



        if(data.user.role === "Admin"){

          window.location.href="admin.html";

        }else{ 

          window.location.href="user.html";

        }



    }catch(error){


        console.log(error);

    }


}
async function forgotPassword(){

    let choix = prompt(
        "Choisissez une méthode :\n\n" +
        "1 - Par téléphone\n" +
        "2 - Par Gmail"
    );


    let email = "";
    let telephone = "";


    if(choix === "1"){

        telephone = prompt("Entrez votre numéro de téléphone");


        if(telephone === ""){
            alert("Veuillez entrer un numéro");
            return;
        }

    }


    else if(choix === "2"){


        email = prompt("Entrez votre adresse Gmail");


        if(email === ""){
            alert("Veuillez entrer un email");
            return;
        }

    }


    else{

        alert("Choix incorrect");
        return;

    }



    try{


        const response = await fetch(
            "http://localhost:5000/api/users/forgot-password",
            {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                email:email,

                telephone:telephone

            })

        });



        const data = await response.json();



        if(response.ok){

           alert(
              "Code de récupération : " + data.code
           );


            localStorage.setItem("resetCode", data.code);


            window.location.href = "resetPassword.html";

        }

        else{

            alert(data.message);

        }



    }catch(error){

        console.log(error);

        alert("Erreur serveur");

    }

}
function goRegister(){

    window.location.href="register.html";

}
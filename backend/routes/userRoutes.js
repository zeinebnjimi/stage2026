const express = require("express");
const router = express.Router();

const User = require("../models/User");
console.log("USER ROUTES CHARGED");
router.get("/", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.put("/:id", async(req,res)=>{


    try{


        const user = await User.findByIdAndUpdate(

            req.params.id,

            req.body,

            {new:true}

        );


        res.json(user);


    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});
// Inscription utilisateur

router.post("/register", async (req, res) => {

    try {

        const {
            nom,
            prenom,
            email,
            telephone,
            password,
            dateNaissance,
            sexe,
            etablissement,
            specialite
        } = req.body;



        // Vérifier si l'email existe déjà

        const existingUser = await User.findOne({email});


        if(existingUser){

            return res.status(400).json({

                message:"Cet email existe déjà"

            });

        }



        // Créer un nouvel utilisateur

        const newUser = new User({

            nom,
            prenom,
            email,
            telephone,
            password,
            dateNaissance,
            sexe,
            etablissement,
            specialite

        });



        await newUser.save();



        res.json({

            message:"Inscription réussie"

        });



    } catch(error){


        res.status(500).json({

            message:error.message

        });


    }

});
// Connexion utilisateur

router.post("/login", async(req,res)=>{

    try{

        const {email,password}=req.body;


        const user = await User.findOne({email});


        if(!user){

            return res.status(400).json({
                message:"Email incorrect"
            });

        }


        if(user.password !== password){

            return res.status(400).json({
                message:"Mot de passe incorrect"
            });

        }


        res.json({

           message:"Connexion réussie",

           user:user

        });

    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});
module.exports = router;
router.post("/", async(req,res)=>{

const user = new User(req.body);

await user.save();

res.json(user);

});


router.delete("/:id", async(req,res)=>{

await User.findByIdAndDelete(req.params.id);

res.json({
message:"Utilisateur supprimé"
});

});
// Connexion utilisateur

router.post("/login", async (req,res)=>{

    try{

        const {email,password} = req.body;


        // chercher l'utilisateur par email

        const user = await User.findOne({email});


        if(!user){

            return res.status(400).json({
                message:"Email incorrect"
            });

        }


        // vérifier le mot de passe

        if(user.password !== password){

            return res.status(400).json({
                message:"Mot de passe incorrect"
            });

        }


        res.json({

            message:"Connexion réussie",

            role:user.role,

            email:user.email

        });



    }catch(error){

        res.status(500).json({

            message:error.message

        });

    }

});
// Recherche utilisateur pour mot de passe oublié

router.post("/forgot-password", async(req,res)=>{


    try{


        const {email, telephone} = req.body;


        let user;


        if(email){

            user = await User.findOne({email});

        }


        if(telephone){

            user = await User.findOne({telephone});

        }


        if(!user){

            return res.status(404).json({

                message:"Utilisateur introuvable"

            });

        }


        const code = Math.floor(100000 + Math.random() * 900000);


user.resetCode = code;

user.resetCodeExpire = Date.now() + 10 * 60 * 1000;


await user.save();



res.json({

    message:"Code envoyé",

    code:code

});



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});
// Réinitialisation du mot de passe

router.post("/reset-password", async(req,res)=>{

    try{


        const {code,password} = req.body;



        // Chercher l'utilisateur avec le code

        const user = await User.findOne({

            resetCode: code

        });



        if(!user){

            return res.status(400).json({

                message:"Code incorrect"

            });

        }



        // Vérifier si le code est expiré

        if(user.resetCodeExpire < Date.now()){


            return res.status(400).json({

                message:"Code expiré"

            });

        }



        // Modifier le mot de passe

        user.password = password;


        // Supprimer le code après utilisation

        user.resetCode = undefined;

        user.resetCodeExpire = undefined;



        await user.save();



        res.json({

            message:"Mot de passe modifié"

        });



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});
module.exports = router;
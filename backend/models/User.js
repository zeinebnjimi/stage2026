const mongoose = require("mongoose");


const UserSchema = new mongoose.Schema({

    nom: {
        type: String,
        required: true
    },


    prenom: {
        type: String,
        required: true
    },


    email: {
        type: String,
        required: true,
        unique: true
    },
    telephone:{
    type:String,
    required:true
    },
    password:{
    type:String,
    required:true
    },

    dateNaissance:{
        type:Date,
        required:true
    },
    
    sexe:{
    type:String,
    enum:["Homme","Femme","Autre"],
    required:true
    },

    etablissement:{
        type:String,
        required:true
    },

    specialite:{
        type:String,
        required:true
    },

    role:{
    type:String,
    enum:["Utilisateur","Admin"],
    default:"Utilisateur"
},
    resetCode:{
    type:String
},

    resetCodeExpire:{
    type:Date
}
});



module.exports = mongoose.model("User", UserSchema);
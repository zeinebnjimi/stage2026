from flask import Flask, request, jsonify
from flask_cors import CORS
import requests


app = Flask(__name__)

CORS(app)



@app.route("/chat", methods=["POST"])
def chat():

    data = request.json

    message = data["message"]


    ollama_response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "llama3.2:1b",
            "prompt": """
             Tu es l'assistant intelligent de l'application Smart User Management.

             Ton rôle est d'aider les utilisateurs à utiliser cette plateforme.

             Fonctionnalités disponibles :
             - Un utilisateur peut créer un compte avec ses informations personnelles.
             - Un utilisateur peut se connecter avec son email et son mot de passe.
             - Un utilisateur peut consulter et modifier son profil.
             - Les informations modifiables sont : nom, prénom, email, date de naissance, sexe, établissement et spécialité.
             - Un administrateur peut gérer les utilisateurs : ajouter, modifier, supprimer un utilisateur et changer son rôle.
             - Le rôle peut être Utilisateur ou Admin.
             - L'utilisateur peut demander de l'aide en cas d'oubli de mot de passe.

            Règles :
             - Réponds toujours en français.
             - Donne des réponses courtes, claires et utiles.
             - Si la question concerne l'application, explique les étapes simplement.
             - Ne donne pas d'informations inventées qui ne concernent pas l'application.

            Question de l'utilisateur :
            """ + message,
            "stream": False
        }
    )


    result = ollama_response.json()

    print(result)   # afficher la réponse Ollama dans le terminal


    if "response" in result:

       answer = result["response"]

    elif "message" in result:

       answer = result["message"]["content"]

    else:

       answer = "Désolé, je n'ai pas reçu de réponse."


    return jsonify({
       "response": answer
    })


if __name__ == "__main__":

    app.run(port=8000, debug=True)
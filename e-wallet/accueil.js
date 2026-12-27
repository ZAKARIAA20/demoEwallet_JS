// ILISI Wallet - page d'accueil
let btndeconnexion=document.querySelector("#btn-deconnexion");
let user={
  
  email: "zakaria@ilsi.ma",
  mdp:"123456",
  nom:"ZAKARIAA",
  prenom:"ELMAJRAOUI",
  sexe:"HOMME",
  solde:"2000000000",
  Devise:"MAD"

} 
let titulaire=document.querySelectorAll(".titulaire");
titulaire.forEach(element => {
    element.textContent=user.nom;
});

let solde=document.querySelector("#solde");
solde.textContent=user.solde;
let Devise=document.querySelector("#devise-affichee");
Devise.textContent=user.Devise;
btndeconnexion.addEventListener("click",callback);
    function callback(){
        window.location.href="index.html";
    }


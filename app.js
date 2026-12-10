// quand je clique sur un produit, la carte passe en mode sélectionnée
// et ça ajoute 1 dans l'icône du panier

// je recepure l'element card
let cards = document.querySelectorAll(".card")

// je crée une variable dans lequel, on lui trouve la valeur du panier
let count=0;

// rendre la card sélectionnable
// pour toutes les cartes
cards.forEach(card => {
    // j'écoute le click sur la card
    card.addEventListener("click", () => {
        // on crée une variable qui signale la cart qui contient la classe bgred
        let selection=card.classList.contains("bgred")
        //retirer la sélectio des autres cartes
        // pour toutes les cartes
        cards.forEach(card => {
            //on retire a card la classe bgred
            card.classList.remove("bgred")});
           // si la carte n'es pas sélectionnée, 
        if (!selection){
            // alors on ajoute un bg color 
            card.classList.add("bgred")
            // puis on ajoute +1 à l'affichage du panier  
            count++ 
            // puis on créer le résultat
            //on cherche d'abord l'endroit où le resultat s'affichera
            let ajoutpanier=document.getElementById("panier")
            ajoutpanier.innerHTML=count
        } 
        
    })
})


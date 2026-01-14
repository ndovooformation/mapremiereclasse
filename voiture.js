class Voiture {
    // Les propriétés de la classe Voiture
    // J'utilise un constructor pour définir le spropriétés de la classe
    constructor(nbRoues, typeVolant, nbPedale, typeBoiteVitesse, couleur, nbPorte, nbSiege) {
        this.nombreRoue = nbRoues;
        this.volant = typeVolant;
        this.nombrePedale = nbPedale;
        this.boiteVitesse = typeBoiteVitesse;
        this.couleur = couleur;
        this.nombrePorte = nbPorte;
        this.nombreSiege = nbSiege; 
    }

    // Méthodes de la classe Voiture
     demarrer() {
        console.log("VVVRRRRRUUUUUUUMMMMMMMMM !!!!!");
        console.log("La voiture a démarré");
     }
     arreter() {
        console.log("La voiture s'est arrêtée");
     }

}

let voiture1 = new Voiture(4,"droite", 3, "manuel", "bleue", 5, 5);

voiture1.demarrer();
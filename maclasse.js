/**
 * J'apprends à créer des classes JavaScript
 */

/**
 * Comment déclarer une classe?
 * Pour déclarer, 
 * 1. je commence par le mot-clé class.
 * 2. je donne un nom à la classe. Le nom de la classe doit commencer par une lettre majuscule.
 * 3. je définis les propriétes et les méthodes de la classe.
 */

// Ma classe Personne
class Personne {
    /**
     * Propriétés de la classe Personne
     * Je définis le constructeur de la classe Personne.
     * Le propriété d'une personne sont: 
     * - nom
     * - village
     * - année de naissance
     *  */ 
    constructor(nomPersonne, villagePersonne, anneeNaissance) {
        this.nom = nomPersonne;
        this.village = villagePersonne;
        this.annee = anneeNaissance
    }

    /** */

    // Méthode
    bienvenue(){
        alert("Bienvenue " + this.nom);
    }
    
}

// J'utilise la classe Personne pour créer une instance (exemplaire) de Personne. Notre personne s'appelle ALI. Il habite à Combani. Il est né en 1999.

let personne1 = new Personne("Ali", "Combani", 1999);

// Je fais appel à la méthode bienvenue() présente dans la classe Personne
personne1.bienvenue();
console.log("Personne 1 : ", personne1);

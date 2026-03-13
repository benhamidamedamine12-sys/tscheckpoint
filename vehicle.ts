// Définition de l'interface Véhicule
interface Véhicule {
  make: string;
  model: string;
  year: number;
  start(): void; // méthode qui ne retourne rien et affiche un message
}

// Implémentation de la classe Voiture qui respecte l'interface Véhicule
class Voiture implements Véhicule {
  // Propriétés (peuvent être déclarées implicitement via le constructeur)
  constructor(
    public make: string,
    public model: string,
    public year: number,
  ) {}

  // Implémentation de la méthode start
  start(): void {
    console.log("Car engine started");
  }
}

// Création d'une instance de Voiture avec des valeurs d'exemple
const maVoiture = new Voiture("Toyota", "Corolla", 2020);

// Appel de la méthode start pour vérifier
maVoiture.start();

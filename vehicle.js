// Implémentation de la classe Voiture qui respecte l'interface Véhicule
var Voiture = /** @class */ (function () {
  // Propriétés (peuvent être déclarées implicitement via le constructeur)
  function Voiture(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
  }
  // Implémentation de la méthode start
  Voiture.prototype.start = function () {
    console.log("Car engine started");
  };
  return Voiture;
})();
// Création d'une instance de Voiture avec des valeurs d'exemple
var maVoiture = new Voiture("Toyota", "Corolla", 2020);
// Appel de la méthode start pour vérifier
maVoiture.start();

// ==========================================
// 1. FONCTIONS DE MANIPULATION DE CHAÎNES
// ==========================================

// Inverser une chaîne de caractères
function inverserChaine(str) {
  return str.split("").reverse().join("");
}

// Compter les caractères
function compterCaracteres(str) {
  return str.length;
}

// Mise en majuscules de la première lettre de chaque mot
function mettreMajuscules(phrase) {
  return phrase
    .split(" ")
    .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1).toLowerCase())
    .join(" ");
}


// ==========================================
// 2. FONCTIONS DE TABLEAU
// ==========================================

// Trouver le maximum et le minimum
function trouverMax(tab) {
  return Math.max(...tab);
}

function trouverMin(tab) {
  return Math.min(...tab);
}

// Somme d'un tableau
function sommeTableau(tab) {
  let somme = 0;
  for (let i = 0; i < tab.length; i++) {
    somme += tab[i];
  }
  return somme;
}

// Filtrer un tableau en fonction d'une condition donnée
function filtrerTableau(tab, condition) {
  return tab.filter(condition);
}


// ==========================================
// 3. FONCTIONS MATHÉMATIQUES
// ==========================================

// Factorielle d'un nombre donné
function factorielle(n) {
  if (n < 0) return undefined;
  if (n === 0 || n === 1) return 1;
  let resultat = 1;
  for (let i = 2; i <= n; i++) {
    resultat *= i;
  }
  return resultat;
}

// Vérification de nombre premier
function estPremier(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

// Suite de Fibonacci jusqu'à un nombre donné de termes
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [ 0 ];
  let suite = [ 0, 1 ];
  for (let i = 2; i < n; i++) {
    suite.push(suite[i - 1] + suite[i - 2]);
  }
  return suite;
}


// ==========================================
// EXEMPLES DE TESTS (console.log)
// ==========================================
console.log("1. Inverser :", inverserChaine("bonjour")); // "ruojnob"
console.log("2. Compter :", compterCaracteres("JavaScript")); // 10
console.log("3. Majuscules :", mettreMajuscules("bonjour tout le monde")); // "Bonjour Tout Le Monde"
console.log("4. Max :", trouverMax([10, 5, 28, 3])); // 28
console.log("   Min :", trouverMin([10, 5, 28, 3])); // 3
console.log("5. Somme :", sommeTableau([1, 2, 3, 4])); // 10
console.log("6. Filtrer (> 10) :", filtrerTableau([4, 15, 8, 23], num => num > 10)); // [15, 23]
console.log("7. Factorielle (5) :", factorielle(5)); // 120
console.log("8. Premier (7) :", estPremier(7)); // true
console.log("9. Fibonacci (6) :", fibonacci(6)); // [0, 1, 1, 2, 3, 5]
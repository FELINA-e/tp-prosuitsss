import { PRODUCTS } from "./data/products.js";
import { isExpired } from "./utils/date.js";

// Filtrer 
const expired = PRODUCTS.filter((p) => isExpired(p.expiryDate));
console.log("Produits expirés :", expired);

// Calcul de totale du stock
const total = PRODUCTS.reduce((sum, p) => sum + p.price * p.quantity, 0);
console.log("Valeur totale du stock :", total, "MAD");

// Produits en promo
const promo = PRODUCTS.filter((p) => p.tags.includes("promo"));
console.log("Produits en promo :", promo.map((p) => p.name));

// Tri par prix croissant
const sorted = [...PRODUCTS].sort((a, b) => a.price - b.price);
console.log("Tri par prix croissant :", sorted.map((p) => p.name));

// Fonction delay pour simuler une opération asynchrone
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// Fonction pour ajouter un produit
const addProduct = async (list, newP) => {
  await delay(300); // simule un temps d'attente
  const id = Math.max(...list.map((p) => p.id)) + 1;
  return [...list, { id, ...newP }];
};

// Ajouter un nouveau produit
const newList = await addProduct(PRODUCTS, {
  name: "Savon",
  category: "Hygiène",
  price: 5,
  quantity: 10,
  expiryDate: "2026-01-01",
  tags: ["hygiene"]
});

console.log("Après ajout :", newList.length, "produits");

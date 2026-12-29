# ProgWeb_TP_Exam
Tous les TP réunis dans un seul Repo qui va être celui montrr lors de l'orale fin Janvier.

# Méthode : comment attaquer un TP / un projet JS

## 1. Avant d'écrire une ligne : comprendre
1. **Lire la consigne** et regarder le résultat attendu (maquette, site du prof).
   → Faire la liste de ce qui doit *se passer* (« au clic sur… », « au chargement… »).
2. **Lire le HTML** (`index.html`) : quels `id`, quelles classes, quels `<template>`,
   quels `data-*` ? C'est avec eux que le JS va travailler.
3. **Lire le CSS** : chercher les classes d'état (`.selected`, `.voted`, `[hidden]`,
   `[data-theme]`). Souvent, le JS ne fait que **changer une classe ou un attribut**,
   et c'est le CSS qui change l'affichage.
4. **Lire les fichiers JS fournis** (utils, `getNode`, `delegateOn`, helpers fetch…) :
   ne pas réécrire ce qui existe déjà.
5. **Regarder les données** (XML, JSON, réponse de l'API dans l'onglet Network) :
   quelle forme ? un objet, un tableau, quels noms de champs ?

## 2. Dans quel ordre écrire le projet
1. **Récupérer les éléments du DOM** dont on a besoin (en haut du fichier).
2. **Charger les données** (lire le fichier, `fetch`, `localStorage`…) et les afficher
   avec `console.log` pour vérifier leur forme.
3. **Une fonction d'affichage** : données → DOM (cloner le template, remplir, insérer).
4. **Brancher les événements** (`addEventListener` / délégation sur le parent).
5. **Mettre à jour** : l'événement change les données, puis on réaffiche.
6. **Sauvegarder / envoyer** (`localStorage`, `POST` au serveur).
7. **Finitions** : loader, messages d'erreur, cas limites (liste vide, double clic…).

→ Tester **après chaque étape**, pas tout à la fin.

## 3. Dans quel ordre écrire les lignes d'une fonction
Règle d'or : **une ligne ne peut utiliser que ce qui a été créé au-dessus d'elle.**
Si tu bloques, pars de la fin : « de quoi ma dernière ligne a besoin ? »
et remonte.

L'ordre presque toujours valable :
1. **Récupérer** ce dont on a besoin : paramètres, `evt.target`, `closest()`,
   `dataset`, `FormData`…
2. **Vérifier** et sortir tôt si ça ne va pas (`if (!x) return;`).
3. **Préparer les données** : convertir (`Number`), filtrer, trier.
4. **Agir** : appeler le serveur (`await`) ou modifier le DOM.
5. **Mettre à jour l'état** : sauvegarder, changer une classe.
6. **Donner un retour** : message, réaffichage, `return`.

Cas classiques à retenir :
- **Template** : cloner → remplir → insérer (on remplit *avant* d'insérer).
- **Délégation** : écouter le parent → `closest()` pour trouver l'élément → lire
  son `dataset` → agir.
- **Async** : on ne peut utiliser un résultat qu'*après* son `await`.
- **Loader** : on l'affiche *avant* l'`await`, on le cache dans `finally`
  (comme ça il disparaît aussi en cas d'erreur).
- **Réafficher une liste** : vider / `replaceChildren()` *avant* d'ajouter,
  sinon les anciens éléments restent.

## 4. Tips
- Nommer les fonctions par ce qu'elles font : `loadPolls`, `renderMovies`,
  `toggleTheme`.
- Une fonction = une tâche. Si on peut la décrire avec « et », on la coupe en deux.
- `console.log` à chaque étape, et l'onglet **Network** pour tout ce qui est `fetch`.
- **À l'oral**, suivre le même ordre à voix haute : « D'abord je récupère…,
  ensuite je vérifie…, puis j'affiche…, et enfin je sauvegarde. »
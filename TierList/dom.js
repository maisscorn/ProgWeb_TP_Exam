
/*html
 └── body
      ├── h1
      │    └── "Bonjour" (texte)
      └── ul
           ├── li
           │    └── "Pomme"
           └── li
                └── "Poire"

Le vocabulaire de l’arbre :

Racine : l’élément du haut (html, ou document pour le DOM complet).
Nœud : chaque élément de l’arbre (une balise, un texte, un attribut…).
Parent / enfant : ul est le parent des li; les li sont ses enfants.
Frères (siblings) : les deux li sont frères, car ils ont le même parent.
Feuille : un nœud sans enfant, comme le texte « Pomme ».*/
export function getNode(selector, dom = document) {
    return dom.querySelector(selector);
}

export function getNodes(selector, dom = document) {
    return dom.querySelectorAll(selector);
}

export function forEach(selector, callback, dom = document) {
    for (const node of getNodes(selector, dom)) callback(node);
}

export function on(selector, event, callback, options, dom = document) {
    forEach(selector, node => node.addEventListener(event, evt => callback(node, evt), options), dom);
}

export function delegateOn(selector, childSelector, event, callback, options, dom = document) {
    forEach(selector, node => node.addEventListener(event, evt => {
        const closest = evt.target.closest(childSelector);
        if (!closest || !node.contains(closest)) return;
        callback(closest, evt.currentTarget, evt);
    }, options), dom);
}

export function swapNodes(el1, el2) {
    const placeholder = document.createComment('swap');

    el1.replaceWith(placeholder);
    el2.replaceWith(el1);
    placeholder.replaceWith(el2);
}
const badWords = ["faggot","fuck","nigga","nigger","pussy","dick","ass","bastard","fucker","fucked","fucking","whore","cunt","cocksucker"];

function censorText(node) {
  if (node.nodeType === 3) { // text node
    let text = node.nodeValue;
    badWords.forEach(word => {
      let regex = new RegExp(word, "gi"); // match anywhere, ignore case
      text = text.replace(regex, match => "*".repeat(match.length));
    });
    if (text !== node.nodeValue) node.nodeValue = text;
  } else {
    node.childNodes.forEach(censorText);
  }
}

// initial run
censorText(document.body);

// observe dynamic content
const observer = new MutationObserver(mutations => {
  mutations.forEach(mutation => {
    mutation.addedNodes.forEach(censorText);
  });
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
  characterData: true
});

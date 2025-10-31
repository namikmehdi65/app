// Mock-Daten für MEHDI' DELUXE Juwelier Portfolio

export const jewelryCollection = [
  {
    id: 1,
    name: "Diamant Solitär Ring",
    category: "Ringe",
    image: "https://images.unsplash.com/photo-1589674668791-4889d2bba4c6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwcmluZ3xlbnwwfHx8fDE3NjE5MTUwMjN8MA&ixlib=rb-4.1.0&q=85",
    description: "18K Gold Solitär mit brilliant geschliffenem Diamant",
    price: "8.500 €"
  },
  {
    id: 2,
    name: "Elegante Goldkette",
    category: "Halsketten",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxnb2xkJTIwbmVja2xhY2V8ZW58MHx8fHwxNzYxOTE1MDI4fDA&ixlib=rb-4.1.0&q=85",
    description: "Traditionelle 22K Goldkette mit aufwendigen Details",
    price: "12.000 €"
  },
  {
    id: 3,
    name: "Klassisches Goldarmband",
    category: "Armbänder",
    image: "https://images.unsplash.com/photo-1611107683227-e9060eccd846?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXR8ZW58MHx8fHwxNzYxOTE1MDMyfDA&ixlib=rb-4.1.0&q=85",
    description: "Handgefertigte 18K Goldarmband Kollektion",
    price: "6.200 €"
  },
  {
    id: 4,
    name: "Diamant Ohrstecker",
    category: "Ohrringe",
    image: "https://images.unsplash.com/photo-1588444650733-d0767b753fc8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwZWFycmluZ3N8ZW58MHx8fHwxNzYxODY5MjA2fDA&ixlib=rb-4.1.0&q=85",
    description: "Brillante Diamant-Ohrstecker in Platin-Fassung",
    price: "4.800 €"
  },
  {
    id: 5,
    name: "Halo Diamantring",
    category: "Ringe",
    image: "placeholder",
    description: "Exquisites Halo-Design mit Mittelstein",
    price: "10.500 €"
  },
  {
    id: 6,
    name: "Herz-Anhänger Halskette",
    category: "Halsketten",
    image: "placeholder",
    description: "Zarter Herz-Anhänger aus 18K Roségold",
    price: "3.200 €"
  },
  {
    id: 7,
    name: "Roségold Armband",
    category: "Armbänder",
    image: "placeholder",
    description: "Roségold Tennis-Armband mit Diamanten",
    price: "7.500 €"
  },
  {
    id: 8,
    name: "Blattform Ohrringe",
    category: "Ohrringe",
    image: "placeholder",
    description: "Naturinspirierte Diamant-Ohrringe",
    price: "5.400 €"
  }
];

export const categories = ["Alle", "Ringe", "Halsketten", "Armbänder", "Ohrringe"];

export const aboutContent = {
  title: "Die Kunst zeitloser Eleganz",
  description: "Bei MEHDI' DELUXE glauben wir, dass jedes Schmuckstück eine Geschichte erzählt. Mit über drei Jahrzehnten meisterhafter Handwerkskunst kreieren wir maßgeschneiderten Schmuck, der die Zeit überdauert. Jede Kreation wird sorgfältig von Hand gefertigt unter Verwendung der feinsten Materialien, wobei traditionelle Techniken mit zeitgenössischem Design kombiniert werden. Unser Engagement für Exzellenz stellt sicher, dass jeder Diamant ethisch bezogen und jede Fassung perfektioniert wird, um seine natürliche Brillanz zu präsentieren.",
  experience: "30+ Jahre Exzellenz",
  pieces: "500+ einzigartige Kreationen"
};

export const craftsmanshipContent = {
  title: "Handgefertigte Perfektion",
  subtitle: "Jedes Detail zählt",
  description: "Unsere Meisterjuweliere verbringen unzählige Stunden damit, jedes Stück zu perfektionieren und sicherzustellen, dass jede Facette das Licht mit unvergleichlicher Brillanz reflektiert. Von den ersten Designskizzen bis zur finalen Politur halten wir die höchsten Standards in Qualität und Kunstfertigkeit aufrecht."
};

export const contactSubmissions = [];

export const submitContactForm = (formData) => {
  const submission = {
    id: Date.now(),
    ...formData,
    submittedAt: new Date().toISOString()
  };
  contactSubmissions.push(submission);
  return submission;
};
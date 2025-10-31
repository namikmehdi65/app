// Mock data for MEHDI' DELUXE Jeweler Portfolio

export const jewelryCollection = [
  {
    id: 1,
    name: "Diamond Solitaire Ring",
    category: "Rings",
    image: "https://images.unsplash.com/photo-1589674668791-4889d2bba4c6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwcmluZ3xlbnwwfHx8fDE3NjE5MTUwMjN8MA&ixlib=rb-4.1.0&q=85",
    description: "18K gold solitaire with brilliant-cut diamond",
    price: "$8,500"
  },
  {
    id: 2,
    name: "Elegant Gold Necklace",
    category: "Necklaces",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxnb2xkJTIwbmVja2xhY2V8ZW58MHx8fHwxNzYxOTE1MDI4fDA&ixlib=rb-4.1.0&q=85",
    description: "Traditional 22K gold necklace with intricate detailing",
    price: "$12,000"
  },
  {
    id: 3,
    name: "Classic Gold Bracelet",
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1611107683227-e9060eccd846?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXR8ZW58MHx8fHwxNzYxOTE1MDMyfDA&ixlib=rb-4.1.0&q=85",
    description: "Handcrafted 18K gold bracelet collection",
    price: "$6,200"
  },
  {
    id: 4,
    name: "Diamond Stud Earrings",
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1588444650733-d0767b753fc8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwZWFycmluZ3N8ZW58MHx8fHwxNzYxODY5MjA2fDA&ixlib=rb-4.1.0&q=85",
    description: "Brilliant diamond studs in platinum setting",
    price: "$4,800"
  },
  {
    id: 5,
    name: "Halo Diamond Ring",
    category: "Rings",
    image: "placeholder",
    description: "Exquisite halo design with center stone",
    price: "$10,500"
  },
  {
    id: 6,
    name: "Heart Pendant Necklace",
    category: "Necklaces",
    image: "placeholder",
    description: "Delicate heart pendant in 18K rose gold",
    price: "$3,200"
  },
  {
    id: 7,
    name: "Rose Gold Bracelet",
    category: "Bracelets",
    image: "placeholder",
    description: "Rose gold tennis bracelet with diamonds",
    price: "$7,500"
  },
  {
    id: 8,
    name: "Leaf Design Earrings",
    category: "Earrings",
    image: "placeholder",
    description: "Nature-inspired diamond earrings",
    price: "$5,400"
  }
];

export const categories = ["All", "Rings", "Necklaces", "Bracelets", "Earrings"];

export const aboutContent = {
  title: "The Art of Timeless Elegance",
  description: "At MEHDI' DELUXE, we believe that every piece of jewelry tells a story. With over three decades of master craftsmanship, we create bespoke jewelry that transcends time. Each creation is meticulously handcrafted using the finest materials, combining traditional techniques with contemporary design. Our commitment to excellence ensures that every diamond is ethically sourced and every setting is perfected to showcase its natural brilliance.",
  experience: "30+ Years of Excellence",
  pieces: "500+ Unique Creations"
};

export const craftsmanshipContent = {
  title: "Handcrafted Perfection",
  subtitle: "Every Detail Matters",
  description: "Our master jewelers spend countless hours perfecting each piece, ensuring that every facet reflects light with unparalleled brilliance. From initial design sketches to the final polish, we maintain the highest standards of quality and artistry."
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
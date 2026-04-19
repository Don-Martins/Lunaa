export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  images: string[];
  sizes: string[];
  colors: string[];
  isFeatured?: boolean;
  isNew?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Classic Silk Shirt",
    price: 180,
    category: "Tops",
    description: "A timeless classic crafted from the finest organic silk. Designed with a relaxed fit and mother-of-pearl buttons.",
    images: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c33c3e2?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594932224491-9944ef0c9b2e?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Midnight Black"],
    isFeatured: true,
    isNew: true
  },
  {
    id: "2",
    name: "Minimalist Wool Trousers",
    price: 240,
    category: "Bottoms",
    description: "Expertly tailored trousers in premium wool blend. Clean lines and a subtle taper for a modern silhouette.",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["28", "30", "32", "34"],
    colors: ["Charcoal", "Beige"],
    isFeatured: true
  },
  {
    id: "3",
    name: "Structured Merino Blazer",
    price: 450,
    category: "Outerwear",
    description: "A double-breasted blazer with a sharp, structured shoulder. Made from high-quality Merino wool for a luxurious feel.",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["36", "38", "40", "42"],
    colors: ["Navy", "Camel"],
    isNew: true
  },
  {
    id: "4",
    name: "Cashmere Turtleneck",
    price: 290,
    category: "Knitwear",
    description: "Ultrapure 100% cashmere sweater. Soft, warm, and elegantly minimalist.",
    images: [
      "https://images.unsplash.com/photo-1574167132757-140742116244?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1610660246444-375107d18e44?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Cream", "Slate"],
    isFeatured: true
  },
  {
    id: "5",
    name: "Leather Chelsea Boots",
    price: 380,
    category: "Footwear",
    description: "Full-grain leather boots with an elastic side panel. Durable welt construction and a clean profile.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Black", "Brown"]
  },
  {
    id: "6",
    name: "Linen Summer Dress",
    price: 320,
    category: "Dresses",
    description: "Flowing midi dress in lightweight European linen. Perfect for summer evenings.",
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["White", "Sage"]
  },
  {
    id: "7",
    name: "Oversized Denim Jacket",
    price: 260,
    category: "Outerwear",
    description: "Heavyweight denim with a vintage wash. Designed for an effortless oversized look.",
    images: [
      "https://images.unsplash.com/photo-1576905304000-8809989ba656?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d50d?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Light Blue", "Deep Indigo"]
  },
  {
    id: "8",
    name: "Silk Slip Dress",
    price: 210,
    category: "Dresses",
    description: "Elegant bias-cut silk dress that drapes beautifully. Features delicate adjustable straps.",
    images: [
      "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Champagne", "Noir"],
    isNew: true
  },
  {
    id: "9",
    name: "Cotton Poplin Shorts",
    price: 95,
    category: "Bottoms",
    description: "Crisp cotton poplin shorts with an elasticated waist. Perfect for elevated leisurewear.",
    images: [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1538330623232-a6f958a032f3?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Optical White", "Sand"]
  },
  {
    id: "10",
    name: "Fine Knit Cardigan",
    price: 175,
    category: "Knitwear",
    description: "A lightweight layer for transitional weather. Knitted from a soft pima cotton blend.",
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Heather Gray", "Oatmeal"]
  },
  {
    id: "11",
    name: "Technical Trench Coat",
    price: 520,
    category: "Outerwear",
    description: "A modern interpretation of the classic trench. Features water-repellent fabric and hidden fastenings.",
    images: [
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["38", "40", "42", "44"],
    colors: ["Stone", "Navy Blue"],
    isFeatured: true
  },
  {
    id: "12",
    name: "Minimalist Leather Sandals",
    price: 160,
    category: "Footwear",
    description: "Simple, flat leather sandals. Handcrafted with vegetable-tanned leather straps.",
    images: [
      "https://images.unsplash.com/photo-1562273103-9120675bf227?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["36", "37", "38", "39", "40", "41"],
    colors: ["Tan", "Black"]
  },
  {
    id: "13",
    name: "Structured Crop Top",
    price: 110,
    category: "Tops",
    description: "A sculptural piece that pairs perfectly with high-waisted trousers. Made from a heavy-weight cotton twill.",
    images: [
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Ivory", "Terracotta"]
  },
  {
    id: "14",
    name: "Wrap Wool Skirt",
    price: 190,
    category: "Bottoms",
    description: "An elegant wrap skirt with a subtle asymmetrical hem. Crafted from sustainably sourced wool.",
    images: [
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1577900232427-18219b9166a0?q=80&w=1000&auto=format&fit=crop"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Cream"]
  }
];


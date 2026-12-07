// Official Mobile and Laptop Repairs in-store product catalogue
// Source: shop-provided Product Catalogue (2)
const productsData = [
    {
        "name": "iPhone 16 Pro (512GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£835",
        "image": "catalogue-images/Apple iPhone 16 Pro black titanium back transparent png.jpg",
        "variants": [
            "512GB",
            "Unlocked",
            "Battery Health 88%",
            "Titanium",
            "£835"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone 16 Pro — 512GB, Unlocked, Battery Health 88%",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone 14 Pro (128GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£390",
        "image": "catalogue-images/Iphone 14 pro.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "Battery Health 85%",
            "Purple",
            "£390"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone 14 Pro — 128GB, Unlocked, Battery Health 85%",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone 14 (128GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£450",
        "image": "catalogue-images/iPhone 14 box transparent png.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "Battery Health 90%",
            "Red",
            "£450"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone 14 — 128GB, Unlocked, Battery Health 90%",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone 13 Pro Max (128GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "From £320",
        "image": "catalogue-images/iPhone 13 Pro Max.jpg",
        "variants": [
            "2 Units in Stock",
            "128GB",
            "Unlocked",
            "Blue",
            "£410",
            "Gold",
            "£320"
        ],
        "models": [
            "Blue • 128GB, Unlocked • £410",
            "Gold • 128GB, Unlocked • £320"
        ],
        "flavors": [],
        "description": "Apple iPhone 13 Pro Max. 2 units available in stock with Available colour options: Blue • 128GB, Unlocked • £410; Gold • 128GB, Unlocked • £320.",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone 13 (128GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "From £280",
        "image": "catalogue-images/iPhone 13 128GB.jpg",
        "variants": [
            "2 Units in Stock",
            "128GB",
            "Unlocked",
            "Battery Health 89%",
            "Green",
            "£295",
            "Battery Health 90%",
            "White",
            "£280"
        ],
        "models": [
            "Green • 128GB, Unlocked, Battery Health 89% • £295",
            "White • 128GB, Unlocked, Battery Health 90% • £280"
        ],
        "flavors": [],
        "description": "Apple iPhone 13. 2 units available in stock with Available colour options: Green • 128GB, Unlocked, Battery Health 89% • £295; White • 128GB, Unlocked, Battery Health 90% • £280.",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone 13 Mini (128GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£290",
        "image": "catalogue-images/Apple iPhone 13 mini blue back transparent png.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "White",
            "£290"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone 13 Mini — 128GB, Unlocked",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone 12 Pro (64GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£250",
        "image": "catalogue-images/iPhone 12 Pro.jpg",
        "variants": [
            "64GB",
            "Unlocked",
            "Blue",
            "£250"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone 12 Pro — 64GB, Unlocked",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone 12 (64GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£260",
        "image": "catalogue-images/Apple iPhone 12 green back transparent png.jpg",
        "variants": [
            "64GB",
            "Unlocked",
            "Blue",
            "£260"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone 12 — 64GB, Unlocked",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone 12 Mini (128GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£250",
        "image": "catalogue-images/Apple iPhone 12 mini blue back transparent png.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "Black",
            "£250"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone 12 Mini — 128GB, Unlocked",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone 11 (128GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£220",
        "image": "catalogue-images/Apple iPhone 11 black back transparent png.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "Black",
            "£220"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone 11 — 128GB, Unlocked",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone SE 3 (64GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£195",
        "image": "catalogue-images/iPhone SE 3rd generation black.webp",
        "variants": [
            "64GB",
            "Unlocked",
            "Black",
            "£195"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone SE 3 — 64GB, Unlocked",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone SE 2 (64GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£145",
        "image": "catalogue-images/Apple iPhone SE 2020 black back transparent png.jpg",
        "variants": [
            "64GB",
            "Unlocked",
            "Black",
            "£145"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone SE 2 — 64GB, Unlocked",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone XS Max (256GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£220",
        "image": "catalogue-images/Apple iPhone XS Max gold back transparent png.jpg",
        "variants": [
            "256GB",
            "Unlocked",
            "White",
            "£220"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone XS Max — 256GB, Unlocked",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone 8 Plus (64GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£150",
        "image": "catalogue-images/Apple iPhone 8 Plus space grey back transparent png.jpg",
        "variants": [
            "64GB",
            "Unlocked",
            "Black",
            "£150"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone 8 Plus — 64GB, Unlocked",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone 8 (64GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£130",
        "image": "catalogue-images/Apple iPhone 8 product red back transparent png.jpg",
        "variants": [
            "64GB",
            "Unlocked",
            "Silver",
            "£130"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone 8 — 64GB, Unlocked",
        "phoneBrand": "iPhone"
    },
    {
        "name": "iPhone 7 Plus (128GB)",
        "category": "Smartphones",
        "brand": "Apple",
        "price": "£130",
        "image": "catalogue-images/iPhone 7 Plus black.png",
        "variants": [
            "128GB",
            "Unlocked",
            "Black",
            "£130"
        ],
        "models": [],
        "flavors": [],
        "description": "Apple iPhone 7 Plus — 128GB, Unlocked",
        "phoneBrand": "iPhone"
    },
    {
        "name": "Galaxy A56 5G (128GB)",
        "category": "Smartphones",
        "brand": "Samsung",
        "price": "£379",
        "image": "catalogue-images/Samsung Galaxy A56 5G retail box transparent png.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "White",
            "£379"
        ],
        "models": [],
        "flavors": [],
        "description": "Samsung Galaxy A56 5G — 128GB, Unlocked",
        "phoneBrand": "Samsung"
    },
    {
        "name": "Galaxy A36 5G (128GB)",
        "category": "Smartphones",
        "brand": "Samsung",
        "price": "£299",
        "image": "catalogue-images/Samsung Galaxy A36 5G retail box transparent png.jpg",
        "variants": [
            "2 Units in Stock",
            "128GB",
            "Unlocked",
            "Black",
            "£299"
        ],
        "models": [
            "Black • 128GB, Unlocked • £299",
            "Black • 128GB, Unlocked • £299"
        ],
        "flavors": [],
        "description": "Samsung Galaxy A36 5G. 2 units available in stock with Available colour options: Black • 128GB, Unlocked • £299; Black • 128GB, Unlocked • £299.",
        "phoneBrand": "Samsung"
    },
    {
        "name": "Galaxy A17 5G (128GB)",
        "category": "Smartphones",
        "brand": "Samsung",
        "price": "£189",
        "image": "catalogue-images/Samsung Galaxy A17 5G retail box transparent png.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "Black",
            "£189"
        ],
        "models": [],
        "flavors": [],
        "description": "Samsung Galaxy A17 5G — 128GB, Unlocked",
        "phoneBrand": "Samsung"
    },
    {
        "name": "Galaxy A07 (64GB)",
        "category": "Smartphones",
        "brand": "Samsung",
        "price": "£129",
        "image": "catalogue-images/Samsung Galaxy A07 retail box transparent png.jpg",
        "variants": [
            "64GB",
            "Unlocked",
            "Green",
            "£129"
        ],
        "models": [],
        "flavors": [],
        "description": "Samsung Galaxy A07 — 64GB, Unlocked",
        "phoneBrand": "Samsung"
    },
    {
        "name": "Galaxy S24 (128GB)",
        "category": "Smartphones",
        "brand": "Samsung",
        "price": "£370",
        "image": "catalogue-images/Samsung Galaxy S24 black.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "Battery Health 100%",
            "Black",
            "£370"
        ],
        "models": [],
        "flavors": [],
        "description": "Samsung Galaxy S24 — 128GB, Unlocked, Battery Health 100%",
        "phoneBrand": "Samsung"
    },
    {
        "name": "Galaxy A14 5G (128GB)",
        "category": "Smartphones",
        "brand": "Samsung",
        "price": "£120",
        "image": "catalogue-images/Samsung Galaxy A14 retail box transparent png.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "Battery Health 100%",
            "Black",
            "£120"
        ],
        "models": [],
        "flavors": [],
        "description": "Samsung Galaxy A14 5G — 128GB, Unlocked, Battery Health 100%",
        "phoneBrand": "Samsung"
    },
    {
        "name": "Galaxy S23 Ultra",
        "category": "Smartphones",
        "brand": "Samsung",
        "price": "Enquire for price",
        "image": "catalogue-images/Samsung Galaxy S23 Ultra transparent png.jpg",
        "variants": [],
        "models": [],
        "flavors": [],
        "description": "Samsung Galaxy S23 Ultra. Call to check current price and availability.",
        "availability": "Display model; ask about availability",
        "phoneBrand": "Samsung"
    },
    {
        "name": "Galaxy Z Flip 4 (128GB)",
        "category": "Smartphones",
        "brand": "Samsung",
        "price": "£290",
        "image": "catalogue-images/Samsung Galaxy Z Flip 4 gold.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "Battery Health 100%",
            "Gold",
            "£290"
        ],
        "models": [],
        "flavors": [],
        "description": "Samsung Galaxy Z Flip 4 — 128GB, Unlocked, Battery Health 100%",
        "phoneBrand": "Samsung"
    },
    {
        "name": "Galaxy A32 (128GB)",
        "category": "Smartphones",
        "brand": "Samsung",
        "price": "£125",
        "image": "catalogue-images/Samsung Galaxy A32 black.webp",
        "variants": [
            "128GB",
            "Unlocked",
            "Battery Health 100%",
            "Black",
            "£125"
        ],
        "models": [],
        "flavors": [],
        "description": "Samsung Galaxy A32 — 128GB, Unlocked, Battery Health 100%",
        "phoneBrand": "Samsung"
    },
    {
        "name": "Galaxy S21",
        "category": "Smartphones",
        "brand": "Samsung",
        "price": "£260",
        "image": "catalogue-images/Samsung Galaxy S21 black.jpg",
        "variants": [
            "Unlocked",
            "Battery Health 100%",
            "Black",
            "£260"
        ],
        "models": [],
        "flavors": [],
        "description": "Samsung Galaxy S21 — storage capacity to confirm in store; Unlocked, Battery Health 100%",
        "detailNote": "Please call to confirm storage capacity.",
        "phoneBrand": "Samsung"
    },
    {
        "name": "Galaxy Z Flip (128GB)",
        "category": "Smartphones",
        "brand": "Samsung",
        "price": "£199",
        "image": "catalogue-images/Samsung Galaxy Z Flip black.webp",
        "variants": [
            "128GB",
            "Unlocked",
            "Battery Health 100%",
            "Black",
            "£199"
        ],
        "models": [],
        "flavors": [],
        "description": "Samsung Galaxy Z Flip — 128GB, Unlocked, Battery Health 100%",
        "phoneBrand": "Samsung"
    },
    {
        "name": "Galaxy S7 (32GB)",
        "category": "Smartphones",
        "brand": "Samsung",
        "price": "£99",
        "image": "catalogue-images/Samsung Galaxy S7 black.jpg",
        "variants": [
            "32GB",
            "Unlocked",
            "Battery Health 100%",
            "Black",
            "£99"
        ],
        "models": [],
        "flavors": [],
        "description": "Samsung Galaxy S7 — 32GB, Unlocked, Battery Health 100%",
        "phoneBrand": "Samsung"
    },
    {
        "name": "Pixel 7A (128GB)",
        "category": "Smartphones",
        "brand": "Google",
        "price": "£230",
        "image": "catalogue-images/Google Pixel 7a sea.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "Battery Health 100%",
            "Blue",
            "£230"
        ],
        "models": [],
        "flavors": [],
        "description": "Google Pixel 7A — 128GB, Unlocked, Battery Health 100%",
        "phoneBrand": "Google"
    },
    {
        "name": "Pixel 6A (128GB)",
        "category": "Smartphones",
        "brand": "Google",
        "price": "£190",
        "image": "catalogue-images/Google Pixel 6a sage.webp",
        "variants": [
            "128GB",
            "Unlocked",
            "Battery Health 100%",
            "Green",
            "£190"
        ],
        "models": [],
        "flavors": [],
        "description": "Google Pixel 6A — 128GB, Unlocked, Battery Health 100%",
        "phoneBrand": "Google"
    },
    {
        "name": "Vivo X60 5G (128GB)",
        "category": "Smartphones",
        "brand": "Vivo",
        "price": "£135",
        "image": "catalogue-images/Vivo X60 5G black.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "Battery Health 100%",
            "Black",
            "£135"
        ],
        "models": [],
        "flavors": [],
        "description": "Vivo Vivo X60 5G — 128GB, Unlocked, Battery Health 100%",
        "phoneBrand": "Other brands"
    },
    {
        "name": "Vivo Y72 5G (128GB)",
        "category": "Smartphones",
        "brand": "Vivo",
        "price": "£165",
        "image": "catalogue-images/Vivo Y72 5G violet.jpg",
        "variants": [
            "128GB",
            "Unlocked",
            "Battery Health 88%",
            "Violet",
            "£165"
        ],
        "models": [],
        "flavors": [],
        "description": "Vivo Vivo Y72 5G — 128GB, Unlocked, Battery Health 88%",
        "phoneBrand": "Other brands"
    },
    {
        "name": "Nokia C01 (32GB)",
        "category": "Smartphones",
        "brand": "Nokia",
        "price": "£80",
        "image": "catalogue-images/Nokia C01 black.jpg",
        "variants": [
            "32GB",
            "Unlocked",
            "Battery Health 100%",
            "Black",
            "£80"
        ],
        "models": [],
        "flavors": [],
        "description": "Nokia Nokia C01 — 32GB, Unlocked, Battery Health 100%",
        "phoneBrand": "Nokia"
    },
    {
        "name": "Doro 5516",
        "category": "Smartphones",
        "brand": "Doro",
        "price": "£80",
        "image": "catalogue-images/Doro 5516.webp",
        "variants": [
            "3G",
            "Unlocked",
            "Black",
            "£80"
        ],
        "models": [],
        "flavors": [],
        "description": "Doro Doro 5516 — 3G, Unlocked",
        "phoneBrand": "Other brands"
    },
    {
        "name": "iPhone Leather Wallet Flip Book Case",
        "category": "Protection & Cases",
        "brand": "Apple",
        "price": "Enquire for price",
        "image": "catalogue-images/iPhone 11 black leather wallet magnetic flip case transparent png.jpg",
        "variants": [
            "Fits 32 Models",
            "Book Case",
            "360° Shockproof",
            "In Stock"
        ],
        "models": [
            "iPhone X",
            "iPhone XR",
            "iPhone XS",
            "iPhone XS Max",
            "iPhone 11",
            "iPhone 11 Pro",
            "iPhone 11 Pro Max",
            "iPhone 12",
            "iPhone 12 Mini",
            "iPhone 12 Pro",
            "iPhone 12 Pro Max",
            "iPhone 13",
            "iPhone 13 Mini",
            "iPhone 13 Pro",
            "iPhone 13 Pro Max",
            "iPhone 14",
            "iPhone 14 Plus",
            "iPhone 14 Pro",
            "iPhone 14 Pro Max",
            "iPhone 15",
            "iPhone 15 Plus",
            "iPhone 15 Pro",
            "iPhone 15 Pro Max",
            "iPhone 16",
            "iPhone 16 Plus",
            "iPhone 16 Pro",
            "iPhone 16 Pro Max",
            "iPhone 17e",
            "iPhone 17",
            "iPhone Air",
            "iPhone 17 Pro",
            "iPhone 17 Pro Max"
        ],
        "flavors": [],
        "description": "Premium Book Case available in store for 32 Apple models (iPhone X to iPhone 17 Pro Max). Features high-grade materials, precision port cutouts, and reinforced drop protection."
    },
    {
        "name": "iPhone MagSafe Anti-Shock Clear Case",
        "category": "Protection & Cases",
        "brand": "Apple",
        "price": "Enquire for price",
        "image": "catalogue-images/iMaxx magsafe anti shock clear case iPhone box transparent png.jpg",
        "variants": [
            "Fits 32 Models",
            "MagSafe Case",
            "360° Shockproof",
            "In Stock"
        ],
        "models": [
            "iPhone X",
            "iPhone XR",
            "iPhone XS",
            "iPhone XS Max",
            "iPhone 11",
            "iPhone 11 Pro",
            "iPhone 11 Pro Max",
            "iPhone 12",
            "iPhone 12 Mini",
            "iPhone 12 Pro",
            "iPhone 12 Pro Max",
            "iPhone 13",
            "iPhone 13 Mini",
            "iPhone 13 Pro",
            "iPhone 13 Pro Max",
            "iPhone 14",
            "iPhone 14 Plus",
            "iPhone 14 Pro",
            "iPhone 14 Pro Max",
            "iPhone 15",
            "iPhone 15 Plus",
            "iPhone 15 Pro",
            "iPhone 15 Pro Max",
            "iPhone 16",
            "iPhone 16 Plus",
            "iPhone 16 Pro",
            "iPhone 16 Pro Max",
            "iPhone 17e",
            "iPhone 17",
            "iPhone Air",
            "iPhone 17 Pro",
            "iPhone 17 Pro Max"
        ],
        "flavors": [],
        "description": "Premium MagSafe Case available in store for 32 Apple models (iPhone X to iPhone 17 Pro Max). Features high-grade materials, precision port cutouts, and reinforced drop protection."
    },
    {
        "name": "iPhone Soft Silicone Protective Case (No MagSafe)",
        "category": "Protection & Cases",
        "brand": "Apple",
        "price": "Enquire for price",
        "image": "catalogue-images/iPhone 15 smooth silicone case purple transparent png.jpg",
        "variants": [
            "Fits 32 Models",
            "Silicone Case (No MagSafe)",
            "360° Shockproof",
            "In Stock"
        ],
        "models": [
            "iPhone X",
            "iPhone XR",
            "iPhone XS",
            "iPhone XS Max",
            "iPhone 11",
            "iPhone 11 Pro",
            "iPhone 11 Pro Max",
            "iPhone 12",
            "iPhone 12 Mini",
            "iPhone 12 Pro",
            "iPhone 12 Pro Max",
            "iPhone 13",
            "iPhone 13 Mini",
            "iPhone 13 Pro",
            "iPhone 13 Pro Max",
            "iPhone 14",
            "iPhone 14 Plus",
            "iPhone 14 Pro",
            "iPhone 14 Pro Max",
            "iPhone 15",
            "iPhone 15 Plus",
            "iPhone 15 Pro",
            "iPhone 15 Pro Max",
            "iPhone 16",
            "iPhone 16 Plus",
            "iPhone 16 Pro",
            "iPhone 16 Pro Max",
            "iPhone 17e",
            "iPhone 17",
            "iPhone Air",
            "iPhone 17 Pro",
            "iPhone 17 Pro Max"
        ],
        "flavors": [],
        "description": "Premium Silicone Case (No MagSafe) available in store for 32 Apple models (iPhone X to iPhone 17 Pro Max). Features high-grade materials, precision port cutouts, and reinforced drop protection."
    },
    {
        "name": "iPhone MagSafe Leather Folio Case with Card Holder",
        "category": "Protection & Cases",
        "brand": "Apple",
        "price": "Enquire for price",
        "image": "catalogue-images/iPhone 15 Pro tan brown leather wallet folio case transparent png.jpg",
        "variants": [
            "Fits 32 Models",
            "MagSafe Case with Card Holder",
            "360° Shockproof",
            "In Stock"
        ],
        "models": [
            "iPhone X",
            "iPhone XR",
            "iPhone XS",
            "iPhone XS Max",
            "iPhone 11",
            "iPhone 11 Pro",
            "iPhone 11 Pro Max",
            "iPhone 12",
            "iPhone 12 Mini",
            "iPhone 12 Pro",
            "iPhone 12 Pro Max",
            "iPhone 13",
            "iPhone 13 Mini",
            "iPhone 13 Pro",
            "iPhone 13 Pro Max",
            "iPhone 14",
            "iPhone 14 Plus",
            "iPhone 14 Pro",
            "iPhone 14 Pro Max",
            "iPhone 15",
            "iPhone 15 Plus",
            "iPhone 15 Pro",
            "iPhone 15 Pro Max",
            "iPhone 16",
            "iPhone 16 Plus",
            "iPhone 16 Pro",
            "iPhone 16 Pro Max",
            "iPhone 17e",
            "iPhone 17",
            "iPhone Air",
            "iPhone 17 Pro",
            "iPhone 17 Pro Max"
        ],
        "flavors": [],
        "description": "Premium MagSafe Case with Card Holder available in store for 32 Apple models (iPhone X to iPhone 17 Pro Max). Features high-grade materials, precision port cutouts, and reinforced drop protection."
    },
    {
        "name": "Samsung Galaxy Leather Wallet Flip Book Case",
        "category": "Protection & Cases",
        "brand": "Samsung",
        "price": "Enquire for price",
        "image": "catalogue-images/Samsung Galaxy A05s red flip leather wallet case transparent png.jpg",
        "variants": [
            "Fits 30 Models",
            "Book Case",
            "360° Shockproof",
            "In Stock"
        ],
        "models": [
            "Galaxy S10e",
            "Galaxy S10",
            "Galaxy S10+",
            "Galaxy S20",
            "Galaxy S20+",
            "Galaxy S20 Ultra",
            "Galaxy S20 FE",
            "Galaxy S21",
            "Galaxy S21+",
            "Galaxy S21 Ultra",
            "Galaxy S21 FE",
            "Galaxy S22",
            "Galaxy S22+",
            "Galaxy S22 Ultra",
            "Galaxy S23",
            "Galaxy S23+",
            "Galaxy S23 Ultra",
            "Galaxy S23 FE",
            "Galaxy S24",
            "Galaxy S24+",
            "Galaxy S24 Ultra",
            "Galaxy S24 FE",
            "Galaxy S25",
            "Galaxy S25+",
            "Galaxy S25 Ultra",
            "Galaxy S25 Edge",
            "Galaxy S25 FE",
            "Galaxy S26",
            "Galaxy S26+",
            "Galaxy S26 Ultra"
        ],
        "flavors": [],
        "description": "Premium Book Case available in store for 30 Samsung models (Galaxy S10e to Galaxy S26 Ultra). Features high-grade materials, precision port cutouts, and reinforced drop protection."
    },
    {
        "name": "Samsung Galaxy King Kong Anti-Shock Magnetic Case",
        "category": "Protection & Cases",
        "brand": "Samsung",
        "price": "Enquire for price",
        "image": "catalogue-images/King Kong anti-shock clear phone case transparent png.jpg",
        "variants": [
            "Fits 30 Models",
            "Magnetic Case",
            "360° Shockproof",
            "In Stock"
        ],
        "models": [
            "Galaxy S10e",
            "Galaxy S10",
            "Galaxy S10+",
            "Galaxy S20",
            "Galaxy S20+",
            "Galaxy S20 Ultra",
            "Galaxy S20 FE",
            "Galaxy S21",
            "Galaxy S21+",
            "Galaxy S21 Ultra",
            "Galaxy S21 FE",
            "Galaxy S22",
            "Galaxy S22+",
            "Galaxy S22 Ultra",
            "Galaxy S23",
            "Galaxy S23+",
            "Galaxy S23 Ultra",
            "Galaxy S23 FE",
            "Galaxy S24",
            "Galaxy S24+",
            "Galaxy S24 Ultra",
            "Galaxy S24 FE",
            "Galaxy S25",
            "Galaxy S25+",
            "Galaxy S25 Ultra",
            "Galaxy S25 Edge",
            "Galaxy S25 FE",
            "Galaxy S26",
            "Galaxy S26+",
            "Galaxy S26 Ultra"
        ],
        "flavors": [],
        "description": "Premium Magnetic Case available in store for 30 Samsung models (Galaxy S10e to Galaxy S26 Ultra). Features high-grade materials, precision port cutouts, and reinforced drop protection."
    },
    {
        "name": "Samsung Galaxy Soft Silicone Protective Case (No Magnet)",
        "category": "Protection & Cases",
        "brand": "Samsung",
        "price": "Enquire for price",
        "image": "catalogue-images/Samsung Galaxy A15 black silicone phone case transparent png.jpg",
        "variants": [
            "Fits 30 Models",
            "Silicone Case (No Magnet)",
            "360° Shockproof",
            "In Stock"
        ],
        "models": [
            "Galaxy S10e",
            "Galaxy S10",
            "Galaxy S10+",
            "Galaxy S20",
            "Galaxy S20+",
            "Galaxy S20 Ultra",
            "Galaxy S20 FE",
            "Galaxy S21",
            "Galaxy S21+",
            "Galaxy S21 Ultra",
            "Galaxy S21 FE",
            "Galaxy S22",
            "Galaxy S22+",
            "Galaxy S22 Ultra",
            "Galaxy S23",
            "Galaxy S23+",
            "Galaxy S23 Ultra",
            "Galaxy S23 FE",
            "Galaxy S24",
            "Galaxy S24+",
            "Galaxy S24 Ultra",
            "Galaxy S24 FE",
            "Galaxy S25",
            "Galaxy S25+",
            "Galaxy S25 Ultra",
            "Galaxy S25 Edge",
            "Galaxy S25 FE",
            "Galaxy S26",
            "Galaxy S26+",
            "Galaxy S26 Ultra"
        ],
        "flavors": [],
        "description": "Premium Silicone Case (No Magnet) available in store for 30 Samsung models (Galaxy S10e to Galaxy S26 Ultra). Features high-grade materials, precision port cutouts, and reinforced drop protection."
    },
    {
        "name": "Samsung Galaxy Matte Shockproof Magnetic Case with Card Holder",
        "category": "Protection & Cases",
        "brand": "Samsung",
        "price": "Enquire for price",
        "image": "catalogue-images/Samsung Galaxy black matte tpu shockproof case transparent png.jpg",
        "variants": [
            "Fits 30 Models",
            "Magnetic Case with Card Holder",
            "360° Shockproof",
            "In Stock"
        ],
        "models": [
            "Galaxy S10e",
            "Galaxy S10",
            "Galaxy S10+",
            "Galaxy S20",
            "Galaxy S20+",
            "Galaxy S20 Ultra",
            "Galaxy S20 FE",
            "Galaxy S21",
            "Galaxy S21+",
            "Galaxy S21 Ultra",
            "Galaxy S21 FE",
            "Galaxy S22",
            "Galaxy S22+",
            "Galaxy S22 Ultra",
            "Galaxy S23",
            "Galaxy S23+",
            "Galaxy S23 Ultra",
            "Galaxy S23 FE",
            "Galaxy S24",
            "Galaxy S24+",
            "Galaxy S24 Ultra",
            "Galaxy S24 FE",
            "Galaxy S25",
            "Galaxy S25+",
            "Galaxy S25 Ultra",
            "Galaxy S25 Edge",
            "Galaxy S25 FE",
            "Galaxy S26",
            "Galaxy S26+",
            "Galaxy S26 Ultra"
        ],
        "flavors": [],
        "description": "Premium Magnetic Case with Card Holder available in store for 30 Samsung models (Galaxy S10e to Galaxy S26 Ultra). Features high-grade materials, precision port cutouts, and reinforced drop protection."
    },
    {
        "name": "Ven-Dens Travel Charger 5W",
        "category": "Tech Accessories",
        "brand": "Ven-Dens",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens 5W travel charger.jpg",
        "variants": [
            "Ven-Dens"
        ],
        "flavors": [],
        "description": "Travel Charger 5W by Ven-Dens.",
        "subcategory": "Chargers"
    },
    {
        "name": "Ven-Dens (SP-TC78AC) Travel Charger QC3.0/PD 20W",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (SP-TC78AC)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens SP-TC78AC 20W QC3 PD charger.webp",
        "variants": [
            "Ven-Dens (SP-TC78AC)"
        ],
        "flavors": [],
        "description": "Travel Charger QC3.0/PD 20W by Ven-Dens (SP-TC78AC).",
        "subcategory": "Chargers"
    },
    {
        "name": "Ven-Dens (SP-TC7) Travel Charger PD 20W",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (SP-TC7)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens SP-TC7 20W PD travel charger.webp",
        "variants": [
            "Ven-Dens (SP-TC7)"
        ],
        "flavors": [],
        "description": "Travel Charger PD 20W by Ven-Dens (SP-TC7).",
        "subcategory": "Chargers"
    },
    {
        "name": "Ven-Dens (SP-TC80AG) 3-in-1 Budget Charger PD Fast Charger 20W",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (SP-TC80AG)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens SP-TC80AG 3 in 1 20W charger.jpg",
        "variants": [
            "Ven-Dens (SP-TC80AG)"
        ],
        "flavors": [],
        "description": "3-in-1 Budget Charger PD Fast Charger 20W by Ven-Dens (SP-TC80AG).",
        "subcategory": "Chargers"
    },
    {
        "name": "BWOO GaN Wall Charger 65W",
        "category": "Tech Accessories",
        "brand": "BWOO",
        "price": "Enquire for price",
        "image": "catalogue-images/BWOO 65W GaN wall charger.webp",
        "variants": [
            "BWOO",
            "GaN Technology"
        ],
        "flavors": [],
        "description": "GaN Wall Charger 65W by BWOO. GaN Technology",
        "subcategory": "Chargers"
    },
    {
        "name": "WyeFlux AnyPort Universal Travel Adapter 70W",
        "category": "Tech Accessories",
        "brand": "WyeFlux",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlux AnyPort 70W universal travel adapter.jpg",
        "variants": [
            "WyeFlux"
        ],
        "flavors": [],
        "description": "AnyPort Universal Travel Adapter 70W by WyeFlux.",
        "subcategory": "Chargers"
    },
    {
        "name": "Ven-Dens (VD-DCP01) Silicone Cable (Lightning)",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-DCP01)",
        "price": "£9.99",
        "image": "catalogue-images/Ven-Dens VD-DCP01 silicone lightning cable.jpg",
        "variants": [
            "£9.99",
            "Ven-Dens (VD-DCP01)",
            "2.4A",
            "100cm"
        ],
        "flavors": [],
        "description": "Silicone Cable (Lightning) by Ven-Dens (VD-DCP01). 2.4A, 100cm",
        "subcategory": "Other"
    },
    {
        "name": "Ven-Dens Silicone Cable (Type-C)",
        "category": "Tech Accessories",
        "brand": "Ven-Dens",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens silicone USB-C cable 1m.jpg",
        "variants": [
            "Ven-Dens",
            "2.4A",
            "100cm"
        ],
        "flavors": [],
        "description": "Silicone Cable (Type-C) by Ven-Dens. 2.4A, 100cm",
        "subcategory": "Other"
    },
    {
        "name": "Ven-Dens USB to Type-C Fast Charging Cable",
        "category": "Tech Accessories",
        "brand": "Ven-Dens",
        "price": "£9.99",
        "image": "catalogue-images/Ven-Dens USB-A to USB-C cable 1m.jpg",
        "variants": [
            "£9.99",
            "Ven-Dens",
            "1m"
        ],
        "flavors": [],
        "description": "USB to Type-C Fast Charging Cable by Ven-Dens. 1m",
        "subcategory": "Other"
    },
    {
        "name": "Ven-Dens (VD-DCA10) Type-C to Type-C Mag3 Cable",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-DCA10)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens VD-DCA10 240W Mag3 USB-C cable.jpg",
        "variants": [
            "Ven-Dens (VD-DCA10)",
            "240W"
        ],
        "flavors": [],
        "description": "Type-C to Type-C Mag3 Cable by Ven-Dens (VD-DCA10). 240W",
        "subcategory": "Other"
    },
    {
        "name": "Core 8-Pin to Type-C Cable",
        "category": "Tech Accessories",
        "brand": "Core",
        "price": "Enquire for price",
        "image": "catalogue-images/Core MX0013 data cable.jpg",
        "variants": [
            "Core",
            "2m",
            "3A 27W PD Fast Charge",
            "for iPhone"
        ],
        "flavors": [],
        "description": "8-Pin to Type-C Cable by Core. 2m, 3A 27W PD Fast Charge, for iPhone",
        "subcategory": "Other"
    },
    {
        "name": "Core 8-Pin Cable",
        "category": "Tech Accessories",
        "brand": "Core",
        "price": "Enquire for price",
        "image": "catalogue-images/Core MX0013 data cable.jpg",
        "variants": [
            "Core",
            "2m",
            "2.1A 10.5W Power & Data"
        ],
        "flavors": [],
        "description": "8-Pin Cable by Core. 2m, 2.1A 10.5W Power & Data",
        "subcategory": "Other"
    },
    {
        "name": "Core (MX0013) Data Cable",
        "category": "Tech Accessories",
        "brand": "Core (MX0013)",
        "price": "Enquire for price",
        "image": "catalogue-images/Core MX0013 data cable.jpg",
        "variants": [
            "Core (MX0013)",
            "15W",
            "3A Max"
        ],
        "flavors": [],
        "description": "Data Cable by Core (MX0013). 15W, 3A Max",
        "subcategory": "Other"
    },
    {
        "name": "BWOO USB-A to Type-C Soft Silicone Data Cable",
        "category": "Tech Accessories",
        "brand": "BWOO",
        "price": "Enquire for price",
        "image": "catalogue-images/BWOO USB-A to USB-C silicone cable 1m.jpg",
        "variants": [
            "BWOO",
            "3.0A",
            "1m"
        ],
        "flavors": [],
        "description": "USB-A to Type-C Soft Silicone Data Cable by BWOO. 3.0A, 1m",
        "subcategory": "Other"
    },
    {
        "name": "BWOO Type-C to Type-C Soft Silicone Data Cable",
        "category": "Tech Accessories",
        "brand": "BWOO",
        "price": "Enquire for price",
        "image": "catalogue-images/BWOO Type-C to Type-C Soft Silicone Cable.webp",
        "variants": [
            "BWOO",
            "3.0A",
            "1m"
        ],
        "flavors": [],
        "description": "Type-C to Type-C Soft Silicone Data Cable by BWOO. 3.0A, 1m",
        "subcategory": "Other"
    },
    {
        "name": "Mobitel PD 20W Data Cable",
        "category": "Tech Accessories",
        "brand": "Mobitel",
        "price": "Enquire for price",
        "image": "catalogue-images/Mobitel PD 20W Data Cable.jpg",
        "variants": [
            "Mobitel",
            "Lightning"
        ],
        "flavors": [],
        "description": "PD 20W Data Cable by Mobitel. Lightning",
        "subcategory": "Other"
    },
    {
        "name": "WyeFlow USB-C to USB-C Fast Charging & Data Cable",
        "category": "Tech Accessories",
        "brand": "WyeFlow",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlow USB-C to USB-C cable 1m.jpg",
        "variants": [
            "WyeFlow",
            "1m"
        ],
        "flavors": [],
        "description": "USB-C to USB-C Fast Charging & Data Cable by WyeFlow. 1m",
        "subcategory": "Other"
    },
    {
        "name": "WyeFlow USB-C to 8-Pin Magnetic Fast Charging & Data Cable",
        "category": "Tech Accessories",
        "brand": "WyeFlow",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlow USB-C to lightning magnetic cable 1m.jpg",
        "variants": [
            "WyeFlow",
            "1m"
        ],
        "flavors": [],
        "description": "USB-C to 8-Pin Magnetic Fast Charging & Data Cable by WyeFlow. 1m",
        "subcategory": "Other"
    },
    {
        "name": "WyeFlux 20W USB-C Charging Plug with USB-C to 8-Pin Cable",
        "category": "Tech Accessories",
        "brand": "WyeFlux",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlux 20W USB-C plug with lightning cable.webp",
        "variants": [
            "WyeFlux",
            "2-in-1"
        ],
        "flavors": [],
        "description": "20W USB-C Charging Plug with USB-C to 8-Pin Cable by WyeFlux. 2-in-1",
        "subcategory": "Chargers"
    },
    {
        "name": "WyeFlux PA21 65W USB-C & USB-A Power Adapter with Retractable Cable",
        "category": "Tech Accessories",
        "brand": "WyeFlux",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlux PA21 65W retractable cable charger.webp",
        "variants": [
            "WyeFlux"
        ],
        "flavors": [],
        "description": "PA21 65W USB-C & USB-A Power Adapter with Retractable Cable by WyeFlux.",
        "subcategory": "OTG/adapters"
    },
    {
        "name": "WyeFlow 4-in-1 Fast Charging Data Cable",
        "category": "Tech Accessories",
        "brand": "WyeFlow",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlow 4 in 1 fast charging data cable.webp",
        "variants": [
            "WyeFlow",
            "For charging two devices at once"
        ],
        "flavors": [],
        "description": "4-in-1 Fast Charging Data Cable by WyeFlow. For charging two devices at once",
        "subcategory": "Other"
    },
    {
        "name": "Mobitel (M-DC4in1-04) Power Loop 4-in-1 Lanyard",
        "category": "Tech Accessories",
        "brand": "Mobitel (M-DC4in1-04)",
        "price": "Enquire for price",
        "image": "catalogue-images/Mobitel M-DC4in1-04 power loop 4 in 1 lanyard.webp",
        "variants": [
            "Mobitel (M-DC4in1-04)",
            "27W/65W",
            "1.2m"
        ],
        "flavors": [],
        "description": "Power Loop 4-in-1 Lanyard by Mobitel (M-DC4in1-04). 27W/65W, 1.2m",
        "subcategory": "Other"
    },
    {
        "name": "WyeWave USB-C Stereo Wired SoftBuds Earphones",
        "category": "Tech Accessories",
        "brand": "WyeWave",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeWave USB-C SoftBuds earphones.jpg",
        "variants": [
            "WyeWave"
        ],
        "flavors": [],
        "description": "USB-C Stereo Wired SoftBuds Earphones by WyeWave.",
        "subcategory": "Headphones"
    },
    {
        "name": "WyeWave USB-C Stereo Wired EP24 Earphones",
        "category": "Tech Accessories",
        "brand": "WyeWave",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeWave EP24 USB-C earphones.jpg",
        "variants": [
            "WyeWave"
        ],
        "flavors": [],
        "description": "USB-C Stereo Wired EP24 Earphones by WyeWave.",
        "subcategory": "Headphones"
    },
    {
        "name": "WyeWave 8-Pin Stereo Wired Earphones",
        "category": "Tech Accessories",
        "brand": "WyeWave",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeWave lightning 8 pin wired earphones.jpg",
        "variants": [
            "WyeWave"
        ],
        "flavors": [],
        "description": "8-Pin Stereo Wired Earphones by WyeWave.",
        "subcategory": "Headphones"
    },
    {
        "name": "WyeWave 8-Pin Stereo Wired SoftBuds Earphones",
        "category": "Tech Accessories",
        "brand": "WyeWave",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeWave lightning SoftBuds earphones.jpg",
        "variants": [
            "WyeWave"
        ],
        "flavors": [],
        "description": "8-Pin Stereo Wired SoftBuds Earphones by WyeWave.",
        "subcategory": "Headphones"
    },
    {
        "name": "Ven-Dens (VD-EAR032) Wired Earphones (Lightning)",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-EAR032)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens VD-EAR032 lightning earphones.jpg",
        "variants": [
            "Ven-Dens (VD-EAR032)",
            "120cm",
            "Microphone"
        ],
        "flavors": [],
        "description": "Wired Earphones (Lightning) by Ven-Dens (VD-EAR032). 120cm, Microphone",
        "subcategory": "Headphones"
    },
    {
        "name": "Ven-Dens (VD-EAR022) Wired Earphones (Type-C)",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-EAR022)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens VD-EAR022 USB-C earphones.jpg",
        "variants": [
            "Ven-Dens (VD-EAR022)",
            "150cm",
            "Microphone"
        ],
        "flavors": [],
        "description": "Wired Earphones (Type-C) by Ven-Dens (VD-EAR022). 150cm, Microphone",
        "subcategory": "Headphones"
    },
    {
        "name": "Ven-Dens Wired Earphones (Type-C, metal housing)",
        "category": "Tech Accessories",
        "brand": "Ven-Dens",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens metal USB-C earphones.jpg",
        "variants": [
            "Ven-Dens",
            "Microphone"
        ],
        "flavors": [],
        "description": "Wired Earphones (Type-C, metal housing) by Ven-Dens. Microphone",
        "subcategory": "Headphones"
    },
    {
        "name": "Ven-Dens Wired Earphones (3.5mm)",
        "category": "Tech Accessories",
        "brand": "Ven-Dens",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens 3.5mm wired earphones.webp",
        "variants": [
            "Ven-Dens",
            "Microphone"
        ],
        "flavors": [],
        "description": "Wired Earphones (3.5mm) by Ven-Dens. Microphone",
        "subcategory": "Headphones"
    },
    {
        "name": "Ven-Dens (VD-MS002) Wireless Earbuds Pods 2",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-MS002)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens VD-MS002 wireless earbuds pods 2.jpg",
        "variants": [
            "Ven-Dens (VD-MS002)"
        ],
        "flavors": [],
        "description": "Wireless Earbuds Pods 2 by Ven-Dens (VD-MS002).",
        "subcategory": "Wireless headphones / earphones"
    },
    {
        "name": "Ven-Dens Wireless Earbuds",
        "category": "Tech Accessories",
        "brand": "Ven-Dens",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens wireless earbuds.jpg",
        "variants": [
            "Ven-Dens"
        ],
        "flavors": [],
        "description": "Wireless Earbuds by Ven-Dens.",
        "subcategory": "Wireless headphones / earphones"
    },
    {
        "name": "BWOO True Stereo Wireless Earphone",
        "category": "Tech Accessories",
        "brand": "BWOO",
        "price": "Enquire for price",
        "image": "catalogue-images/BWOO true stereo wireless earbuds.jpg",
        "variants": [
            "BWOO"
        ],
        "flavors": [],
        "description": "True Stereo Wireless Earphone by BWOO.",
        "subcategory": "Wireless headphones / earphones"
    },
    {
        "name": "Soundcore (Anker) R50i NC True Wireless",
        "category": "Tech Accessories",
        "brand": "Soundcore (Anker)",
        "price": "Enquire for price",
        "image": "catalogue-images/Soundcore R50i NC earbuds.webp",
        "variants": [
            "Soundcore (Anker)",
            "Bluetooth 5.4",
            "adaptive ANC up to 42dB",
            "10mm drivers with BassUp",
            "transparency mode",
            "10hrs/45hrs total with case",
            "IPX5"
        ],
        "flavors": [],
        "description": "R50i NC True Wireless by Soundcore (Anker). Bluetooth 5.4, adaptive ANC up to 42dB, 10mm drivers with BassUp, transparency mode, 10hrs/45hrs total with case, IPX5",
        "subcategory": "Other"
    },
    {
        "name": "WyeWave (OT4650X) Over-Ear Wireless Earbuds",
        "category": "Tech Accessories",
        "brand": "WyeWave (OT4650X)",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeWave OT4650X over ear wireless headphones.jpg",
        "variants": [
            "WyeWave (OT4650X)"
        ],
        "flavors": [],
        "description": "Over-Ear Wireless Earbuds by WyeWave (OT4650X).",
        "subcategory": "Wireless headphones / earphones"
    },
    {
        "name": "Belkin Soundform Move True Wireless Earbuds",
        "category": "Tech Accessories",
        "brand": "Belkin",
        "price": "Enquire for price",
        "image": "catalogue-images/Belkin Soundform Move true wireless earbuds.jpg",
        "variants": [
            "Belkin",
            "Bluetooth 5.0",
            "IPX5",
            "5hrs/24hrs total with case",
            "touch controls",
            "mic in each bud",
            "~30ft range"
        ],
        "flavors": [],
        "description": "Soundform Move True Wireless Earbuds by Belkin. Bluetooth 5.0, IPX5, 5hrs/24hrs total with case, touch controls, mic in each bud, ~30ft range",
        "subcategory": "Wireless headphones / earphones"
    },
    {
        "name": "WyeFlux (PB53) 5K Wireless Power Bank",
        "category": "Tech Accessories",
        "brand": "WyeFlux (PB53)",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlux PB53 5000mAh wireless power bank.jpg",
        "variants": [
            "WyeFlux (PB53)"
        ],
        "flavors": [],
        "description": "5K Wireless Power Bank by WyeFlux (PB53).",
        "subcategory": "Power banks"
    },
    {
        "name": "WyeFlux Slim Magnetic Wireless Power Bank",
        "category": "Tech Accessories",
        "brand": "WyeFlux",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlux slim magnetic wireless power bank.webp",
        "variants": [
            "WyeFlux"
        ],
        "flavors": [],
        "description": "Slim Magnetic Wireless Power Bank by WyeFlux.",
        "subcategory": "Power banks"
    },
    {
        "name": "WyeFlux Fast Charging Power Bank with Built-in Cables",
        "category": "Tech Accessories",
        "brand": "WyeFlux",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlux power bank built in cables.webp",
        "variants": [
            "WyeFlux"
        ],
        "flavors": [],
        "description": "Fast Charging Power Bank with Built-in Cables by WyeFlux.",
        "subcategory": "Power banks"
    },
    {
        "name": "WyeFlux (PB73) 10K Power Bank with Detachable Cable",
        "category": "Tech Accessories",
        "brand": "WyeFlux (PB73)",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlux PB73 10000mAh 20W power bank.jpg",
        "variants": [
            "WyeFlux (PB73)",
            "20W"
        ],
        "flavors": [],
        "description": "10K Power Bank with Detachable Cable by WyeFlux (PB73). 20W",
        "subcategory": "Power banks"
    },
    {
        "name": "WYE 10500mAh Portable Power Bank with USB-C Cable",
        "category": "Tech Accessories",
        "brand": "WYE",
        "price": "Enquire for price",
        "image": "catalogue-images/WYE 10500mAh power bank USB-C.jpg",
        "variants": [
            "WYE"
        ],
        "flavors": [],
        "description": "10500mAh Portable Power Bank with USB-C Cable by WYE.",
        "subcategory": "Power banks"
    },
    {
        "name": "WYE 20000mAh Power Bank",
        "category": "Tech Accessories",
        "brand": "WYE",
        "price": "Enquire for price",
        "image": "catalogue-images/slim 20000mah power bank white box transparent png.jpg",
        "variants": [
            "WYE"
        ],
        "flavors": [],
        "description": "20000mAh Power Bank by WYE.",
        "subcategory": "Power banks"
    },
    {
        "name": "WyeFlux Dual Ports Fast Charging Power Bank",
        "category": "Tech Accessories",
        "brand": "WyeFlux",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlux 22.5W dual port power bank.jpg",
        "variants": [
            "WyeFlux",
            "22.5W"
        ],
        "flavors": [],
        "description": "Dual Ports Fast Charging Power Bank by WyeFlux. 22.5W",
        "subcategory": "Power banks"
    },
    {
        "name": "WyeFlux Portable Fast Charging Power Bank, Suction Cup",
        "category": "Tech Accessories",
        "brand": "WyeFlux",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlux 10000mAh suction cup power bank.jpg",
        "variants": [
            "WyeFlux",
            "20W",
            "10000mAh"
        ],
        "flavors": [],
        "description": "Portable Fast Charging Power Bank, Suction Cup by WyeFlux. 20W, 10000mAh",
        "subcategory": "Power banks"
    },
    {
        "name": "WYE 3000mAh Portable Power Bank",
        "category": "Tech Accessories",
        "brand": "WYE",
        "price": "Enquire for price",
        "image": "catalogue-images/WYE 3000mAh Portable Power Bank.webp",
        "variants": [
            "WYE"
        ],
        "flavors": [],
        "description": "3000mAh Portable Power Bank by WYE.",
        "subcategory": "Power banks"
    },
    {
        "name": "Ven-Dens (VD-PB032) PowerBank, Built-in Smart Chips",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-PB032)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens VD-PB032 5000mAh MagSafe power bank.jpg",
        "variants": [
            "Ven-Dens (VD-PB032)",
            "5000mAh (18.5Wh)",
            "MagSafe-style wireless stand",
            "15W wireless charging",
            "smart charging IC overheat/overcharge protection"
        ],
        "flavors": [],
        "description": "PowerBank, Built-in Smart Chips by Ven-Dens (VD-PB032). 5000mAh (18.5Wh), MagSafe-style wireless stand, 15W wireless charging, smart charging IC overheat/overcharge protection",
        "subcategory": "Power banks"
    },
    {
        "name": "Ven-Dens (VD-PB055) PowerBank, High Quality",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-PB055)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens VD-PB055 10000mAh 100W power bank.jpg",
        "variants": [
            "Ven-Dens (VD-PB055)",
            "10000mAh (38.5Wh)",
            "100W total output",
            "smart charging IC protection"
        ],
        "flavors": [],
        "description": "PowerBank, High Quality by Ven-Dens (VD-PB055). 10000mAh (38.5Wh), 100W total output, smart charging IC protection",
        "subcategory": "Power banks"
    },
    {
        "name": "Ven-Dens (VD-OTG002) OTG+USB Adapter (Type-C)",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-OTG002)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens VD-OTG002 USB-C OTG adapter.webp",
        "variants": [
            "Ven-Dens (VD-OTG002)",
            "For phone/computer data transmission"
        ],
        "flavors": [],
        "description": "OTG+USB Adapter (Type-C) by Ven-Dens (VD-OTG002). For phone/computer data transmission",
        "subcategory": "OTG/adapters"
    },
    {
        "name": "Ven-Dens (VD-OTG004) OTG Connector",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-OTG004)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens VD-OTG004 USB-C male to USB female.jpg",
        "variants": [
            "Ven-Dens (VD-OTG004)",
            "Type-C Male to USB Female"
        ],
        "flavors": [],
        "description": "OTG Connector by Ven-Dens (VD-OTG004). Type-C Male to USB Female",
        "subcategory": "OTG/adapters"
    },
    {
        "name": "Ven-Dens (VD-AUX002) Audio Cable",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-AUX002)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens VD-AUX002 aux cable.webp",
        "variants": [
            "Ven-Dens (VD-AUX002)",
            "100cm"
        ],
        "flavors": [],
        "description": "Audio Cable by Ven-Dens (VD-AUX002). 100cm",
        "subcategory": "Other"
    },
    {
        "name": "Mobitel (M-AUXL-001) Audio Cable, Lightning to 3.5mm",
        "category": "Tech Accessories",
        "brand": "Mobitel (M-AUXL-001)",
        "price": "Enquire for price",
        "image": "catalogue-images/lightning to 3.5mm headphone adapter short cable transparent png.jpg",
        "variants": [
            "Mobitel (M-AUXL-001)",
            "Nylon",
            "100cm"
        ],
        "flavors": [],
        "description": "Audio Cable, Lightning to 3.5mm by Mobitel (M-AUXL-001). Nylon, 100cm",
        "subcategory": "Other"
    },
    {
        "name": "WyeFlow USB-C to 3.5mm Adapter",
        "category": "Tech Accessories",
        "brand": "WyeFlow",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlow USB-C to 3.5mm adapter.webp",
        "variants": [
            "WyeFlow"
        ],
        "flavors": [],
        "description": "USB-C to 3.5mm Adapter by WyeFlow.",
        "subcategory": "OTG/adapters"
    },
    {
        "name": "WyeFlow 8-Pin to 3.5mm Silicone Adapter",
        "category": "Tech Accessories",
        "brand": "WyeFlow",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlow lightning to 3.5mm silicone adapter.jpg",
        "variants": [
            "WyeFlow"
        ],
        "flavors": [],
        "description": "8-Pin to 3.5mm Silicone Adapter by WyeFlow.",
        "subcategory": "OTG/adapters"
    },
    {
        "name": "Toocaps USB-C to 3.5mm Adapter",
        "category": "Tech Accessories",
        "brand": "Toocaps",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlow USB-C to 3.5mm adapter.webp",
        "variants": [
            "Toocaps"
        ],
        "flavors": [],
        "description": "USB-C to 3.5mm Adapter by Toocaps.",
        "subcategory": "OTG/adapters"
    },
    {
        "name": "Ven-Dens (ADP011) Type-C to HDMI Adapter",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (ADP011)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens ADP011 USB-C to HDMI 3 in 1 adapter.webp",
        "variants": [
            "Ven-Dens (ADP011)",
            "3-in-1"
        ],
        "flavors": [],
        "description": "Type-C to HDMI Adapter by Ven-Dens (ADP011). 3-in-1",
        "subcategory": "OTG/adapters"
    },
    {
        "name": "Ven-Dens (VD-ADP050) USB 3.0 Ports Hub",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-ADP050)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens VD-ADP050 USB 3.0 hub.webp",
        "variants": [
            "Ven-Dens (VD-ADP050)",
            "Plug and play"
        ],
        "flavors": [],
        "description": "USB 3.0 Ports Hub by Ven-Dens (VD-ADP050). Plug and play",
        "subcategory": "OTG/adapters"
    },
    {
        "name": "Ven-Dens 4-in-1 Docking Station",
        "category": "Tech Accessories",
        "brand": "Ven-Dens",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens 4 in 1 docking station.jpg",
        "variants": [
            "Ven-Dens"
        ],
        "flavors": [],
        "description": "4-in-1 Docking Station by Ven-Dens.",
        "subcategory": "Other"
    },
    {
        "name": "Wireless-N USB Adapter",
        "category": "Tech Accessories",
        "brand": "",
        "price": "Enquire for price",
        "image": "catalogue-images/wireless-n wifi repeater 300mbps wr03t transparent png.jpg",
        "variants": [
            "150Mbps — no brand visible on packaging",
            "generic USB WiFi dongle"
        ],
        "flavors": [],
        "description": "Wireless-N USB Adapter by . 150Mbps — no brand visible on packaging, generic USB WiFi dongle",
        "subcategory": "OTG/adapters"
    },
    {
        "name": "WyeFlow AX900 Dual Band Wireless Dongle",
        "category": "Tech Accessories",
        "brand": "WyeFlow",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeFlow AX900 dual band USB wifi dongle.jpg",
        "variants": [
            "WyeFlow"
        ],
        "flavors": [],
        "description": "AX900 Dual Band Wireless Dongle by WyeFlow.",
        "subcategory": "OTG/adapters"
    },
    {
        "name": "Card Reader",
        "category": "Tech Accessories",
        "brand": "",
        "price": "Enquire for price",
        "image": "catalogue-images/4 in 1 OTG micro SD TF card reader USB C lightning transparent png.webp",
        "variants": [
            "SD/microSD"
        ],
        "flavors": [],
        "description": "Card reader with SD and microSD support.",
        "subcategory": "OTG/adapters"
    },
    {
        "name": "Ven-Dens Optical Mouse",
        "category": "Tech Accessories",
        "brand": "Ven-Dens",
        "price": "Enquire for price",
        "image": "catalogue-images/AZ wired optical office mouse comfort feel transparent png.jpg",
        "variants": [
            "Ven-Dens",
            "Wired"
        ],
        "flavors": [],
        "description": "Optical Mouse by Ven-Dens. Wired",
        "subcategory": "Other"
    },
    {
        "name": "2.4GHz Wireless Mouse",
        "category": "Tech Accessories",
        "brand": "",
        "price": "Enquire for price",
        "image": "catalogue-images/GW-600 rechargeable wireless mouse black transparent png.webp",
        "variants": [
            "No brand visible on packaging"
        ],
        "flavors": [],
        "description": "2.4GHz Wireless Mouse by . No brand visible on packaging",
        "subcategory": "Other"
    },
    {
        "name": "Sony PS5 Controller",
        "category": "Gaming",
        "brand": "Sony",
        "price": "Enquire for price",
        "image": "catalogue-images/Sony PS5 DualSense Controller.webp",
        "variants": [
            "Sony",
            "DualSense"
        ],
        "flavors": [],
        "description": "PS5 Controller by Sony. DualSense"
    },
    {
        "name": "Sony PS4 Controller",
        "category": "Gaming",
        "brand": "Sony",
        "price": "Enquire for price",
        "image": "catalogue-images/PS4 Controller.jpg",
        "variants": [
            "Sony",
            "DualShock 4"
        ],
        "flavors": [],
        "description": "PS4 Controller by Sony. DualShock 4"
    },
    {
        "name": "Microsoft Xbox 360 Controller",
        "category": "Gaming",
        "brand": "Microsoft",
        "price": "Enquire for price",
        "image": "catalogue-images/Xbox 360 wired controller.jpg",
        "variants": [
            "Microsoft"
        ],
        "flavors": [],
        "description": "Xbox 360 Controller by Microsoft."
    },
    {
        "name": "Microsoft Xbox Wireless Controller",
        "category": "Gaming",
        "brand": "Microsoft",
        "price": "Enquire for price",
        "image": "catalogue-images/Xbox Series X wireless controller.jpg",
        "variants": [
            "Microsoft",
            "Xbox Series X/S"
        ],
        "flavors": [],
        "description": "Xbox Wireless Controller by Microsoft. Xbox Series X/S"
    },
    {
        "name": "Camera & Phone Tripod",
        "category": "Tech Accessories",
        "brand": "",
        "price": "£12.99",
        "image": "catalogue-images/tripod support phone stand box transparent png.jpg",
        "variants": [
            "£12.99",
            "No brand visible on packaging"
        ],
        "flavors": [],
        "description": "Camera & Phone Tripod by . No brand visible on packaging",
        "subcategory": "Other"
    },
    {
        "name": "Ven-Dens (VD-HD054) Phone Stand, 360° Rotation",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-HD054)",
        "price": "Enquire for price",
        "image": "catalogue-images/Ven-Dens VD-HD054 360 phone stand.jpg",
        "variants": [
            "Ven-Dens (VD-HD054)"
        ],
        "flavors": [],
        "description": "Phone Stand, 360° Rotation by Ven-Dens (VD-HD054).",
        "subcategory": "Other"
    },
    {
        "name": "Ven-Dens Samsung Watch Fast Charger",
        "category": "Tech Accessories",
        "brand": "Ven-Dens",
        "price": "£24.99",
        "image": "catalogue-images/Earldom Samsung Galaxy watch magnetic wireless charger box transparent png.jpg",
        "variants": [
            "£24.99",
            "Ven-Dens",
            "1m"
        ],
        "flavors": [],
        "description": "Samsung Watch Fast Charger by Ven-Dens. 1m",
        "subcategory": "Chargers"
    },
    {
        "name": "Watch Band",
        "category": "Tech Accessories",
        "brand": "",
        "price": "Enquire for price",
        "image": "catalogue-images/Apple Watch black silicone sport band 42mm transparent png.jpg",
        "variants": [
            "42/44/45/49mm"
        ],
        "flavors": [],
        "description": "Watch band in 42mm, 44mm, 45mm and 49mm sizes.",
        "subcategory": "Other"
    },
    {
        "name": "Watch Band",
        "category": "Tech Accessories",
        "brand": "",
        "price": "Enquire for price",
        "image": "catalogue-images/Apple Watch black silicone sport band 42mm transparent png.jpg",
        "variants": [
            "Silicone"
        ],
        "flavors": [],
        "description": "Silicone watch band.",
        "subcategory": "Other"
    },
    {
        "name": "High Quality Protective Watch Band, Stylish",
        "category": "Tech Accessories",
        "brand": "",
        "price": "Enquire for price",
        "image": "catalogue-images/Apple Watch milanese loop strap with bumper frame transparent png.jpg",
        "variants": [
            "42mm"
        ],
        "flavors": [],
        "description": "Protective 42mm watch band with a stylish finish.",
        "subcategory": "Other"
    },
    {
        "name": "WyeSafe Silicone Magnetic Watch Strap",
        "category": "Tech Accessories",
        "brand": "WyeSafe",
        "price": "Enquire for price",
        "image": "catalogue-images/WyeSafe silicone magnetic watch strap.jpg",
        "variants": [
            "WyeSafe",
            "38/40/41/45mm"
        ],
        "flavors": [],
        "description": "Silicone Magnetic Watch Strap by WyeSafe. 38/40/41/45mm",
        "subcategory": "Other"
    },
    {
        "name": "Ven-Dens (VD-MIC010) Lavalier Dual Microphone",
        "category": "Tech Accessories",
        "brand": "Ven-Dens (VD-MIC010)",
        "price": "Enquire for price",
        "image": "catalogue-images/Earldom wireless lavalier microphone box transparent png.jpg",
        "variants": [
            "Ven-Dens (VD-MIC010)",
            "Wireless live streaming",
            "sing/outdoor"
        ],
        "flavors": [],
        "description": "Lavalier Dual Microphone by Ven-Dens (VD-MIC010). Wireless live streaming, sing/outdoor",
        "subcategory": "Other"
    },
    {
        "name": "Philips (FM16FD70) USB 2.0 Flash Drive",
        "category": "Tech Accessories",
        "brand": "Philips (FM16FD70)",
        "price": "Enquire for price",
        "image": "catalogue-images/Philips FM16FD70 16GB snow USB flash drive.jpg",
        "variants": [
            "Philips (FM16FD70)",
            "16GB",
            "Snow Edition",
            "write speed up to 12MB/s",
            "USB-A",
            "protective cap"
        ],
        "flavors": [],
        "description": "USB 2.0 Flash Drive by Philips (FM16FD70). 16GB, Snow Edition, write speed up to 12MB/s, USB-A, protective cap",
        "subcategory": "SD cards/USB"
    },
    {
        "name": "Intenso microSDHC Class 10",
        "category": "Tech Accessories",
        "brand": "Intenso",
        "price": "Enquire for price",
        "image": "catalogue-images/speed-flash-microsd-memory-card-with-adapter-32gb.webp",
        "variants": [
            "Intenso",
            "8GB",
            "up to 25MB/s read",
            "includes SD adapter"
        ],
        "flavors": [],
        "description": "microSDHC Class 10 by Intenso. 8GB, up to 25MB/s read, includes SD adapter",
        "subcategory": "OTG/adapters"
    },
    {
        "name": "Kingston DataTraveler Exodia",
        "category": "Tech Accessories",
        "brand": "Kingston",
        "price": "Enquire for price",
        "image": "catalogue-images/kingston-datatraveler-exodia-usb-3-2-flash-drive-128gb.webp",
        "variants": [
            "Kingston",
            "256GB",
            "USB 3.2 Gen 1 (5Gb/s)",
            "USB-A",
            "keyring loop",
            "5-year warranty"
        ],
        "flavors": [],
        "description": "DataTraveler Exodia by Kingston. 256GB, USB 3.2 Gen 1 (5Gb/s), USB-A, keyring loop, 5-year warranty",
        "subcategory": "SD cards/USB"
    },
    {
        "name": "Elf Bar 600",
        "category": "Prefilled Pod Kits",
        "brand": "Elf Bar",
        "price": "Enquire for price",
        "image": "catalogue-images/Elf Bar 600 disposable vape kit.jpg",
        "variants": [
            "Elf Bar",
            "Prefilled Pod Vape Kit",
            "600 puffs",
            "20mg"
        ],
        "flavors": [
            "Blue Razz Lemonade",
            "Watermelon",
            "Strawberry Ice",
            "Mango",
            "Cherry Cola",
            "Grape",
            "Spearmint",
            "Snoow Tobacco"
        ],
        "description": "Prefilled Pod Vape Kit, 600 puffs, 20mg. Call to confirm available flavours and stock.",
        "cardTypeLabel": "PREFILLED POD KIT",
        "flavorNote": "26 flavours listed"
    },
    {
        "name": "Lost Mary 600",
        "category": "Prefilled Pod Kits",
        "brand": "Lost Mary",
        "price": "Enquire for price",
        "image": "catalogue-images/Lost Mary BM600 prefilled pod pack transparent png.jpg",
        "variants": [
            "Lost Mary",
            "BM600 Prefilled Pod Vape Kit",
            "600 puffs",
            "20mg"
        ],
        "flavors": [
            "Pineapple Ice",
            "Watermelon Ice",
            "Triple Mango",
            "Strawberry Kiwi",
            "Cola",
            "Menthol",
            "Double Apple"
        ],
        "description": "BM600 Prefilled Pod Vape Kit, 600 puffs, 20mg. Call to confirm available flavours and stock.",
        "cardTypeLabel": "PREFILLED POD KIT",
        "flavorNote": "34 flavours listed"
    },
    {
        "name": "Lost Mary 6K",
        "category": "Prefilled Pod Kits",
        "brand": "Lost Mary",
        "price": "Enquire for price",
        "image": "catalogue-images/Lost Mary BM6000.jpg",
        "variants": [
            "Lost Mary",
            "BM6000 Pod Vape",
            "6000 puffs",
            "20mg"
        ],
        "flavors": [
            "Pineapple Ice",
            "Blueberry Sour Raspberry",
            "Triple Mango",
            "Blue Razz Ice",
            "Watermelon Ice",
            "Grape"
        ],
        "description": "BM6000 Pod Vape, 6000 puffs, 20mg. Call to confirm available flavours and stock.",
        "cardTypeLabel": "PREFILLED POD KIT",
        "flavorNote": "Popular flavours listed; call to confirm the full range"
    },
    {
        "name": "Lost Mary 30K",
        "category": "Prefilled Pod Kits",
        "brand": "Lost Mary",
        "price": "Enquire for price",
        "image": "catalogue-images/Lost Mary 30K (Nera 30K.jpg",
        "variants": [
            "Lost Mary",
            "Nera 30K Fullview Vape",
            "30",
            "000 puffs",
            "20mg"
        ],
        "flavors": [
            "Banana Volcano",
            "Hawaii Sunrise",
            "Pineapple Ice",
            "Blue Razz Lemonade",
            "Watermelon Ice"
        ],
        "description": "Nera 30K Fullview Vape, 30,000 puffs, 20mg. Call to confirm available flavours and stock.",
        "cardTypeLabel": "PREFILLED POD KIT",
        "flavorNote": "Popular flavours listed; call to confirm the full range"
    },
    {
        "name": "SKE Crystal 600",
        "category": "Prefilled Pod Kits",
        "brand": "SKE Crystal",
        "price": "Enquire for price",
        "image": "catalogue-images/SKE Crystal SKE 600 updated.jpg",
        "variants": [
            "SKE Crystal",
            "Crystal Bar Prefilled Vape Kit",
            "600 puffs",
            "20mg"
        ],
        "flavors": [
            "Blue Razz Lemonade",
            "Watermelon Ice",
            "Mango Ice",
            "Strawberry Kiwi",
            "Bull Ice",
            "Menthol",
            "Tobacco"
        ],
        "description": "Crystal Bar Prefilled Vape Kit, 600 puffs, 20mg. Call to confirm available flavours and stock.",
        "cardTypeLabel": "PREFILLED POD KIT",
        "flavorNote": "40 flavours listed"
    },
    {
        "name": "SKE Crystal 6K",
        "category": "Prefilled Pod Kits",
        "brand": "SKE Crystal",
        "price": "Enquire for price",
        "image": "catalogue-images/SKE Crystal CL6000.jpg",
        "variants": [
            "SKE Crystal",
            "Crystal CL6000",
            "6000 puffs",
            "20mg"
        ],
        "flavors": [],
        "description": "Crystal CL6000, 6000 puffs, 20mg. Call to confirm available flavours and stock.",
        "cardTypeLabel": "PREFILLED POD KIT",
        "flavorNote": "Call to confirm the current flavour range"
    },
    {
        "name": "SKE Crystal 15K",
        "category": "Prefilled Pod Kits",
        "brand": "SKE Crystal",
        "price": "Enquire for price",
        "image": "catalogue-images/SKE 15K (SKE Crystal Bar.jpg",
        "variants": [
            "SKE Crystal",
            "Bar 15k Prefilled Vape Kit",
            "15",
            "000 puffs",
            "20mg"
        ],
        "flavors": [],
        "description": "Bar 15k Prefilled Vape Kit, 15,000 puffs, 20mg. Call to confirm available flavours and stock.",
        "cardTypeLabel": "PREFILLED POD KIT",
        "flavorNote": "Call to confirm the current flavour range"
    },
    {
        "name": "Hayati 25K",
        "category": "Prefilled Pod Kits",
        "brand": "Hayati",
        "price": "Enquire for price",
        "image": "catalogue-images/Hayati Pro Ultra Plus 25000 pods pack transparent png.jpg",
        "variants": [
            "Hayati",
            "Pro Ultra 25k Prefilled Vape Kit",
            "20mg"
        ],
        "flavors": [],
        "description": "Pro Ultra 25k Prefilled Vape Kit, 20mg. Call to confirm available flavours and stock.",
        "cardTypeLabel": "PREFILLED POD KIT",
        "flavorNote": "Call to confirm the current flavour range"
    },
    {
        "name": "Al Fakher 50K",
        "category": "Prefilled Pod Kits",
        "brand": "Al Fakher",
        "price": "Enquire for price",
        "image": "catalogue-images/Al Fakher Crown Bar 50K.jpg",
        "variants": [
            "Al Fakher"
        ],
        "flavors": [],
        "description": "Al Fakher 50K — call to confirm availability, price and flavours.",
        "availability": "Call to confirm availability",
        "cardTypeLabel": "PREFILLED POD KIT"
    },
    {
        "name": "Vaporesso Dojo Blast 10K",
        "category": "Prefilled Pod Kits",
        "brand": "Vaporesso (Dojo)",
        "price": "Enquire for price",
        "image": "catalogue-images/Vaporesso Dojo Blast 10K.jpg",
        "variants": [
            "Vaporesso (Dojo)",
            "Vaporesso Dojo Blast 10K Prefilled Pod Vape Kit",
            "20mg"
        ],
        "flavors": [],
        "description": "Vaporesso Dojo Blast 10K prefilled pod vape kit, 20mg. Call to check current flavours, price and stock.",
        "cardTypeLabel": "PREFILLED POD KIT",
        "flavorNote": "28 flavours listed, including 5 dual-flavour pods; call to confirm the current selection"
    },
    {
        "name": "IVG 10K",
        "category": "Prefilled Pod Kits",
        "brand": "IVG",
        "price": "Enquire for price",
        "image": "catalogue-images/IVG Pro 12 10K pod kit box transparent png.jpg",
        "variants": [],
        "flavors": [],
        "description": "IVG 10K — call to confirm exact product details and availability.",
        "availability": "Call to confirm product and availability",
        "cardTypeLabel": "PREFILLED POD KIT"
    },
    {
        "name": "Vaporesso GTX Go 80 Vape Kit",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "£19.99",
        "image": "catalogue-images/Vaporesso GTX Go 80 kit.jpg",
        "variants": [
            "£19.99",
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso GTX Go 80 Vape Kit rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Vaporesso Luxe S Vape Kit",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "£36.99",
        "image": "catalogue-images/Vaporesso Luxe S kit.jpg",
        "variants": [
            "£36.99",
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso Luxe S Vape Kit rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "NeXlim 2",
        "category": "Reusable Vape Devices & Kits",
        "brand": "NeXlim",
        "price": "Enquire for price",
        "image": "catalogue-images/NeXlim 2 kit.jpg",
        "variants": [
            "NeXlim",
            "Double flavour, double lifespan"
        ],
        "flavors": [],
        "description": "NeXlim NeXlim 2 rechargeable vape kit. Double flavour, double lifespan",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Geek Vape iFC Kit",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Geek Vape",
        "price": "£24.99",
        "image": "catalogue-images/Geekvape iFC kit.jpg",
        "variants": [
            "£24.99",
            "Geek Vape"
        ],
        "flavors": [],
        "description": "Geek Vape iFC Kit rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Voopoo Drag X2",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Voopoo",
        "price": "Enquire for price",
        "image": "catalogue-images/Voopoo Drag X2 kit.jpg",
        "variants": [
            "Voopoo"
        ],
        "flavors": [],
        "description": "Voopoo Drag X2 rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Vaporesso Target 100",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "£44.99",
        "image": "catalogue-images/Vaporesso Target 100 kit.jpg",
        "variants": [
            "£44.99",
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso Target 100 rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Vaporesso Forz TX80",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "£39.99",
        "image": "catalogue-images/Vaporesso Forz TX80 kit.jpg",
        "variants": [
            "£39.99",
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso Forz TX80 rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Geek Vape Aegis X Vape Kit",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Geek Vape",
        "price": "Enquire for price",
        "image": "catalogue-images/Geekvape Aegis X kit.jpg",
        "variants": [
            "Geek Vape"
        ],
        "flavors": [],
        "description": "Geek Vape Aegis X Vape Kit rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Smok Mag Solo Kit",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Smok",
        "price": "£36.99",
        "image": "catalogue-images/Smok Mag Solo kit.jpg",
        "variants": [
            "£36.99",
            "Smok"
        ],
        "flavors": [],
        "description": "Smok Mag Solo Kit rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Smok X-Priv Kit",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Smok",
        "price": "£49.99",
        "image": "catalogue-images/Smok X-Priv kit.jpg",
        "variants": [
            "£49.99",
            "Smok"
        ],
        "flavors": [],
        "description": "Smok X-Priv Kit rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Geek Vape Obelisk 65 Vape Kit",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Geek Vape",
        "price": "Enquire for price",
        "image": "catalogue-images/Geekvape Obelisk 65 kit.jpg",
        "variants": [
            "Geek Vape"
        ],
        "flavors": [],
        "description": "Geek Vape Obelisk 65 Vape Kit rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Smok Mag V8",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Smok",
        "price": "Enquire for price",
        "image": "catalogue-images/Smok Mag V8 kit box transparent png.jpg",
        "variants": [
            "Smok"
        ],
        "flavors": [],
        "description": "Smok Mag V8 — call to confirm the current price.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Voopoo Drag X Pro",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Voopoo",
        "price": "£37.99",
        "image": "catalogue-images/Voopoo Drag X Pro kit.jpg",
        "variants": [
            "£37.99",
            "Voopoo"
        ],
        "flavors": [],
        "description": "Voopoo Drag X Pro rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Aspire Zelos 3",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Aspire",
        "price": "£49.99",
        "image": "catalogue-images/Aspire Zelos 3 kit.jpg",
        "variants": [
            "£49.99",
            "Aspire"
        ],
        "flavors": [],
        "description": "Aspire Zelos 3 rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "OXVA Xlim Pro",
        "category": "Reusable Vape Devices & Kits",
        "brand": "OXVA",
        "price": "Enquire for price",
        "image": "catalogue-images/OXVA Xlim Pro kit box transparent png.jpg",
        "variants": [
            "OXVA",
            "Xtreme Flavor"
        ],
        "flavors": [],
        "description": "OXVA Xlim Pro rechargeable vape kit. Xtreme Flavor",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "OXVA Xlim Pro 2",
        "category": "Reusable Vape Devices & Kits",
        "brand": "OXVA",
        "price": "Enquire for price",
        "image": "catalogue-images/OXVA Xlim Pro 2 kit.jpg",
        "variants": [
            "OXVA",
            "Xtreme Xperience"
        ],
        "flavors": [],
        "description": "OXVA Xlim Pro 2 rechargeable vape kit. Xtreme Xperience",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "OXVA Xlim 3",
        "category": "Reusable Vape Devices & Kits",
        "brand": "OXVA",
        "price": "Enquire for price",
        "image": "catalogue-images/OXVA Xlim 3.jpg",
        "variants": [
            "OXVA"
        ],
        "flavors": [],
        "description": "OXVA Xlim 3 rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Uwell Caliburn X Pod",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Uwell",
        "price": "£29.99",
        "image": "catalogue-images/Uwell Caliburn X kit box transparent png.jpg",
        "variants": [
            "£29.99",
            "Uwell"
        ],
        "flavors": [],
        "description": "Uwell Caliburn X Pod rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Uwell Caliburn (Koko Prime)",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Uwell",
        "price": "Enquire for price",
        "image": "catalogue-images/Uwell Caliburn Tenet Koko kit box transparent png.jpg",
        "variants": [
            "Uwell"
        ],
        "flavors": [],
        "description": "Uwell Caliburn (Koko Prime) rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Uwell Caliburn GK2",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Uwell",
        "price": "£29.99",
        "image": "catalogue-images/Uwell Caliburn GK2 kit.jpg",
        "variants": [
            "£29.99",
            "Uwell"
        ],
        "flavors": [],
        "description": "Uwell Caliburn GK2 rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Uwell Caliburn AK3",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Uwell",
        "price": "£24.99",
        "image": "catalogue-images/Uwell Caliburn AK3 kit.jpg",
        "variants": [
            "£24.99",
            "Uwell"
        ],
        "flavors": [],
        "description": "Uwell Caliburn AK3 rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Smok Nord X Kit",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Smok",
        "price": "£33.99",
        "image": "catalogue-images/Smok Nord X kit.jpg",
        "variants": [
            "£33.99",
            "Smok"
        ],
        "flavors": [],
        "description": "Smok Nord X Kit rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Smok Novo 4 Kit",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Smok",
        "price": "Enquire for price",
        "image": "catalogue-images/Smok Novo 4 kit.jpg",
        "variants": [
            "Smok"
        ],
        "flavors": [],
        "description": "Smok Novo 4 Kit rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Vaporesso Xros Nano",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "Enquire for price",
        "image": "catalogue-images/Vaporesso Xros Nano (Original.jpg",
        "variants": [
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso Xros Nano rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Aspire BP60 Vape Kit",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Aspire",
        "price": "£24.99",
        "image": "catalogue-images/Aspire BP60 kit.jpg",
        "variants": [
            "£24.99",
            "Aspire"
        ],
        "flavors": [],
        "description": "Aspire BP60 Vape Kit rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Eleaf iJust P48 Vape Kit",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Eleaf",
        "price": "Enquire for price",
        "image": "catalogue-images/Eleaf iJust P48 kit.jpg",
        "variants": [
            "Eleaf"
        ],
        "flavors": [],
        "description": "Eleaf iJust P48 Vape Kit — call to confirm the current price.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Vaporesso Luxe X2",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "Enquire for price",
        "image": "catalogue-images/Vaporesso Luxe X2 kit.jpg",
        "variants": [
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso Luxe X2 rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Vaporesso Luxe X Pro",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "Enquire for price",
        "image": "catalogue-images/Vaporesso Luxe X Pro kit.jpg",
        "variants": [
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso Luxe X Pro rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Vaporesso Xros Pro 2",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "Enquire for price",
        "image": "catalogue-images/Vaporesso Xros Pro 2 kit.jpg",
        "variants": [
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso Xros Pro 2 rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Vaporesso Xros 6 Nano",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "Enquire for price",
        "image": "catalogue-images/Vaporesso Xros 6 Nano kit.jpg",
        "variants": [
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso Xros 6 Nano rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Vaporesso Xros Pro",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "Enquire for price",
        "image": "catalogue-images/Vaporesso Xros Pro kit box transparent png.jpg",
        "variants": [
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso Xros Pro rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Vaporesso Xros 6",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "Enquire for price",
        "image": "catalogue-images/Vaporesso Xros 6 kit.jpg",
        "variants": [
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso Xros 6 rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Vaporesso Xros 5",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "Enquire for price",
        "image": "catalogue-images/Vaporesso Xros 5 kit.jpg",
        "variants": [
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso Xros 5 rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "Vaporesso Xros 4",
        "category": "Reusable Vape Devices & Kits",
        "brand": "Vaporesso",
        "price": "Enquire for price",
        "image": "catalogue-images/Vaporesso Xros 4 kit box transparent png.jpg",
        "variants": [
            "Vaporesso"
        ],
        "flavors": [],
        "description": "Vaporesso Xros 4 rechargeable vape kit.",
        "cardTypeLabel": "STARTER KIT"
    },
    {
        "name": "IVG Pro Nic Salts",
        "category": "E-Liquids",
        "brand": "IVG",
        "price": "Enquire for price",
        "image": "catalogue-images/IVG Pro nic salt 10ml.jpg",
        "variants": [
            "IVG",
            "10ml, 10mg/20mg nic salt"
        ],
        "flavors": [
            "Mr Blue",
            "Blue Razz GB",
            "Cola GB",
            "Fizzy Cherry",
            "Pineapple Ice",
            "Lemon Fizz",
            "Classic Menthol",
            "Fresh Mint",
            "Gum Mint",
            "Blue Sour Raspberry",
            "Purple Lemonade",
            "Juicy Apple",
            "Blue Raspberry Ice",
            "Hub Blast",
            "Red Freeze",
            "Spearmint +more"
        ],
        "description": "IVG Pro Nic Salts — 10ml, 10mg/20mg nic salt. Extensive flavour range available in store.",
        "bottleSize": "10ml"
    },
    {
        "name": "PIXL Nic Salts",
        "category": "E-Liquids",
        "brand": "PIXL",
        "price": "Enquire for price",
        "image": "catalogue-images/PIXL nic salt 10ml.jpg",
        "variants": [
            "PIXL",
            "10ml, 10mg/20mg nic salt"
        ],
        "flavors": [
            "Cherry Ice",
            "Oasis",
            "Juicy Peach",
            "Blue Razz Cherry",
            "Blue Sour Raspberry",
            "Strawberry Raspberry Cherry",
            "Double Apple",
            "Mr Blue",
            "Blackcurrant Menthol",
            "Blue Razz Lemonade",
            "Watermelon Raspberry"
        ],
        "description": "PIXL Nic Salts — 10ml, 10mg/20mg nic salt. Extensive flavour range available in store.",
        "bottleSize": "10ml"
    },
    {
        "name": "Big Bar Salts",
        "category": "E-Liquids",
        "brand": "Big Bar",
        "price": "Enquire for price",
        "image": "catalogue-images/Big Bar nic salt 10ml.jpg",
        "variants": [
            "Big Bar",
            "10ml, 10mg nic salt"
        ],
        "flavors": [
            "Mr Blue",
            "Watermelon Raspberry",
            "Mango Ice"
        ],
        "description": "Big Bar Salts — 10ml, 10mg nic salt. Extensive flavour range available in store.",
        "bottleSize": "10ml"
    },
    {
        "name": "OXVA Passion Nic Salts",
        "category": "E-Liquids",
        "brand": "OXVA",
        "price": "Enquire for price",
        "image": "catalogue-images/OXVA Passion nic salt 10ml.jpg",
        "variants": [
            "OXVA",
            "10ml, 10mg nic salt"
        ],
        "flavors": [
            "Rinbo",
            "Lychee Ice",
            "Juicy Peach",
            "Spearmint",
            "Hub BBQ",
            "Strawberry Twist"
        ],
        "description": "OXVA Passion Nic Salts — 10ml, 10mg nic salt. Extensive flavour range available in store.",
        "bottleSize": "10ml"
    },
    {
        "name": "Elux / Elux Legend Nic Salts",
        "category": "E-Liquids",
        "brand": "Elux",
        "price": "Enquire for price",
        "image": "catalogue-images/Elux Legend mr blue nic salt 10ml box transparent png.jpg",
        "variants": [
            "Elux",
            "10ml, 10mg/20mg nic salt"
        ],
        "flavors": [
            "Menthol",
            "Grape Berry",
            "Lemon & Lime",
            "Strawberry Raspberry Cherry",
            "Blackberry Ice",
            "Apple Peach",
            "Blue Razz Gummy",
            "Blueberry Cherry Cranberry",
            "Blue Razz Cherry",
            "Juicy Peach",
            "Lemon Peach Passionfruit",
            "Blueberry Sour Raspberry",
            "Kiwi Passionfruit Guava",
            "Banana",
            "Pineapple",
            "Watermelon",
            "Triple Mango"
        ],
        "description": "Elux / Elux Legend Nic Salts — 10ml, 10mg/20mg nic salt. Extensive flavour range available in store.",
        "bottleSize": "10ml"
    },
    {
        "name": "Bar Juice 5000 Refillable E-Liquid",
        "category": "E-Liquids",
        "brand": "Bar Juice",
        "price": "Enquire for price",
        "image": "catalogue-images/Bar Juice 5000 Fresh Mint 10ml box transparent png.jpg",
        "variants": [
            "Bar Juice",
            "10ml, mostly 20mg nic salt"
        ],
        "flavors": [
            "Triple Mango",
            "Cream Tobacco",
            "Strawberry Kiwi",
            "Watermelon Strawberry Kiwi",
            "Strawberry Ice",
            "Fizzy Cherry",
            "Pink Bubba",
            "Grape Gummy Bear",
            "Blueberry Sour Raspberry",
            "Blue Bubba",
            "Menthol",
            "Fresh Menthol Mojito",
            "Kiwi Passionfruit Guava",
            "Blue Razz Lemonade",
            "Blueberry Watermelon",
            "Butter Mints",
            "Apple Peach",
            "Fresh Mint",
            "Sour Rainbow",
            "Pineapple Ice",
            "Grape"
        ],
        "description": "Bar Juice 5000 Refillable E-Liquid — 10ml, mostly 20mg nic salt. Extensive flavour range available in store.",
        "bottleSize": "10ml"
    },
    {
        "name": "ELFLIQ Nic Salts",
        "category": "E-Liquids",
        "brand": "Elf Bar",
        "price": "Enquire for price",
        "image": "catalogue-images/Elf Bar Elfliq 10ml box transparent png.jpg",
        "variants": [
            "Elf Bar",
            "10ml, 20mg/mL nic salt (50/50)"
        ],
        "flavors": [
            "Sour Lemon",
            "Grape Berry",
            "Spearmint",
            "Peace Mint",
            "Blueberry",
            "Blue Razz Lemonade",
            "Blackcurrant Aniseed",
            "Pink Grapefruit",
            "Cherry Cola",
            "Grape",
            "Strawberry Raspberry Cherry Ice",
            "Strawberry Ice Cream",
            "Apple Peach",
            "Kiwi Passion Fruit Guava",
            "Pineapple Mango Orange",
            "Watermelon",
            "Rhubarb Snoow",
            "Elf Bull Ice"
        ],
        "description": "ELFLIQ Nic Salts — 10ml, 20mg/mL nic salt (50/50). Extensive flavour range available in store.",
        "bottleSize": "10ml"
    },
    {
        "name": "Pod Salt (Core / Nexus / Reds / Yogi / Marshmallow)",
        "category": "E-Liquids",
        "brand": "Pod Salt",
        "price": "Enquire for price",
        "image": "catalogue-images/Pod Salt Core Blue Berg 10ml box transparent png.jpg",
        "variants": [
            "Pod Salt",
            "10ml, nicotine varies 11–20mg (1.1–2%)"
        ],
        "flavors": [
            "Strawberry",
            "Blackcurrant Menthol",
            "Pineapple Passion Lime",
            "Strawberry Marshmallow",
            "Pineapple Ice",
            "Strawberry Kiwi Ice",
            "Blue Razzle Ice",
            "Cherry Ice",
            "Ice Menthol",
            "Watermelon Breeze",
            "Mango Ice",
            "Lychee Ice",
            "Apple",
            "Liquor Tobacco",
            "White Grape Cucumber Apple",
            "Cola With Lime",
            "Summer Syrup",
            "Lemon Lime",
            "Peanut Butter Banana Granola",
            "Vanilla"
        ],
        "description": "Pod Salt (Core / Nexus / Reds / Yogi / Marshmallow) — 10ml, nicotine varies 11–20mg (1.1–2%). Extensive flavour range available in store.",
        "bottleSize": "10ml"
    },
    {
        "name": "SKE Nic Salt",
        "category": "E-Liquids",
        "brand": "SKE",
        "price": "Enquire for price",
        "image": "catalogue-images/SKE Crystal CL6000.jpg",
        "variants": [
            "SKE",
            "10ml, 20mg nic salt"
        ],
        "flavors": [
            "Pink Lemonade"
        ],
        "description": "SKE Nic Salt — 10ml, 20mg nic salt. Extensive flavour range available in store.",
        "bottleSize": "10ml"
    },
    {
        "name": "100ml Shortfill E-Liquids",
        "category": "E-Liquids",
        "brand": "Mixed (Vapour Life, Heaven Haze, Ohm Boy, Serious, and others)",
        "price": "Enquire for price",
        "image": "catalogue-images/DK Fruits 100ml shortfill bottle transparent png.jpg",
        "variants": [
            "Mixed (Vapour Life, Heaven Haze, Ohm Boy, Serious, and others)",
            "100ml bottle, 0mg (add nic shot separately)"
        ],
        "flavors": [
            "Assorted flavours — see shelf for current range"
        ],
        "description": "100ml Shortfill E-Liquids — 100ml bottle, 0mg (add nic shot separately). Extensive flavour range available in store.",
        "bottleSize": "100ml"
    },
    {
        "name": "Pablo Nicotine Pouches",
        "category": "Nicotine Pouches",
        "brand": "Pablo",
        "price": "Enquire for price",
        "image": "catalogue-images/Pablo nicotine pouches.jpg",
        "variants": [
            "Pablo",
            "Strong/extra-strong nicotine pouches (Exclusive & Gold Edition ranges)"
        ],
        "flavors": [
            "Passion Fruit Plus",
            "Strawberry Watermelon",
            "Dark Fist",
            "Purple Grape +more"
        ],
        "description": "Strong or extra-strong nicotine pouches (Exclusive and Gold Edition ranges).",
        "strength": "Varies by edition; check pack",
        "detailNote": "The pictured Gold Edition pack shows 17mg per pouch; other editions may differ."
    },
    {
        "name": "Cuba Nicotine Pouches",
        "category": "Nicotine Pouches",
        "brand": "Cuba",
        "price": "Enquire for price",
        "image": "catalogue-images/Cuba nicotine pouches.jpg",
        "variants": [
            "Cuba",
            "Extra-strong nicotine pouches"
        ],
        "flavors": [],
        "description": "Extra-strong nicotine pouches.",
        "strength": "Extra strong; exact mg not confirmed"
    },
    {
        "name": "XQS Nicotine Pouches",
        "category": "Nicotine Pouches",
        "brand": "XQS",
        "price": "Enquire for price",
        "image": "catalogue-images/XQS nicotine pouches Tropical.jpg",
        "variants": [
            "XQS",
            "Nicotine pouches"
        ],
        "flavors": [
            "Tropical"
        ],
        "description": "Nicotine pouches.",
        "strength": "10mg per pouch"
    },
    {
        "name": "Mynt Nicotine Pouches",
        "category": "Nicotine Pouches",
        "brand": "Mynt",
        "price": "Enquire for price",
        "image": "catalogue-images/Mynt nicotine pouches Mango.jpg",
        "variants": [
            "Mynt",
            "Nicotine pouches"
        ],
        "flavors": [
            "Mango"
        ],
        "description": "Nicotine pouches.",
        "strength": "15mg per pouch"
    },
    {
        "name": "Nordic Spirit Nicotine Pouches",
        "category": "Nicotine Pouches",
        "brand": "Nordic Spirit",
        "price": "Enquire for price",
        "image": "catalogue-images/Nordic Spirit (JTI).webp",
        "variants": [
            "Nordic Spirit",
            "Moist nicotine pouches",
            "Frosty Mint"
        ],
        "flavors": [
            "Frosty Mint"
        ],
        "description": "Nordic Spirit Frosty Mint moist nicotine pouches. Check the pack for strength details.",
        "cardTypeLabel": "NICOTINE POUCHES",
        "flavorNote": "Frosty Mint",
        "strength": "Strength variant not visible; check pack"
    },
    {
        "name": "IVG Smart Max Fizzy Cherry Replacement Pod",
        "category": "Replacement Pods",
        "brand": "IVG",
        "price": "Enquire for price",
        "image": "catalogue-images/Pro Fizzy Cherry Smart Pod.jpg",
        "variants": [
            "IVG Smart Max replacement refill",
            "2ml prefilled pod + 10ml refill container",
            "10mg/ml or 20mg/ml nicotine salt"
        ],
        "models": [],
        "flavors": [
            "Fizzy Cherry"
        ],
        "description": "Replacement pod and refill container for the reusable IVG Smart Max device. Call to confirm the available strength and current stock.",
        "cardTypeLabel": "REPLACEMENT POD",
        "flavorNote": "Fizzy Cherry",
        "strength": "10mg/ml or 20mg/ml; confirm exact pack",
        "strengthOptions": [
            "10mg/ml",
            "20mg/ml"
        ],
        "availability": "Call to confirm strength and stock"
    },
    {
        "name": "IVG Pro Strawberry Raspberry Cherry Pod",
        "category": "Replacement Pods",
        "brand": "IVG",
        "image": "catalogue-images/IVG Smart Max Strawberry Raspberry Cherry Replacement Pod.jpg",
        "variants": [
            "IVG Pro pod",
            "Strawberry Raspberry Cherry",
            "10mg nicotine"
        ],
        "flavors": [
            "Strawberry Raspberry Cherry"
        ],
        "description": "IVG Pro pod in Strawberry Raspberry Cherry flavour. Call to confirm strength and current stock.",
        "cardTypeLabel": "REPLACEMENT POD",
        "flavorNote": "Strawberry Raspberry Cherry",
        "strength": "10mg"
    },
    {
        "name": "Vaporesso XROS Series 0.6Ω Mesh Pod (4 Pack)",
        "category": "Replacement Pods",
        "brand": "Vaporesso",
        "image": "catalogue-images/Vaporesso XROS 0.6 Ohm Mesh Replacement Pods 4 Pack.jpg",
        "variants": [
            "XROS Series compatible",
            "0.6Ω mesh",
            "2ml",
            "Pack of 4"
        ],
        "flavors": [],
        "description": "Pack of four Vaporesso XROS Series 0.6Ω mesh replacement pods. Call to confirm compatibility and current stock.",
        "cardTypeLabel": "REPLACEMENT POD",
        "availability": "Call to confirm compatibility and stock"
    },
    {
        "name": "Al Fakher Crown Bar Hypermax Prime Gum Mint Pod",
        "category": "Replacement Pods",
        "brand": "Al Fakher",
        "image": "catalogue-images/Al Fakher Crown Bar Hypermax Prime Gum Mint Replacement Pod.jpg",
        "variants": [
            "Crown Bar Hypermax Prime",
            "Gum Mint",
            "50K"
        ],
        "flavors": [
            "Gum Mint"
        ],
        "description": "Al Fakher Crown Bar Hypermax Prime pod in Gum Mint flavour. Call to confirm device compatibility and current stock.",
        "cardTypeLabel": "REPLACEMENT POD",
        "flavorNote": "Gum Mint"
    },
    {
        "name": "Hayati Pro Max+ Blue Razz GB Pod",
        "category": "Replacement Pods",
        "brand": "Hayati",
        "image": "catalogue-images/Hayati Pro Max Plus Blue Razz GB Replacement Pod.jpg",
        "variants": [
            "Pro Max+",
            "Blue Razz GB",
            "6000 puffs"
        ],
        "flavors": [
            "Blue Razz GB"
        ],
        "description": "Hayati Pro Max+ pod in Blue Razz GB flavour. Call to confirm device compatibility and current stock.",
        "cardTypeLabel": "REPLACEMENT POD",
        "flavorNote": "Blue Razz GB"
    },
    {
        "name": "SKE 600 Pro Lemon & Lime Pod",
        "category": "Replacement Pods",
        "brand": "SKE",
        "image": "catalogue-images/SKE 600 Pro Lemon Lime Replacement Pod.jpg",
        "variants": [
            "600 Pro",
            "Lemon & Lime",
            "600 puffs"
        ],
        "flavors": [
            "Lemon & Lime"
        ],
        "description": "SKE 600 Pro pod in Lemon & Lime flavour. Call to confirm device compatibility and current stock.",
        "cardTypeLabel": "REPLACEMENT POD",
        "flavorNote": "Lemon & Lime"
    },
    {
        "name": "Elf Bar Pineapple Ice Prefilled Pod",
        "category": "Replacement Pods",
        "brand": "Elf Bar",
        "image": "catalogue-images/Elf Bar Pineapple Ice Replacement Pod.jpg",
        "variants": [
            "Elf Bar 600 compatible",
            "Pineapple Ice",
            "Pack of 2"
        ],
        "flavors": [
            "Pineapple Ice"
        ],
        "description": "Pack of two Elf Bar prefilled pods in Pineapple Ice flavour, compatible with Elf Bar 600 devices. Call to confirm current stock.",
        "cardTypeLabel": "REPLACEMENT POD",
        "flavorNote": "Pineapple Ice"
    }
];

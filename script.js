
// ==========================================
// 1. PRODUCT DATA - 270 PRODUCTS
// ==========================================

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1499,
        rating: "⭐ 4.5",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 2499,
        rating: "⭐ 4.4",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "Fashion",
        price: 1999,
        rating: "⭐ 4.6",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Women's Handbag",
        category: "Accessories",
        price: 1299,
        rating: "⭐ 4.3",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 5,
        name: "Sunglasses",
        category: "Accessories",
        price: 799,
        rating: "⭐ 4.2",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 6,
        name: "Casual T-Shirt",
        category: "Fashion",
        price: 599,
        rating: "⭐ 4.4",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 7,
        name: "Table Lamp",
        category: "Home",
        price: 999,
        rating: "⭐ 4.5",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
    },
    {
        id: 8,
        name: "Coffee Mug Set",
        category: "Home",
        price: 499,
        rating: "⭐ 4.3",
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500"
    },
    {
        id: 9,
        name: "Face Care Kit",
        category: "Beauty",
        price: 899,
        rating: "⭐ 4.5",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500"
    },
    {
        id: 10,
        name: "Yoga Mat",
        category: "Sports",
        price: 699,
        rating: "⭐ 4.4",
        image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500"
    },
    {
        id: 11,
        name: "Classic Book",
        category: "Books",
        price: 399,
        rating: "⭐ 4.6",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500"
    },
    {
        id: 12,
        name: "Teddy Bear",
        category: "Toys",
        price: 599,
        rating: "⭐ 4.5",
        image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=500"
    },
    {
        id: 13,
        name: "Fresh Grocery Basket",
        category: "Grocery",
        price: 499,
        rating: "⭐ 4.3",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500"
    }
];

// Additional product catalog.
// Format: [product name, price, image URL]

const extraProducts = {
       

Electronics: [
    ["Wireless Headphones", 1499, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"],
    ["Smart Watch", 2499, "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"],
    ["Bluetooth Speaker", 1299, "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"],
    ["Digital Camera", 15999, "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"],
    ["Laptop", 45999, "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"],
    ["Gaming Headset", 1999, "https://images.unsplash.com/photo-1599669454699-248893623440?w=500"],
    ["Mechanical Keyboard", 2499, "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"],
    ["Wireless Mouse", 599, "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"],
    ["Tablet", 12999, "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500"],
    ["Smartphone", 18999, "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"],
    ["DSLR Camera", 28999, "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500"],
    ["Smart Television", 25999, "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500"],
    ["Wireless Earbuds", 1799, "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500"],
    ["Power Bank", 999, "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500"],
    ["Computer Monitor", 11999, "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500"],
    ["Studio Microphone", 1499, "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500"],
    ["Gaming Controller", 2499, "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=500"],
    ["VR Headset", 18999, "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=500"],
    ["Inkjet Printer", 6999, "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500"],
    ["External Hard Drive", 4999, "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=500"],
    ["Smart Home Speaker", 3499, "https://images.unsplash.com/photo-1543512214-318c7553f230?w=500"],
    ["Fitness Tracker", 1999, "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500"],
    ["Mini Projector", 9999, "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=500"],
    ["Laptop Stand", 799, "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500"],
    ["USB Hub", 499, "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500"],
    ["Webcam", 1299, "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=500"],
    ["Portable Bluetooth Speaker", 999, "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500"],
    ["Smartphone Tripod", 699, "https://images.unsplash.com/photo-1612444530582-fc66183b16f7?w=500"],
    ["Wireless Charging Pad", 899, "https://images.unsplash.com/photo-1591290619762-c588c7c9a9e1?w=500"],
    ["Gaming Laptop", 62999, "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500"]
],

    Fashion: [
        ["Men's Casual Shirt",999,"https://images.unsplash.com/photo-1596755094514-f87e34085b2c"],
        ["Women's Summer Dress",1499,"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446"],
        ["Men's Denim Jeans",1299,"https://images.unsplash.com/photo-1542272604-787c3835535d"],
        ["Women's Jeans",1399,"https://images.unsplash.com/photo-1541099649105-f69ad21f3246"],
        ["Hooded Sweatshirt",1199,"https://images.unsplash.com/photo-1556821840-3a63f95609a7"],
        ["Men's Formal Suit",3999,"https://images.unsplash.com/photo-1591047139829-d91aecb6caea"],
        ["Women's Kurti",899,"https://images.unsplash.com/photo-1583391733956-6c78276477e7"],
        ["Winter Jacket",2499,"https://images.unsplash.com/photo-1544923246-77307dd654cb"],
        ["Men's Sports T-Shirt",699,"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"],
        ["Women's Top",799,"https://images.unsplash.com/photo-1551163943-3f6a855d1153"],
        ["Cotton Saree",1999,"https://images.unsplash.com/photo-1610030469983-98e550d6193c"],
        ["Men's Kurta",1099,"https://images.unsplash.com/photo-1617137968427-85924c800a22"],
        ["Women's Leggings",499,"https://images.unsplash.com/photo-1506629905607-d9a4b2a5a6e7"],
        ["Denim Jacket",1899,"https://images.unsplash.com/photo-1576995853123-5a10305d93c0"],
        ["Men's Shorts",599,"https://images.unsplash.com/photo-1591195853828-11db59a44f6b"],
        ["Women's Skirt",899,"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa"],
        ["Casual Sneakers",1799,"https://images.unsplash.com/photo-1549298916-b41d501d3772"],
        ["Men's Loafers",1599,"https://images.unsplash.com/photo-1531310197839-ccf54634509e"],
        ["Women's Heels",1299,"https://images.unsplash.com/photo-1543163521-1bf539c55dd2"],
        ["Ankle Boots",2199,"https://images.unsplash.com/photo-1608256246200-53e635b5b65f"],
        ["Men's Tracksuit",1899,"https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3"],
        ["Women's Hoodie",1199,"https://images.unsplash.com/photo-1578681994506-b8f463449011"],
        ["Printed Shirt",899,"https://images.unsplash.com/photo-1603252109303-2751441dd157"],
        ["Floral Maxi Dress",1699,"https://images.unsplash.com/photo-1496747611176-843222e1e57c"],
        ["Men's Polo T-Shirt",799,"https://images.unsplash.com/photo-1625910513413-5fc8b7f5c6e2"],
        ["Women's Cardigan",1399,"https://images.unsplash.com/photo-1434389677669-e08b4cac3105"],
        ["Formal Trousers",1199,"https://images.unsplash.com/photo-1473966968600-fa801b869a1a"],
        ["Ethnic Wear Set",2299,"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb"]
    ],

    Accessories: [
        ["Leather Wallet",699,"https://images.unsplash.com/photo-1627123424574-724758594e93"],
        ["Classic Wrist Watch",1899,"https://images.unsplash.com/photo-1524805444758-089113d48a6d"],
        ["Handbag",1499,"https://images.unsplash.com/photo-1584917865442-de89df76afd3"],
        ["Travel Backpack",1299,"https://images.unsplash.com/photo-1553062407-98eeb64c6a62"],
        ["Leather Belt",499,"https://images.unsplash.com/photo-1624222247344-550fb8a7f7a4"],
        ["Fashion Sunglasses",899,"https://images.unsplash.com/photo-1511499767150-a48a237f0083"],
        ["Gold Pendant Necklace",1199,"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f"],
        ["Pearl Earrings",599,"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908"],
        ["Charm Bracelet",799,"https://images.unsplash.com/photo-1611591437281-460bfbe1220a"],
        ["Silver Ring",699,"https://images.unsplash.com/photo-1605100804763-247f67b3557e"],
        ["Hair Clips Set",199,"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"],
        ["Silk Scarf",499,"https://images.unsplash.com/photo-1601924994987-69e26d50dc26"],
        ["Baseball Cap",399,"https://images.unsplash.com/photo-1588850561407-ed78c282e89b"],
        ["Beanie Cap",349,"https://images.unsplash.com/photo-1576871337622-98d48d1cf531"],
        ["Travel Duffel Bag",1599,"https://images.unsplash.com/photo-1553062407-98eeb64c6a62"],
        ["Laptop Bag",1199,"https://images.unsplash.com/photo-1553062407-98eeb64c6a62"],
        ["Card Holder",299,"https://images.unsplash.com/photo-1627123424574-724758594e93"],
        ["Analog Watch",2299,"https://images.unsplash.com/photo-1523275335684-37898b6baf30"],
        ["Sports Watch",1799,"https://images.unsplash.com/photo-1523275335684-37898b6baf30"],
        ["Makeup Pouch",399,"https://images.unsplash.com/photo-1596462502278-27bfdc403348"],
        ["Jewellery Box",899,"https://images.unsplash.com/photo-1617038220319-276d3cfab638"],
        ["Leather Gloves",799,"https://images.unsplash.com/photo-1511499767150-a48a237f0083"],
        ["Umbrella",499,"https://images.unsplash.com/photo-1534274988757-a28bf1a57c17"],
        ["Keychain Set",199,"https://images.unsplash.com/photo-1606760227091-3dd870d97f1d"],
        ["Travel Neck Pillow",599,"https://images.unsplash.com/photo-1504150558240-0ef9e9c4b2a8"],
        ["Leather Bracelet",449,"https://images.unsplash.com/photo-1611591437281-460bfbe1220a"],
        ["Fashion Anklet",299,"https://images.unsplash.com/photo-1611652022419-a9419f74343d"],
        ["Premium Tote Bag",999,"https://images.unsplash.com/photo-1590874103328-eac38a683ce7"]
    ],

    Home: [
        ["Decorative Wall Clock",899,"https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c"],
        ["Ceramic Flower Vase",599,"https://images.unsplash.com/photo-1578500494198-246f612d3b3d"],
        ["Decorative Cushion Set",799,"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2"],
        ["Soft Bed Sheet",1299,"https://images.unsplash.com/photo-1631049307264-da0ec9d70304"],
        ["Table Flower Pot",399,"https://images.unsplash.com/photo-1485955900006-10f4d324d411"],
        ["Kitchen Storage Jars",699,"https://images.unsplash.com/photo-1603199506016-b9a594b593c0"],
        ["Dinner Plate Set",999,"https://images.unsplash.com/photo-1603199506016-b9a594b593c0"],
        ["Decorative Wall Art",1199,"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5"],
        ["Floor Rug",1599,"https://images.unsplash.com/photo-1600166898405-da9535204843"],
        ["Curtain Pair",899,"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace"],
        ["Laundry Basket",499,"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6"],
        ["Storage Organizer",599,"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"],
        ["Wooden Photo Frame",349,"https://images.unsplash.com/photo-1513519245088-0e12902e5a38"],
        ["LED Decorative Lights",499,"https://images.unsplash.com/photo-1513506003901-1e6a229e2d15"],
        ["Scented Candle Set",399,"https://images.unsplash.com/photo-1603006905003-be475563bc59"],
        ["Wall Mirror",1499,"https://images.unsplash.com/photo-1618220179428-22790b461013"],
        ["Kitchen Knife Set",899,"https://images.unsplash.com/photo-1593618998160-e34014e67546"],
        ["Non-Stick Cookware",1999,"https://images.unsplash.com/photo-1584990347449-a9b0e5e6b6b8"],
        ["Water Bottle Set",499,"https://images.unsplash.com/photo-1602143407151-7111542de6e8"],
        ["Bathroom Accessories Set",799,"https://images.unsplash.com/photo-1620626011761-996317b8d101"],
        ["Door Mat",299,"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"],
        ["Decorative Table Lamp",1099,"https://images.unsplash.com/photo-1507473885765-e6ed057f782c"],
        ["Wooden Serving Tray",549,"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9"],
        ["Glass Water Jug",399,"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d"],
        ["Blanket",1199,"https://images.unsplash.com/photo-1600369671236-e74521d4b6ad"],
        ["Bookshelf Organizer",1799,"https://images.unsplash.com/photo-1594620302200-9a762244a156"],
        ["Artificial Plant",499,"https://images.unsplash.com/photo-1497250681960-ef046c08a56e"],
        ["Kitchen Apron",349,"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea"]
    ],

    Beauty: [
        ["Face Wash",299,"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8"],
        ["Moisturizing Cream",399,"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b"],
        ["Sunscreen SPF 50",449,"https://images.unsplash.com/photo-1556228720-195a672e8a03"],
        ["Lipstick Set",599,"https://images.unsplash.com/photo-1586495777744-4413f21062fa"],
        ["Mascara",349,"https://images.unsplash.com/photo-1631214524020-3c1b2e9f3f10"],
        ["Makeup Brush Set",499,"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"],
        ["Perfume for Women",999,"https://images.unsplash.com/photo-1541643600914-78b084683601"],
        ["Perfume for Men",1199,"https://images.unsplash.com/photo-1594035910387-fea47794261f"],
        ["Body Lotion",349,"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19"],
        ["Shampoo",299,"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b"],
        ["Hair Conditioner",329,"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b"],
        ["Hair Serum",399,"https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388"],
        ["Face Serum",549,"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b"],
        ["Eye Cream",499,"https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a"],
        ["Compact Powder",299,"https://images.unsplash.com/photo-1596462502278-27bfdc403348"],
        ["Foundation",699,"https://images.unsplash.com/photo-1631214524020-3c1b2e9f3f10"],
        ["Nail Polish Set",249,"https://images.unsplash.com/photo-1604654894610-df63bc536371"],
        ["Makeup Remover",299,"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8"],
        ["Sheet Face Masks",199,"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881"],
        ["Lip Balm",149,"https://images.unsplash.com/photo-1586495777744-4413f21062fa"],
        ["Bath Soap Set",249,"https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec"],
        ["Body Scrub",349,"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19"],
        ["Hair Brush",199,"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"],
        ["Hair Dryer Brush",1499,"https://images.unsplash.com/photo-1522338140262-f46f5913618a"],
        ["Makeup Organizer",599,"https://images.unsplash.com/photo-1596462502278-27bfdc403348"],
        ["Kajal Eyeliner",199,"https://images.unsplash.com/photo-1631214524020-3c1b2e9f3f10"],
        ["Highlighter Palette",499,"https://images.unsplash.com/photo-1596462502278-27bfdc403348"],
        ["Aloe Vera Gel",199,"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b"],
        ["Beauty Gift Box",899,"https://images.unsplash.com/photo-1596462502278-27bfdc403348"]
    ],

    Sports: [
        ["Football",799,"https://images.unsplash.com/photo-1574629810360-7efbbe195018"],
        ["Basketball",899,"https://images.unsplash.com/photo-1546519638-68e109498ffc"],
        ["Cricket Bat",1499,"https://images.unsplash.com/photo-1531415074968-036ba1b575da"],
        ["Cricket Ball Set",499,"https://images.unsplash.com/photo-1624880357913-a8539238245b"],
        ["Badminton Racket",999,"https://images.unsplash.com/photo-1626224583764-f87db24ac4ea"],
        ["Tennis Racket",1799,"https://images.unsplash.com/photo-1617083934555-ac7c9b2b6e6d"],
        ["Volleyball",699,"https://images.unsplash.com/photo-1612872087720-bb876e2e67d1"],
        ["Skipping Rope",249,"https://images.unsplash.com/photo-1434596922112-19c563067271"],
        ["Gym Dumbbells",1299,"https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"],
        ["Resistance Bands",399,"https://images.unsplash.com/photo-1598289431512-b97b0917affc"],
        ["Gym Gloves",349,"https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"],
        ["Sports Water Bottle",299,"https://images.unsplash.com/photo-1602143407151-7111542de6e8"],
        ["Yoga Blocks",499,"https://images.unsplash.com/photo-1592432678016-e910b452f9a2"],
        ["Fitness Exercise Ball",799,"https://images.unsplash.com/photo-1518611012118-696072aa579a"],
        ["Running Shoes",1999,"https://images.unsplash.com/photo-1542291026-7eec264c27ff"],
        ["Sports Socks Pack",299,"https://images.unsplash.com/photo-1586350977771-b3b0abd50c82"],
        ["Cycling Helmet",1299,"https://images.unsplash.com/photo-1558618666-fcd25c85cd64"],
        ["Cycling Gloves",399,"https://images.unsplash.com/photo-1517649763962-0c623066013b"],
        ["Sports Backpack",1099,"https://images.unsplash.com/photo-1553062407-98eeb64c6a62"],
        ["Table Tennis Set",699,"https://images.unsplash.com/photo-1611251135345-18c56206b863"],
        ["Swimming Goggles",499,"https://images.unsplash.com/photo-1530549387789-4c1017266635"],
        ["Swimming Cap",199,"https://images.unsplash.com/photo-1530549387789-4c1017266635"],
        ["Boxing Gloves",1499,"https://images.unsplash.com/photo-1549719386-74dfcbf7dbed"],
        ["Punching Bag",2499,"https://images.unsplash.com/photo-1599058917212-d750089bc07e"],
        ["Sports Jersey",799,"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"],
        ["Ankle Support",349,"https://images.unsplash.com/photo-1518611012118-696072aa579a"],
        ["Foam Roller",699,"https://images.unsplash.com/photo-1599058945522-28d584b6f0ff"],
        ["Fitness Tracker",1999,"https://images.unsplash.com/photo-1557935728-e6d1eaabe558"],
        ["Sports Knee Support",399,"https://images.unsplash.com/photo-1518611012118-696072aa579a"]
    ],

    Books: [
        ["The Power of Positive Thinking",299,"https://images.unsplash.com/photo-1544947950-fa07a98d237f"],
        ["Rich Dad Poor Dad",399,"https://images.unsplash.com/photo-1512820790803-83ca734da794"],
        ["Atomic Habits",499,"https://images.unsplash.com/photo-1543002588-bfa74002ed7e"],
        ["The Alchemist",299,"https://images.unsplash.com/photo-1519682337058-a94d519337bc"],
        ["Think and Grow Rich",349,"https://images.unsplash.com/photo-1516979187457-637abb4f9353"],
        ["The Psychology of Money",399,"https://images.unsplash.com/photo-1517842645767-c639042777db"],
        ["Ikigai",299,"https://images.unsplash.com/photo-1512820790803-83ca734da794"],
        ["Deep Work",449,"https://images.unsplash.com/photo-1544947950-fa07a98d237f"],
        ["The 7 Habits of Highly Effective People",499,"https://images.unsplash.com/photo-1519682337058-a94d519337bc"],
        ["Wings of Fire",299,"https://images.unsplash.com/photo-1516979187457-637abb4f9353"],
        ["Harry Potter",599,"https://images.unsplash.com/photo-1507842217343-583bb7270b66"],
        ["The Great Gatsby",249,"https://images.unsplash.com/photo-1512820790803-83ca734da794"],
        ["Pride and Prejudice",299,"https://images.unsplash.com/photo-1543002588-bfa74002ed7e"],
        ["To Kill a Mockingbird",349,"https://images.unsplash.com/photo-1519682337058-a94d519337bc"],
        ["The Hobbit",399,"https://images.unsplash.com/photo-1507842217343-583bb7270b66"],
        ["The Secret",299,"https://images.unsplash.com/photo-1544947950-fa07a98d237f"],
        ["You Can Win",249,"https://images.unsplash.com/photo-1516979187457-637abb4f9353"],
        ["The Lean Startup",449,"https://images.unsplash.com/photo-1512820790803-83ca734da794"],
        ["Start With Why",399,"https://images.unsplash.com/photo-1519682337058-a94d519337bc"],
        ["The Intelligent Investor",599,"https://images.unsplash.com/photo-1543002588-bfa74002ed7e"],
        ["The 5 AM Club",349,"https://images.unsplash.com/photo-1517842645767-c639042777db"],
        ["Mindset",399,"https://images.unsplash.com/photo-1516979187457-637abb4f9353"],
        ["The Subtle Art of Not Giving a F*ck",399,"https://images.unsplash.com/photo-1544947950-fa07a98d237f"],
        ["The Monk Who Sold His Ferrari",299,"https://images.unsplash.com/photo-1512820790803-83ca734da794"],
        ["Sapiens",499,"https://images.unsplash.com/photo-1507842217343-583bb7270b66"],
        ["The Fault in Our Stars",299,"https://images.unsplash.com/photo-1519682337058-a94d519337bc"],
        ["The Diary of a Young Girl",249,"https://images.unsplash.com/photo-1543002588-bfa74002ed7e"],
        ["A Brief History of Time",449,"https://images.unsplash.com/photo-1517842645767-c639042777db"],
        ["The Book Thief",399,"https://images.unsplash.com/photo-1516979187457-637abb4f9353"]
    ],

    Toys: [
        ["Building Blocks Set",799,"https://images.unsplash.com/photo-1587654780291-39c9404d746b"],
        ["Toy Race Car",299,"https://images.unsplash.com/photo-1594787318286-3d835c1d207f"],
        ["Doll House",1499,"https://images.unsplash.com/photo-1599629954294-14df9ec8b6e8"],
        ["Toy Train Set",999,"https://images.unsplash.com/photo-1516627145497-ae6968895b74"],
        ["Remote Control Car",1299,"https://images.unsplash.com/photo-1594787318286-3d835c1d207f"],
        ["Puzzle Game",349,"https://images.unsplash.com/photo-1606503153255-59d8b8b82115"],
        ["Coloring Book Set",199,"https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0"],
        ["Toy Dinosaur",499,"https://images.unsplash.com/photo-1535338454770-8be927b5a00b"],
        ["Stuffed Bunny",449,"https://images.unsplash.com/photo-1559454403-b8fb88521f11"],
        ["Toy Kitchen Set",899,"https://images.unsplash.com/photo-1599629954294-14df9ec8b6e8"],
        ["Doctor Play Set",599,"https://images.unsplash.com/photo-1599629954294-14df9ec8b6e8"],
        ["Toy Guitar",699,"https://images.unsplash.com/photo-1510915361894-db8b60106cb1"],
        ["Musical Keyboard Toy",1199,"https://images.unsplash.com/photo-1520523839897-bd0b52f945a0"],
        ["Wooden Alphabet Blocks",399,"https://images.unsplash.com/photo-1587654780291-39c9404d746b"],
        ["Toy Airplane",349,"https://images.unsplash.com/photo-1474302770737-173ee21bab63"],
        ["Water Gun",249,"https://images.unsplash.com/photo-1560961911-ba7ef651a56c"],
        ["Kids Bowling Set",499,"https://images.unsplash.com/photo-1596464716127-f2a82984de30"],
        ["Toy Robot",999,"https://images.unsplash.com/photo-1485827404703-89b55fcc595e"],
        ["Magic Drawing Board",599,"https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0"],
        ["Kids Play Tent",1299,"https://images.unsplash.com/photo-1471286174890-9c112ffca5b4"],
        ["Toy Kitchen Accessories",399,"https://images.unsplash.com/photo-1599629954294-14df9ec8b6e8"],
        ["Board Game Set",699,"https://images.unsplash.com/photo-1606503153255-59d8b8b82115"],
        ["Toy Helicopter",549,"https://images.unsplash.com/photo-1474302770737-173ee21bab63"],
        ["Plush Panda",499,"https://images.unsplash.com/photo-1559454403-b8fb88521f11"],
        ["Kids Drum Set",1499,"https://images.unsplash.com/photo-1519892300165-cb5542fb47c7"],
        ["Toy Construction Set",899,"https://images.unsplash.com/photo-1587654780291-39c9404d746b"],
        ["Stacking Rings",299,"https://images.unsplash.com/photo-1516627145497-ae6968895b74"],
        ["Kids Play Ball Set",349,"https://images.unsplash.com/photo-1574629810360-7efbbe195018"]
    ],

    Grocery: [
        ["Fresh Apples",199,"https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6"],
        ["Fresh Bananas",60,"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e"],
        ["Fresh Oranges",99,"https://images.unsplash.com/photo-1547514701-42782101795e"],
        ["Fresh Strawberries",249,"https://images.unsplash.com/photo-1464965911861-746a04b4bca6"],
        ["Green Grapes",120,"https://images.unsplash.com/photo-1537640538966-79f369143f8f"],
        ["Fresh Tomatoes",40,"https://images.unsplash.com/photo-1546094096-0df4bcaaa337"],
        ["Fresh Carrots",50,"https://images.unsplash.com/photo-1445282768818-728615cc910a"],
        ["Green Broccoli",80,"https://images.unsplash.com/photo-1459411621453-7b03977f4bfc"],
        ["Fresh Potatoes",45,"https://images.unsplash.com/photo-1518977676601-b53f82aba655"],
        ["Fresh Onions",35,"https://images.unsplash.com/photo-1508747703725-719777637510"],
        ["Basmati Rice",299,"https://images.unsplash.com/photo-1586201375761-83865001e31c"],
        ["Wheat Flour",199,"https://images.unsplash.com/photo-1627485937980-221c88ac04f9"],
        ["Organic Sugar",59,"https://images.unsplash.com/photo-1581441363689-1f3c3c414635"],
        ["Cooking Oil",149,"https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5"],
        ["Organic Honey",249,"https://images.unsplash.com/photo-1587049352851-8d4e89133924"],
        ["Peanut Butter",199,"https://images.unsplash.com/photo-1589365278144-c9e705f843ba"],
        ["Breakfast Oats",129,"https://images.unsplash.com/photo-1517673132405-a56a62b18caf"],
        ["Corn Flakes",149,"https://images.unsplash.com/photo-1521483451569-e33803c0330c"],
        ["Mixed Dry Fruits",399,"https://images.unsplash.com/photo-1599599810694-b5b37304c041"],
        ["Almonds",349,"https://images.unsplash.com/photo-1508061253366-f7da158b6d46"],
        ["Cashew Nuts",299,"https://images.unsplash.com/photo-1536591375663-9a5a4a3f3b18"],
        ["Milk",60,"https://images.unsplash.com/photo-1563636619-e9143da7973b"],
        ["Cheese Slices",129,"https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d"],
        ["Butter",99,"https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d"],
        ["Yogurt Cup",40,"https://images.unsplash.com/photo-1488477181946-6428a0291777"],
        ["Orange Juice",99,"https://images.unsplash.com/photo-1600271886742-f049cd451bba"],
        ["Chocolate Cookies",89,"https://images.unsplash.com/photo-1499636136210-6f4ee915583e"],
        ["Potato Chips",40,"https://images.unsplash.com/photo-1566478989037-eec170784d0b"],
        ["Instant Noodles",50,"https://images.unsplash.com/photo-1569718212165-3a8278d5f624"]
    ]
};

// Convert the additional product lists into product objects.
// The first 13 products are already present above.

Object.entries(extraProducts).forEach(([category, items]) => {
    items.forEach(([name, price, image]) => {
        products.push({
            id: products.length + 1,
            name,
            category,
            price,
            rating: "⭐ 4.5",
            image: image + "?w=500"
        });
    });
});


// ==========================================
// 2. HTML ELEMENTS
// ==========================================

const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const categoryButtons = document.querySelectorAll(".category-btn");

const cartButton = document.getElementById("cartButton");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const checkoutBtn = document.getElementById("checkoutBtn");
const notification = document.getElementById("notification");


// ==========================================
// 3. LOCAL STORAGE
// ==========================================

function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem("shopEaseCart")
        );

        if (!Array.isArray(savedCart)) return [];

        return savedCart.filter(item => {
            const product = products.find(p => p.id === item.id);

            return product &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0;
        });
    } catch (error) {
        return [];
    }
}

let cart = loadCart();

function saveCart() {
    localStorage.setItem("shopEaseCart", JSON.stringify(cart));
}


// ==========================================
// 4. DISPLAY PRODUCTS
// ==========================================

function displayProducts(productList) {
    productContainer.innerHTML = "";

    document.getElementById("productCount").textContent =
        `${productList.length} Products`;

    if (productList.length === 0) {
        productContainer.innerHTML = `
            <div class="no-products">
                <h2>😕 No Products Found</h2>
                <p>Try searching for another product.</p>
            </div>
        `;
        return;
    }

    productList.forEach(product => {
        const productCard = document.createElement("div");
        productCard.className = "product-card";

        productCard.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 class="product-image"
                 loading="lazy">

            <div class="product-info">
                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-rating">${product.rating}</p>

                <p class="product-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button class="add-cart-btn"
                        data-id="${product.id}">
                    🛒 Add to Cart
                </button>
            </div>
        `;

        productContainer.appendChild(productCard);
    });
}


// ==========================================
// 5. SEARCH AND CATEGORY FILTER
// ==========================================

let selectedCategory = "All";

function filterProducts() {
    const searchText = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

searchBtn.addEventListener("click", filterProducts);
searchInput.addEventListener("input", filterProducts);

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") filterProducts();
});

categoryButtons.forEach(button => {
    button.addEventListener("click", function() {
        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");
        selectedCategory = this.dataset.category;

        filterProducts();
    });
});


// ==========================================
// 6. NOTIFICATIONS
// ==========================================

let notificationTimer;

function showNotification(message) {
    notification.textContent = message;
    notification.classList.add("show");

    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(() => {
        notification.classList.remove("show");
    }, 2500);
}


// ==========================================
// 7. ADD TO CART
// ==========================================

productContainer.addEventListener("click", event => {
    const button = event.target.closest(".add-cart-btn");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    saveCart();
    updateCart();

    showNotification("Product added to your cart! 🛒");
});


// ==========================================
// 8. UPDATE CART
// ==========================================

function updateCart() {
    cartItems.innerHTML = "";

    let totalQuantity = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>🛒</h2>
                <h3>Your Cart is Empty</h3>
                <p>Add some products to start shopping!</p>
            </div>
        `;
    }

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return;

        totalQuantity += item.quantity;
        totalPrice += product.price * item.quantity;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="cart-item-info">
                <h4>${product.name}</h4>
                <p>₹${product.price.toLocaleString("en-IN")}</p>

                <div class="quantity-controls">
                    <button data-action="decrease"
                            data-id="${product.id}">−</button>

                    <span>${item.quantity}</span>

                    <button data-action="increase"
                            data-id="${product.id}">+</button>
                </div>

                <button class="remove-btn"
                        data-action="remove"
                        data-id="${product.id}">
                    Remove
                </button>
            </div>
        `;

        cartItems.appendChild(cartItem);
    });

    cartCount.textContent = totalQuantity;

    cartTotal.textContent =
        "₹" + totalPrice.toLocaleString("en-IN");

    saveCart();
}


// ==========================================
// 9. QUANTITY AND REMOVE
// ==========================================

cartItems.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find(p => p.id === productId);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    } else if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(p => p.id !== productId);
        }
    } else if (action === "remove") {
        cart = cart.filter(p => p.id !== productId);
        showNotification("Product removed from cart!");
    }

    updateCart();
});


// ==========================================
// 10. OPEN AND CLOSE CART
// ==========================================

function openCart() {
    cartPanel.classList.add("open");
    cartOverlay.classList.add("show");
}

function hideCart() {
    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("show");
}

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
cartOverlay.addEventListener("click", hideCart);


// ==========================================
// 11. CHECKOUT
// ==========================================

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        showNotification("Your cart is empty!");
        return;
    }

    const total = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);

        return sum + product.price * item.quantity;
    }, 0);

    alert(
        "🎉 Order Placed Successfully!\n\n" +
        "Your demo order total is ₹" +
        total.toLocaleString("en-IN") +
        "\n\nThank you for shopping with ShopEase!"
    );

    cart = [];

    saveCart();
    updateCart();
    hideCart();
});


// ==========================================
// 12. SHOP NOW
// ==========================================

document.getElementById("shopNowBtn")
    .addEventListener("click", () => {
        document.getElementById("productsSection")
            .scrollIntoView({ behavior: "smooth" });
    });


// ==========================================
// 13. INITIALIZE WEBSITE
// ==========================================

displayProducts(products);
updateCart();

console.log("ShopEase website loaded successfully!");
console.log("Total products:", products.length);
console.log("Product categories:", [
    ...new Set(products.map(product => product.category))
]);

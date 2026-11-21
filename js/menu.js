/**
 * ============================================================================
 * CHAI & CHRONICLES - MASTER MENU DATABASE & FILTER LOGIC
 * ============================================================================
 * CAFE OWNER NOTE:
 * You can easily update prices, descriptions, or add new dishes below!
 * - 'isVeg': true (shows green veg icon), false (shows maroon non-veg icon)
 * - 'category': 'beverages', 'snacks', 'mains', 'desserts'
 * - 'price': in Indian Rupees (₹)
 * - 'image': URL to food photo (replace with your own photos anytime)
 * ============================================================================
 */

const MENU_DATABASE = [
  /* --------------------------------------------------------------------------
     1. CHAI & BEVERAGES (VEG)
     -------------------------------------------------------------------------- */
  {
    id: 'bev-1',
    name: 'Masala Chai',
    category: 'beverages',
    isVeg: true,
    price: 49,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Brewed with crushed ginger, green cardamom, cloves, and cinnamon from the Malabar coast, simmered in fresh whole milk.'
  },
  {
    id: 'bev-2',
    name: 'Adrak Elaichi Chai',
    category: 'beverages',
    isVeg: true,
    price: 55,
    tag: 'Monsoon Favorite',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'A comforting kadak cup infused with spicy mountain ginger and fragrant green cardamom pods, served in a smoky terracotta kulhad.'
  },
  {
    id: 'bev-3',
    name: 'Kesar Badam Chai',
    category: 'beverages',
    isVeg: true,
    price: 89,
    tag: "Chef's Special",
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Rich slow-brewed tea crowned with real Kashmiri saffron strands and roasted slivered almonds for an afternoon of pure royalty.'
  },
  {
    id: 'bev-4',
    name: 'Tulsi Green Chai',
    category: 'beverages',
    isVeg: true,
    price: 65,
    tag: 'Wellness',
    image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Fresh holy basil leaves steeped with whole Darjeeling green tea and raw wild honey. Clean, detoxifying, and grounding.'
  },
  {
    id: 'bev-5',
    name: 'Kulhad Cutting Chai',
    category: 'beverages',
    isVeg: true,
    price: 35,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'The iconic half-cup cutting tea inspired by Mumbai local stations, piping hot and served in porous earthen clay.'
  },
  {
    id: 'bev-6',
    name: 'Irani Chai',
    category: 'beverages',
    isVeg: true,
    price: 60,
    tag: 'Heritage Classic',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Slow-simmered condensed mawa milk poured over strong black tea decoction in the old cafe tradition of Hyderabad and Pune.'
  },
  {
    id: 'bev-7',
    name: 'Filter Coffee (South Indian)',
    category: 'beverages',
    isVeg: true,
    price: 65,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Chicory-blended roast brewed in a traditional brass drip filter, hand-frothed in a brass dabarah and tumbler.'
  },
  {
    id: 'bev-8',
    name: 'Cold Coffee',
    category: 'beverages',
    isVeg: true,
    price: 110,
    tag: 'Classic',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Old-school blended espresso with creamy vanilla ice-cream, dusted with dark cocoa powder in a chilled glass.'
  },
  {
    id: 'bev-9',
    name: 'Rose Sharbat',
    category: 'beverages',
    isVeg: true,
    price: 75,
    tag: 'Summer Sip',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Chilled organic rose petal syrup infused with sabja (sweet basil) seeds and fresh mint leaves for cool afternoon relief.'
  },
  {
    id: 'bev-10',
    name: 'Jaljeera',
    category: 'beverages',
    isVeg: true,
    price: 55,
    tag: 'Digestif',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Zesty digestive refresher of roasted cumin, fresh coriander, black salt, dry mango powder, and crispy boondi.'
  },
  {
    id: 'bev-11',
    name: 'Mango Lassi',
    category: 'beverages',
    isVeg: true,
    price: 119,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Thick churned creamy yogurt whipped with sun-ripened Alphonso mango pulp and a pinch of aromatic cardamom.'
  },
  {
    id: 'bev-12',
    name: 'Masala Chaas',
    category: 'beverages',
    isVeg: true,
    price: 49,
    tag: 'Village Style',
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Buttermilk churned with roasted cumin seeds, green chillies, curry leaves, and pink Himalayan rock salt.'
  },
  {
    id: 'bev-13',
    name: 'Thandai',
    category: 'beverages',
    isVeg: true,
    price: 129,
    tag: 'Royal Fest',
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Festive Banaras drink prepared with ground almonds, fennel seeds, melon seeds, poppy seeds, black peppercorns, and saffron.'
  },

  /* --------------------------------------------------------------------------
     2. SNACKS (VEG)
     -------------------------------------------------------------------------- */
  {
    id: 'snk-v1',
    name: 'Samosa with Chutney',
    category: 'snacks',
    isVeg: true,
    price: 50,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Two flaky, golden crust pastries stuffed with spiced potatoes, green peas, and whole coriander. Served with saunth and mint chutney.'
  },
  {
    id: 'snk-v2',
    name: 'Vada Pav',
    category: 'snacks',
    isVeg: true,
    price: 45,
    tag: 'Mumbai Classic',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'The heartbeat of Mumbai street corners. Golden spiced batata vada nestled inside pillowy pav with fiery dry garlic chutney.'
  },
  {
    id: 'snk-v3',
    name: 'Pav Bhaji',
    category: 'snacks',
    isVeg: true,
    price: 140,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1617692855027-33b14f061079?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Mashed spiced vegetables slow-simmered on a roaring flat tawa with generous dollops of Amul butter, served with toasted pav.'
  },
  {
    id: 'snk-v4',
    name: 'Aloo Tikki Chaat',
    category: 'snacks',
    isVeg: true,
    price: 85,
    tag: 'Street Food',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Crisp griddled potato patties ladled with warm ragda, whipped sweetened curd, spicy green chutney, and pomegranate pearls.'
  },
  {
    id: 'snk-v5',
    name: 'Dahi Puri',
    category: 'snacks',
    isVeg: true,
    price: 90,
    tag: 'Chef Choice',
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Crunchy hollow puris filled with potatoes and sprouts, drenched in velvety chilled curd, sweet tamarind, and fine sev.'
  },
  {
    id: 'snk-v6',
    name: 'Bhel Puri',
    category: 'snacks',
    isVeg: true,
    price: 65,
    tag: 'Light Snack',
    image: 'https://images.unsplash.com/photo-1598511757337-fe2cafc31ba0?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Puffed rice tossed on order with raw mango shreds, red onions, crushed papdi, spicy coriander dip, and tangy tamarind.'
  },
  {
    id: 'snk-v7',
    name: 'Onion Pakora',
    category: 'snacks',
    isVeg: true,
    price: 75,
    tag: 'Monsoon Favorite',
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Crisp, shredded red onion fritters seasoned with carom seeds (ajwain) and turmeric. The ultimate companion for ginger chai.'
  },
  {
    id: 'snk-v8',
    name: 'Paneer Tikka',
    category: 'snacks',
    isVeg: true,
    price: 210,
    tag: 'Tandoor Special',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d6?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Soft cottage cheese cubes marinated in mustard oil, tandoori spices, and kasuri methi, charred to perfection on skewers.'
  },
  {
    id: 'snk-v9',
    name: 'Hara Bhara Kebab',
    category: 'snacks',
    isVeg: true,
    price: 165,
    tag: 'Healthy Snack',
    image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Pan-seared spinach, green peas, and cottage cheese patties studded with roasted cashew nuts. Served with mint chutney.'
  },
  {
    id: 'snk-v10',
    name: 'Bread Pakora',
    category: 'snacks',
    isVeg: true,
    price: 55,
    tag: 'Delhi Dhaba',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Triangular sandwich stuffed with spiced mash potatoes and paneer, dipped in seasoned gram flour batter and fried golden.'
  },
  {
    id: 'snk-v11',
    name: 'Maska Bun with Chai',
    category: 'snacks',
    isVeg: true,
    price: 75,
    tag: 'Irani Legacy',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Warm, soft bakery bun generously layered with salted butter, meant for dipping directly into hot cutting Irani chai.'
  },
  {
    id: 'snk-v12',
    name: 'Poha',
    category: 'snacks',
    isVeg: true,
    price: 60,
    tag: 'Morning Glory',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Indori-style flattened rice tossed with turmeric, mustard seeds, curry leaves, crunchy peanuts, and a sprinkle of sev.'
  },
  {
    id: 'snk-v13',
    name: 'Medu Vada',
    category: 'snacks',
    isVeg: true,
    price: 70,
    tag: 'South Classic',
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Two golden, crispy-on-the-outside lentil fritters spiced with black peppercorns and coconut, served with sambar and coconut chutney.'
  },
  {
    id: 'snk-v14',
    name: 'Masala Dosa',
    category: 'snacks',
    isVeg: true,
    price: 130,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Paper-thin fermented rice crepe smeared with roasted red garlic chutney and folded over gently spiced onion potato masala.'
  },

  /* --------------------------------------------------------------------------
     3. SNACKS (NON-VEG)
     -------------------------------------------------------------------------- */
  {
    id: 'snk-nv1',
    name: 'Chicken Tikka',
    category: 'snacks',
    isVeg: false,
    price: 260,
    tag: 'Tandoor Special',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Boneless tender chicken thigh chunks marinated overnight in hung yogurt and Degi red chillies, charred in clay tandoor.'
  },
  {
    id: 'snk-nv2',
    name: 'Chicken 65',
    category: 'snacks',
    isVeg: false,
    price: 240,
    tag: 'Spicy',
    image: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Iconic Chennai military mess recipe: bite-sized crispy spiced chicken tossed with fresh curry leaves, garlic, and cracked pepper.'
  },
  {
    id: 'snk-nv3',
    name: 'Seekh Kebab',
    category: 'snacks',
    isVeg: false,
    price: 280,
    tag: 'Old Delhi Classic',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Minced spiced meat skewers blended with fresh mint, cilantro, and royal garam masala, grilled over charcoal embers.'
  },
  {
    id: 'snk-nv4',
    name: 'Fish Amritsari',
    category: 'snacks',
    isVeg: false,
    price: 290,
    tag: 'Punjab Special',
    image: 'https://images.unsplash.com/photo-1619894991209-9f9694be045a?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Fresh river sole fish goujons coated in carom seed batter, crispy fried and sprinkled with tangy chaat masala.'
  },
  {
    id: 'snk-nv5',
    name: 'Egg Bhurji Pav',
    category: 'snacks',
    isVeg: false,
    price: 95,
    tag: 'Street Favorite',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Scrambled eggs cooked on tawa with onions, ripe tomatoes, green chillies, and fresh coriander, served with toasted buttered pav.'
  },
  {
    id: 'snk-nv6',
    name: 'Chicken Roll (Kathi Roll)',
    category: 'snacks',
    isVeg: false,
    price: 175,
    tag: 'Kolkata Legacy',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Flaky layered paratha lined with an egg, stuffed with grilled chicken chunks, sliced red onions, and lemon-chutney drizzle.'
  },
  {
    id: 'snk-nv7',
    name: 'Mutton Galouti Kebab',
    category: 'snacks',
    isVeg: false,
    price: 340,
    tag: "Chef's Special",
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Melt-in-the-mouth Awadhi delicacy crafted with finely pounded mutton, raw papaya tenderizer, and 16 fragrant spices.'
  },

  /* --------------------------------------------------------------------------
     4. MAINS (VEG)
     -------------------------------------------------------------------------- */
  {
    id: 'main-v1',
    name: 'Dal Makhani with Butter Naan',
    category: 'mains',
    isVeg: true,
    price: 260,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Black urad lentils and rajma slow-simmered overnight over coal embers with butter and cream, served with crisp garlic butter naan.'
  },
  {
    id: 'main-v2',
    name: 'Paneer Butter Masala',
    category: 'mains',
    isVeg: true,
    price: 270,
    tag: 'Popular',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Velvety, sweet-savory tomato and cashew nut gravy enriched with hand-churned butter and succulent malai paneer cubes.'
  },
  {
    id: 'main-v3',
    name: 'Chole Bhature',
    category: 'mains',
    isVeg: true,
    price: 180,
    tag: 'Delhi Special',
    image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Pindi-style spicy dark chickpeas cooked with tea liquor and anardana, paired with two fluffy, golden balloon bhaturas.'
  },
  {
    id: 'main-v4',
    name: 'Rajma Chawal',
    category: 'mains',
    isVeg: true,
    price: 160,
    tag: 'Homestyle Love',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Melt-in-mouth Jammu red kidney beans cooked in aromatic onion-tomato curry, ladled generously over steamed fragrant Basmati rice.'
  },
  {
    id: 'main-v5',
    name: 'Veg Biryani',
    category: 'mains',
    isVeg: true,
    price: 230,
    tag: 'Fragrant Dum',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Layered Basmati rice cooked on slow dum with seasonal farm vegetables, saffron milk, fried onions, and served with cucumber burani raita.'
  },
  {
    id: 'main-v6',
    name: 'Kadhai Paneer',
    category: 'mains',
    isVeg: true,
    price: 265,
    tag: 'Spicy',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Cottage cheese and crunchy bell peppers tossed in an iron kadhai with freshly pounded coriander seeds and dry red chillies.'
  },
  {
    id: 'main-v7',
    name: 'Palak Paneer',
    category: 'mains',
    isVeg: true,
    price: 250,
    tag: 'Nutritious',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Fresh farm spinach pureed with garlic and mild spices, gently folded with tender paneer cubes and finished with fresh cream.'
  },
  {
    id: 'main-v8',
    name: 'Veg Thali',
    category: 'mains',
    isVeg: true,
    price: 320,
    tag: 'Grand Feast',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'A complete Indian feast: Dal Makhani, Paneer dish of the day, seasonal Sabzi, Jeera rice, 2 rotis, Raita, papad, pickle, and gulab jamun.'
  },

  /* --------------------------------------------------------------------------
     5. MAINS (NON-VEG)
     -------------------------------------------------------------------------- */
  {
    id: 'main-nv1',
    name: 'Butter Chicken',
    category: 'mains',
    isVeg: false,
    price: 340,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Smoked tandoori chicken simmered in a velvety satin gravy of ripe tomatoes, cashews, honey, and copious fresh white butter.'
  },
  {
    id: 'main-nv2',
    name: 'Chicken Biryani',
    category: 'mains',
    isVeg: false,
    price: 310,
    tag: 'Hyderabadi Dum',
    image: 'https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Long-grain Basmati rice sealed in earthen handi with spiced bone-in chicken, mint, saffron, and caramelized shallots.'
  },
  {
    id: 'main-nv3',
    name: 'Mutton Rogan Josh',
    category: 'mains',
    isVeg: false,
    price: 420,
    tag: 'Kashmiri Heritage',
    image: 'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Tender baby mutton pieces braised in Kashmiri red chillies, fennel seeds, dry ginger, and authentic ratan jot extract.'
  },
  {
    id: 'main-nv4',
    name: 'Fish Curry (Goan Style)',
    category: 'mains',
    isVeg: false,
    price: 360,
    tag: 'Coastal Secret',
    image: 'https://images.unsplash.com/photo-1619894991209-9f9694be045a?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Fresh fish fillets poached in a tangy, aromatic gravy of grated coconut, Kashmiri chillies, and sun-dried kokum.'
  },
  {
    id: 'main-nv5',
    name: 'Egg Curry',
    category: 'mains',
    isVeg: false,
    price: 190,
    tag: 'Homestyle',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Hard-boiled farm eggs pan-seared with turmeric and simmered in a robust, homestyle caramelized onion-tomato masala.'
  },
  {
    id: 'main-nv6',
    name: 'Chicken Tikka Masala',
    category: 'mains',
    isVeg: false,
    price: 330,
    tag: 'Global Favorite',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Char-grilled chicken tikka basted in a rich, chunky tomato-onion masala with roasted bell peppers and fenugreek.'
  },
  {
    id: 'main-nv7',
    name: 'Non-Veg Thali',
    category: 'mains',
    isVeg: false,
    price: 420,
    tag: 'Royal Banquet',
    image: 'https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'A feast fit for nawabs: Butter Chicken, Mutton Curry, Dal Makhani, Jeera rice, 2 butter naans, raita, salad, and gulab jamun.'
  },

  /* --------------------------------------------------------------------------
     6. DESSERTS (VEG)
     -------------------------------------------------------------------------- */
  {
    id: 'des-1',
    name: 'Gulab Jamun',
    category: 'desserts',
    isVeg: true,
    price: 80,
    tag: 'All-Time Classic',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Two warm, soft khoya dumplings soaked in saffron-cardamom sugar syrup and garnished with crushed Iranian pistachios.'
  },
  {
    id: 'des-2',
    name: 'Jalebi with Rabri',
    category: 'desserts',
    isVeg: true,
    price: 110,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1593253401911-7351d6f98e36?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Crispy, spiral saffron jalebis served straight from the kadhai, crowned with thick slow-reduced malai rabri.'
  },
  {
    id: 'des-3',
    name: 'Rasmalai',
    category: 'desserts',
    isVeg: true,
    price: 95,
    tag: 'Kolkata Sweet',
    image: 'https://images.unsplash.com/photo-1548345680-f5475ea5df84?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Delicate, spongy cottage cheese discs soaked in chilled cardamom milk, sprinkled with almonds and saffron strands.'
  },
  {
    id: 'des-4',
    name: 'Kulfi Falooda',
    category: 'desserts',
    isVeg: true,
    price: 130,
    tag: 'Summer Nostalgia',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Dense pistachio-almond kulfi served over silky cornstarch vermicelli, drizzled with fragrant rose syrup and sabja seeds.'
  },
  {
    id: 'des-5',
    name: 'Gajar Ka Halwa',
    category: 'desserts',
    isVeg: true,
    price: 120,
    tag: 'Winter Warmth',
    image: 'https://images.unsplash.com/photo-1593253401911-7351d6f98e36?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Slow-cooked grated Delhi red carrots simmered in full-cream milk, pure desi ghee, khoya, and golden raisins.'
  },
  {
    id: 'des-6',
    name: 'Kesar Phirni',
    category: 'desserts',
    isVeg: true,
    price: 90,
    tag: 'Tradition',
    image: 'https://images.unsplash.com/photo-1548345680-f5475ea5df84?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Creamy Kashmiri rice pudding slow-cooked in milk, infused with saffron, and chilled in porous terracotta sakoras.'
  },
  {
    id: 'des-7',
    name: 'Matka Kulfi',
    category: 'desserts',
    isVeg: true,
    price: 85,
    tag: 'Heritage',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&h=280&q=80',
    description: 'Traditional slow-churned Indian ice cream infused with cardamom and nuts, served in individual sealed terracotta pots.'
  }
];

/* --------------------------------------------------------------------------
   UI RENDERING & FILTERING FUNCTIONS
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const menuContainer = document.getElementById('menu-items-container');
  if (!menuContainer) return; // Only execute if on menu page

  const filterTabs = document.querySelectorAll('.filter-tab-btn');
  const vegToggle = document.getElementById('veg-only-toggle');
  const searchInput = document.getElementById('menu-search-input');
  const totalCountEl = document.getElementById('menu-items-count');

  let currentCategory = 'all';
  let isVegOnly = false;
  let searchQuery = '';

  // Function to render items
  function renderMenu() {
    let filtered = MENU_DATABASE.filter(item => {
      // Category filter
      if (currentCategory === 'veg') {
        if (!item.isVeg) return false;
      } else if (currentCategory === 'non-veg') {
        if (item.isVeg) return false;
      } else if (currentCategory !== 'all') {
        if (item.category !== currentCategory) return false;
      }

      // Veg toggle switch filter
      if (isVegOnly && !item.isVeg) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesTag = item.tag.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesTag) return false;
      }

      return true;
    });

    if (totalCountEl) {
      totalCountEl.textContent = `${filtered.length} Dishes Found`;
    }

    if (filtered.length === 0) {
      menuContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
          <h3 style="color: var(--color-maroon); margin-bottom: 8px;">No matching items found</h3>
          <p style="color: var(--color-text-muted);">Try searching for another favorite dish like Chai, Samosa, or Biryani.</p>
        </div>
      `;
      return;
    }

    menuContainer.innerHTML = filtered.map(item => `
      <article class="menu-card reveal active" data-id="${item.id}">
        <div class="menu-card-img-wrap">
          <img
            class="menu-card-img"
            src="${item.image}"
            alt="${item.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&h=280&q=80';"
          />
          <span class="menu-card-category-badge">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</span>
        </div>

        <div class="menu-card-body">
          <div class="menu-card-top">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="diet-indicator ${item.isVeg ? 'veg' : 'non-veg'}" title="${item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}">
                <span class="diet-dot"></span>
              </span>
              <h3 class="menu-item-name">${item.name}</h3>
            </div>
            <span class="menu-item-price">₹${item.price}</span>
          </div>

          <p class="menu-item-desc">${item.description}</p>

          <div class="menu-card-bottom">
            <span class="menu-tag-pill ${item.tag.toLowerCase().includes('bestseller') ? 'bestseller' : ''} ${item.tag.toLowerCase().includes('special') ? 'special' : ''}">
              ${item.tag}
            </span>
            <button class="btn btn-secondary" style="padding: 6px 14px; font-size: 0.8rem; min-height: 34px;" onclick="quickAddToNote('${item.name}', ${item.price})">
              + Add to Table Note
            </button>
          </div>
        </div>
      </article>
    `).join('');

    // Attach 3D tilt effect on freshly rendered cards
    attachCardTiltEffect();
  }

  // Filter tabs click
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.getAttribute('data-filter') || 'all';
      renderMenu();
    });
  });

  // Veg toggle switch
  if (vegToggle) {
    vegToggle.addEventListener('change', (e) => {
      isVegOnly = e.target.checked;
      renderMenu();
    });
  }

  // Search input with debounce
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        searchQuery = e.target.value;
        renderMenu();
      }, 150);
    });
  }

  // 3D Perspective Tilt on Mouse Move
  function attachCardTiltEffect() {
    const cards = document.querySelectorAll('.menu-card');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -7;
        const rotateY = ((x - centerX) / centerX) * 7;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });
  }

  // Initial render
  renderMenu();
});

// Quick Table Note Counter Helper
let selectedDishes = [];
function quickAddToNote(name, price) {
  selectedDishes.push({ name, price });
  const total = selectedDishes.reduce((sum, item) => sum + item.price, 0);

  // Show or update toast notification
  let toast = document.getElementById('table-note-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'table-note-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      left: 24px;
      background: var(--color-chai-dark);
      color: var(--color-parchment-light);
      padding: 14px 20px;
      border-radius: var(--radius-md);
      border: 1.5px solid var(--color-saffron);
      box-shadow: var(--shadow-lg);
      z-index: 10001;
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 0.9rem;
      transition: all 0.3s ease;
    `;
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <div>
      <strong>${name}</strong> added! (${selectedDishes.length} items • Est. ₹${total})
    </div>
    <a href="contact.html" class="btn btn-accent" style="padding: 6px 12px; font-size: 0.8rem; min-height: 32px;">
      Reserve Table
    </a>
  `;

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    if (toast) toast.style.transform = 'translateY(150px)';
  }, 4000);
  toast.style.transform = 'translateY(0)';
}

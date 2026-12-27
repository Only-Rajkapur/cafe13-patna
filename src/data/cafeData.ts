import heroImg from '../assets/hero.jpg'
import pizzaImg from '../assets/pizza.jpg'
import pastaBurgerImg from '../assets/pasta-burger.jpg'
import shakesImg from '../assets/shakes.jpg'
import dessertImg from '../assets/dessert.jpg'

export const CAFE_INFO = {
  name: 'Cafe 13',
  monogram: '13',
  tagline: 'Boring Road · Patna',
  addressLine1: '1st Floor, Surya Crystal',
  addressLine2: 'Boring Canal Road, Opp. Karlo Automobiles',
  addressLine3: 'Anandpuri, Patna, Bihar — 800001',
  fullAddress:
    '1st Floor, Surya Crystal, Boring Canal Road (Opp. Karlo Automobiles), Anandpuri, Patna, Bihar 800001',
  phoneDisplay: '+91 95255 66665',
  phoneRaw: '+919525566665',
  whatsappRaw: '919525566665',
  email: 'reservations@cafe13patna.in',
  instagram: '@cafe13patna',
  hoursDisplay: '11:00 AM – 10:30 PM',
  openHour: 11,
  closeHour: 22.5,
  daysDisplay: 'Open Daily · Mon – Sun',
  costForTwo: '₹800',
  rating: '4.2',
  reviewCount: '3,200+',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Cafe+13+Surya+Crystal+Boring+Canal+Road+Anandpuri+Patna+800001',
}

export const IMAGES = {
  hero: heroImg,
  pizza: pizzaImg,
  pastaBurger: pastaBurgerImg,
  shakes: shakesImg,
  dessert: dessertImg,
}

export type MenuCategory =
  | 'All'
  | 'Signature Coffee'
  | 'Thick Shakes'
  | 'Artisan Pizzas'
  | 'Pastas & Mains'
  | 'Burgers & Sandwiches'
  | 'Small Plates'
  | 'Desserts'

export interface MenuItem {
  id: string
  name: string
  category: Exclude<MenuCategory, 'All'>
  price: number
  isVeg: boolean
  isBestseller?: boolean
  isSignature?: boolean
  spice?: 'Mild' | 'Medium' | 'Bold'
  description: string
  pairing?: string
  image?: string
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Signature Coffee',
  'Thick Shakes',
  'Artisan Pizzas',
  'Pastas & Mains',
  'Burgers & Sandwiches',
  'Small Plates',
  'Desserts',
]

export const MENU_ITEMS: MenuItem[] = [
  // Signature Coffee
  {
    id: 'c1',
    name: 'House 13 Iced Caramel Mocha',
    category: 'Signature Coffee',
    price: 215,
    isVeg: true,
    isSignature: true,
    isBestseller: true,
    description:
      'Double ristretto pulled over smoked sea-salt caramel, Belgian cocoa ribbons, and silky cold-frothed milk.',
    pairing: 'Lotus Biscoff Cheesecake',
    image: shakesImg,
  },
  {
    id: 'c2',
    name: 'Velvet Cappuccino',
    category: 'Signature Coffee',
    price: 165,
    isVeg: true,
    description:
      'Balanced double-shot Arabica crowned with dense, glossy microfoam and bitter cocoa dust.',
  },
  {
    id: 'c3',
    name: 'Hazelnut Mocha Latte',
    category: 'Signature Coffee',
    price: 195,
    isVeg: true,
    isBestseller: true,
    description:
      'Toasted Piedmont hazelnut notes layered with dark chocolate ganache and slow-steamed milk.',
  },
  {
    id: 'c4',
    name: 'Classic Patna Cold Coffee',
    category: 'Signature Coffee',
    price: 175,
    isVeg: true,
    isBestseller: true,
    description:
      'Our cult-favorite whipped iced coffee blended thick with vanilla bean ice cream and espresso crema.',
  },
  {
    id: 'c5',
    name: 'Spanish Cinnamon Latte',
    category: 'Signature Coffee',
    price: 190,
    isVeg: true,
    description:
      'Sweetened condensed milk base enriched with Ceylon cinnamon and a bright espresso float.',
  },

  // Thick Shakes
  {
    id: 's1',
    name: 'Belgian KitKat Crunch Shake',
    category: 'Thick Shakes',
    price: 245,
    isVeg: true,
    isSignature: true,
    isBestseller: true,
    description:
      'A Cafe 13 legend — dark chocolate gelato spun thick with crisp wafer shards, whipped cream & cocoa curls.',
    pairing: 'Loaded Cheesy Fries',
    image: shakesImg,
  },
  {
    id: 's2',
    name: 'Midnight Oreo Velvet Shake',
    category: 'Thick Shakes',
    price: 235,
    isVeg: true,
    isBestseller: true,
    description:
      'Crushed double-stuffed chocolate cookies folded into sweet cream gelato and dark fudge swirl.',
  },
  {
    id: 's3',
    name: '70% Dark Chocolate Fudge Shake',
    category: 'Thick Shakes',
    price: 255,
    isVeg: true,
    description:
      'Rich bittersweet couverture blended into an unapologetically decadent, velvety glass.',
  },
  {
    id: 's4',
    name: 'Roasted Caramel Biscoff Shake',
    category: 'Thick Shakes',
    price: 265,
    isVeg: true,
    isSignature: true,
    description:
      'Spiced caramelized biscuit butter swirled with chilled milk, vanilla bean cream & biscuit dust.',
  },

  // Artisan Pizzas
  {
    id: 'p1',
    name: 'Charred Chilli Paneer Sourdough',
    category: 'Artisan Pizzas',
    price: 395,
    isVeg: true,
    isSignature: true,
    isBestseller: true,
    spice: 'Medium',
    description:
      'Hand-stretched blistered crust topped with wok-tossed chilli paneer, roasted bell peppers, shallots, mozzarella & chili oil.',
    pairing: 'House 13 Iced Caramel Mocha',
    image: pizzaImg,
  },
  {
    id: 'p2',
    name: 'Farmhouse Garden Harvest',
    category: 'Artisan Pizzas',
    price: 365,
    isVeg: true,
    description:
      'San Marzano tomato base with charred zucchini, sweet corn, olives, red onions, mushrooms & fresh basil.',
  },
  {
    id: 'p3',
    name: 'Classic Margherita Burrata-Style',
    category: 'Artisan Pizzas',
    price: 325,
    isVeg: true,
    description:
      'Slow-simmered crushed tomatoes, pulled golden mozzarella, extra-virgin olive oil & bruised basil leaves.',
  },
  {
    id: 'p4',
    name: 'Smoked Pepper Chicken Pizza',
    category: 'Artisan Pizzas',
    price: 435,
    isVeg: false,
    isBestseller: true,
    spice: 'Medium',
    description:
      'Herb-roasted chicken tikka strips, jalapeños, caramelized onions, smoky paprika crema & aged cheddar.',
  },

  // Pastas & Mains
  {
    id: 'm1',
    name: 'Truffle Alfredo White Sauce Pasta',
    category: 'Pastas & Mains',
    price: 345,
    isVeg: true,
    isSignature: true,
    isBestseller: true,
    description:
      'Al dente fettuccine glossed in velvety garlic-parmesan cream, sautéed wild mushrooms, black pepper & herb oil.',
    pairing: 'Loaded Garlic Bread',
    image: pastaBurgerImg,
  },
  {
    id: 'm2',
    name: 'Arrabbiata Roasted Tomato Pasta',
    category: 'Pastas & Mains',
    price: 315,
    isVeg: true,
    spice: 'Medium',
    description:
      'Slow-roasted Roma tomatoes, blistered garlic, Calabrian chili flakes, olives & shaved parmesan.',
  },
  {
    id: 'm3',
    name: 'Signature Pink Sauce Penne',
    category: 'Pastas & Mains',
    price: 335,
    isVeg: true,
    isBestseller: true,
    description:
      'The best of both worlds — tangy basil marinara married with silky cream and roasted sweet peppers.',
  },
  {
    id: 'm4',
    name: 'Grilled Herb Chicken Alfredo',
    category: 'Pastas & Mains',
    price: 395,
    isVeg: false,
    description:
      'Juicy thyme-marinated chicken breast sliced over rich parmesan cream penne and warm sourdough toast.',
  },

  // Burgers & Sandwiches
  {
    id: 'b1',
    name: 'Crispy Fried Chicken Brioche Burger',
    category: 'Burgers & Sandwiches',
    price: 295,
    isVeg: false,
    isSignature: true,
    isBestseller: true,
    spice: 'Mild',
    description:
      'Buttermilk-brined crunchy chicken thigh, molten cheddar, house pickled slaw & smoked aioli on toasted brioche.',
    pairing: 'Belgian KitKat Crunch Shake',
    image: pastaBurgerImg,
  },
  {
    id: 'b2',
    name: 'Paneer Mozzarella Melt Burger',
    category: 'Burgers & Sandwiches',
    price: 245,
    isVeg: true,
    isBestseller: true,
    description:
      'Golden-crusted spiced cottage cheese patty draped in pulled mozzarella, crisp lettuce & chipotle glaze.',
  },
  {
    id: 'b3',
    name: 'Crisp Corn & Potato Bistro Burger',
    category: 'Burgers & Sandwiches',
    price: 195,
    isVeg: true,
    description:
      'Sweet corn and roasted potato medallion, caramelized onion jam, cheddar & tangy herb mayo.',
  },
  {
    id: 'b4',
    name: 'Chicken Club Triple-Decker',
    category: 'Burgers & Sandwiches',
    price: 285,
    isVeg: false,
    description:
      'Three toasted layers of pulled roast chicken, farm egg, crisp greens, tomatoes & mustard emulsion.',
  },
  {
    id: 'b5',
    name: 'Paneer Makhni Grilled Sandwich',
    category: 'Burgers & Sandwiches',
    price: 235,
    isVeg: true,
    spice: 'Mild',
    description:
      'Smoky paneer cubes enveloped in velvety spiced makhni butter gravy inside golden butter-pressed sourdough.',
  },

  // Small Plates
  {
    id: 'sp1',
    name: 'Truffle Parmesan Loaded Fries',
    category: 'Small Plates',
    price: 225,
    isVeg: true,
    isBestseller: true,
    description:
      'Hand-cut twice-fried golden batons tossed in aged parmesan, cracked pepper, parsley & warm cheese fondue.',
  },
  {
    id: 'sp2',
    name: 'Loaded Herb Garlic Bread',
    category: 'Small Plates',
    price: 195,
    isVeg: true,
    isBestseller: true,
    description:
      'Crusty artisan loaf generously brushed with roasted garlic butter, mozzarella blister & sweet chili flakes.',
  },
  {
    id: 'sp3',
    name: 'Steamed / Kurkure Darjeeling Momos',
    category: 'Small Plates',
    price: 185,
    isVeg: true,
    spice: 'Bold',
    description:
      'Delicate hand-pleated vegetable dumplings served with fiery roasted sesame-tomato chutney.',
  },
  {
    id: 'sp4',
    name: 'Crispy Chicken Pan-Tossed Momos',
    category: 'Small Plates',
    price: 225,
    isVeg: false,
    spice: 'Bold',
    description:
      'Juicy minced chicken dumplings tossed in smoky chili-garlic glaze and toasted white sesame.',
  },

  // Desserts
  {
    id: 'd1',
    name: 'Lotus Biscoff Baked Cheesecake',
    category: 'Desserts',
    price: 295,
    isVeg: true,
    isSignature: true,
    isBestseller: true,
    description:
      'Tall, ultra-silky Philadelphia cream cheesecake bathed in warm caramelized Biscoff drip & spiced crumb crown.',
    pairing: 'Velvet Cappuccino',
    image: dessertImg,
  },
  {
    id: 'd2',
    name: 'Molten Dark Chocolate Walnut Brownie',
    category: 'Desserts',
    price: 235,
    isVeg: true,
    isBestseller: true,
    description:
      'Warm fudgy dark chocolate slab studded with toasted walnuts, plated beside Madagascar vanilla gelato.',
  },
  {
    id: 'd3',
    name: 'Belgian Triple-Chocolate Waffle',
    category: 'Desserts',
    price: 245,
    isVeg: true,
    description:
      'Crisp caramelized Liege waffle draped in dark, milk & white chocolate ribbons with whipped chantilly.',
  },
  {
    id: 'd4',
    name: 'The Famous 13 Celebration Cake (300g)',
    category: 'Desserts',
    price: 495,
    isVeg: true,
    isSignature: true,
    description:
      'Our iconic mini-celebration chocolate truffle cake — crafted fresh for spontaneous birthdays & anniversaries.',
  },
]

export const SIGNATURE_SPOTLIGHTS = [
  {
    index: '01',
    title: 'Charred Chilli Paneer Sourdough',
    category: 'Artisan Kitchen',
    price: 395,
    menuId: 'p1',
    subtitle: 'Hand-stretched crust, wok-tossed paneer & molten mozzarella',
    description:
      'Blistered at high heat for a leopard-spotted rim, finished with aromatic chili oil and micro basil — a Boring Road favorite since day one.',
    image: pizzaImg,
  },
  {
    index: '02',
    title: 'Truffle Alfredo & Brioche Burger',
    category: 'Signature Mains',
    price: 345,
    menuId: 'm1',
    subtitle: 'Silky white-sauce fettuccine meets crunchy buttermilk chicken',
    description:
      'Comfort food elevated to editorial standards: slow-simmered parmesan cream pasta paired with golden truffle fries and brioche crunch.',
    image: pastaBurgerImg,
  },
  {
    index: '03',
    title: 'KitKat Crunch & Iced Mocha',
    category: 'Cold Bar',
    price: 245,
    menuId: 's1',
    subtitle: 'Thick crystal-glass shakes & slow-poured espresso swirls',
    description:
      'Spun thick with Belgian chocolate gelato, crisp wafer ribbons, and double-ristretto iced caramel crema designed for long Patna afternoons.',
    image: shakesImg,
  },
  {
    index: '04',
    title: 'Lotus Biscoff Baked Cheesecake',
    category: 'Patisserie',
    price: 295,
    menuId: 'd1',
    subtitle: 'Caramelized biscuit drip, velvet crumb & warm brownie pairing',
    description:
      'Slow-baked to a delicate custard wobble, finished with glossy Biscoff ganache and served beside our warm walnut brownie.',
    image: dessertImg,
  },
]

export interface SeatingZone {
  id: string
  name: string
  capacity: string
  vibe: string
  note: string
}

export const SEATING_ZONES: SeatingZone[] = [
  {
    id: 'swing',
    name: 'The Swing Chair Corner',
    capacity: '2 – 4 Guests',
    vibe: 'Iconic & Intimate',
    note: 'Our signature suspended chairs beneath warm amber pendants.',
  },
  {
    id: 'window',
    name: 'Arched Window Lounge',
    capacity: '2 – 6 Guests',
    vibe: 'Golden Hour Light',
    note: 'Overlooking the calm rhythm of Boring Canal Road.',
  },
  {
    id: 'velvet',
    name: 'Walnut Velvet Booth',
    capacity: '4 – 8 Guests',
    vibe: 'Cozy & Private',
    note: 'Deep tufted seating ideal for unhurried dinners & birthdays.',
  },
  {
    id: 'hall',
    name: 'Main Espresso Salon',
    capacity: '1 – 12 Guests',
    vibe: 'Lively & Social',
    note: 'Right by the aroma of freshly pulled espresso & curated playlists.',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Twilight inside House 13',
    category: 'Interiors',
    caption: 'Walnut paneling, arched dusk windows & signature suspended swing chairs.',
    image: heroImg,
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'g2',
    title: 'Chilli Paneer Sourdough',
    category: 'Kitchen',
    caption: 'Blistered crust with spiced cottage cheese & chili oil drizzle.',
    image: pizzaImg,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'g3',
    title: 'Lotus Biscoff Ritual',
    category: 'Patisserie',
    caption: 'Baked cheesecake paired with warm chocolate walnut brownie.',
    image: dessertImg,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'g4',
    title: 'The Cold Bar Duet',
    category: 'Beverages',
    caption: 'Belgian KitKat thick shake & layered iced caramel mocha.',
    image: shakesImg,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'g5',
    title: 'Evening Table Spread',
    category: 'Feast',
    caption: 'Creamy Alfredo fettuccine, crispy brioche burger & truffle fries.',
    image: pastaBurgerImg,
    span: 'md:col-span-2 md:row-span-1',
  },
]

export const REVIEWS = [
  {
    name: 'Ananya Verma',
    tag: 'Boring Road Regular',
    platform: 'Google Review',
    rating: 5,
    quote:
      'Hands down the coziest corner on Boring Road. Grabbing the swing chairs with a KitKat shake and Chilli Paneer pizza is our non-negotiable Friday ritual.',
  },
  {
    name: 'Rohan Srivastava',
    tag: 'Verified Diner',
    platform: 'Swiggy Dineout',
    rating: 5,
    quote:
      'The lighting, warm music and Biscoff cheesecake feel straight out of a boutique cafe in Mumbai or Delhi — yet right here in Anandpuri.',
  },
  {
    name: 'Priyanshi Singh',
    tag: 'Birthday Celebration',
    platform: 'Google Review',
    rating: 4,
    quote:
      'Celebrated my sister’s birthday with their 300g truffle cake and white sauce pasta. Super warm hospitality and aesthetic vibe for photos.',
  },
  {
    name: 'Aditya Raj',
    tag: 'Coffee Enthusiast',
    platform: 'Justdial',
    rating: 5,
    quote:
      'Crispy fried chicken burger and iced mocha never miss. Pocket-friendly for the kind of luxury ambiance they maintain.',
  },
  {
    name: 'Megha Sinha',
    tag: 'Weekend Brunch',
    platform: 'Google Review',
    rating: 4,
    quote:
      'Love how peaceful it feels in the afternoon and how lively it turns after sunset. Their loaded garlic bread and cold coffee are must-tries.',
  },
  {
    name: 'Karan Thakur',
    tag: 'Local Guide',
    platform: 'Google Review',
    rating: 5,
    quote:
      'Opposite Karlo Automobiles, super easy to spot. Swing seating fills up fast on weekends so reserve early!',
  },
]

export const EVENT_PACKAGES = [
  {
    name: 'The Candlelight Table',
    guests: '2 Guests',
    priceLabel: '₹1,499',
    occasion: 'Date Night & Anniversaries',
    zone: 'swing',
    perks: [
      'Reserved Swing Chair Corner',
      '2 Signature Shakes or Mocktails',
      '1 Artisan Pizza + 1 Creamy Pasta',
      'Personalised Dessert Plate Message',
    ],
  },
  {
    name: 'House 13 Birthday Soirée',
    guests: '4 – 8 Guests',
    priceLabel: '₹3,999',
    occasion: 'Birthdays & Milestones',
    zone: 'velvet',
    featured: true,
    perks: [
      'Priority Walnut Velvet Booth',
      'Signature 300g Celebration Cake',
      'Curated Starter & Pizza Grazing Board',
      'Warm Balloon & Candle Table Styling',
    ],
  },
  {
    name: 'Bespoke Group Gathering',
    guests: '10 – 25 Guests',
    priceLabel: 'Custom Menu',
    occasion: 'Farewells, Reunions & Showers',
    zone: 'hall',
    perks: [
      'Dedicated Section of the Espresso Salon',
      'Customised Beverage & Food Spread',
      'Curated Acoustic Music Playlist',
      'Dedicated Host & Priority Service',
    ],
  },
]

const axios = require('axios');

const products = [
  // Electronics
  {
    name: 'Apple AirTag',
    description: 'Keep Track of and find Your Keys, Wallet, Luggage, Backpack, and More. Simple one-tap Set up with iPhone or iPad.',
    price: 29,
    rating: 4.7,
    images: ['https://www.apple.com/newsroom/images/product/accessories/standard/Apple_airtag-front-and-back-emoji-2up_042021_big.jpg.large_2x.jpg'],
    category: 'Electronics'
  },
  {
    name: 'Apple AirPods Pro 2',
    description: 'Wireless Earbuds, Active Noise Cancellation, Hearing Aid Feature, Bluetooth Headphones, Transparency, Personalized Spatial Audio, High-Fidelity Sound, H2 Chip, USB-C Charging.',
    price: 249,
    rating: 4.6,
    images: ['https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-pro-3-hero-select-202509?wid=976&hei=916&fmt=jpeg&qlt=90&.v=cmp4MmZ6OWxOeHNNTXh4SzlBNUpEb1RucE9zZTI5eEREaWZpY29lSld3eWVDYXovZDMyN1dXU211bjZoVlVUcWJGcXNRQnFCV0w3WVRjTExvdm1ic2M2d1A3akN5RnhicUhBZWMwNXB6MUwrNmVjbmk5c1V4VVk2VEt3TGcxekg'],
    category: 'Electronics'
  },
  {
    name: 'Apple AirTag 4 Pack',
    description: 'Keep Track of and find Your Keys, Wallet, Luggage, Backpack, and More. Simple one-tap Set up with iPhone or iPad. Pack of 4.',
    price: 99,
    rating: 4.7,
    images: ['https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airtag-4pack-select-202104?wid=940&hei=1112&fmt=png-alpha&.v=QVI2eUgvdU1qT1VRdEZUOXVUVHgrZGRuSU1iZUhmQXgzaVlYalNFUEhFVmZhS1VCT1k0VG5wendIdURyT0d4ZVlPV2JwRFRsaGFkTWtXWUxZemFmbFNleDhnU2svblVGV2pwSXQ4RWM2bTA'],
    category: 'Electronics'
  },
 
  {
    name: 'Amazon Fire TV Stick HD',
    description: 'Newest model, free and live TV, Alexa Voice Remote, smart home controls, HD streaming.',
    price: 39.99,
    rating: 4.6,
    images: ['https://static0.polygonimages.com/wordpress/wp-content/uploads/2025/02/firetvstick4kmaxPC.jpg'],
    category: 'Electronics'
  },
  {
    name: 'Amazon Fire TV Stick 4K',
    description: 'Newest model with AI-powered Fire TV Search, Wi-Fi 6, stream over 1.8 million movies and shows, free & live TV.',
    price: 49.99,
    rating: 4.7,
    images: ['https://globalcomputers.pk/wp-content/uploads/2021/07/60f3b7e42c405f30d02cd6f45c7fdedd.jpg'],
    category: 'Electronics'
  },
  {
    name: 'Roku Streaming Stick Plus 2025',
    description: '4K & HDR Roku Streaming Device for TV with Voice Remote - Free & Live TV.',
    price: 49,
    rating: 4.5,
    images: ['https://target.scene7.com/is/image/Target/GUEST_869fdfb9-606d-48c7-935c-57bc840deef1'],
    category: 'Electronics'
  },
  {
    name: 'Amazon Kindle Paperwhite',
    description: '16GB (newest model) – Our fastest Kindle ever, with new 7" glare-free display and weeks of battery life – Black.',
    price: 149.99,
    rating: 4.8,
    images: ['https://discountstore.pk/cdn/shop/files/amazon-kindle-paperwhite-10th-gen.jpg?v=1753878038'],
    category: 'Electronics'
  },
  {
    name: 'Apple Watch Series 10',
    description: '[GPS 42mm case] Smartwatch with Rose Gold Aluminium Case with Light Blush Sport Band - S/M. Fitness Tracker, ECG App, Always-On Retina Display, Water Resistant.',
    price: 399,
    rating: 4.7,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgNIo4o3bTV-ju9VqDHvnm6R9IhtRIbETRag&s'],
    category: 'Electronics'
  },
  {
    name: 'Apple iPad 11-inch',
    description: 'A16 chip, 11-inch Model, Liquid Retina Display, 128GB, Wi-Fi 6, 12MP Front/12MP Back Camera, Touch ID, All-Day Battery Life — Blue.',
    price: 349,
    rating: 4.8,
    images: ['https://megacomputer.pk/wp-content/uploads/2024/05/iPad-Air-11-inch-M22024-1.webp'],
    category: 'Electronics'
  },
  // Fashion
  {
    name: 'The Row Dune Sandal',
    description: 'Luxury flip flops, high-end fashion sandal.',
    price: 1000,
    rating: 4.5,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQgtjPoPoLMwPe1HaFl-VOAgSwwHm__TPNBQ&s'],
    category: 'Fashion'
  },
  {
    name: 'Skims Tank Top',
    description: 'Basic tank top, comfortable and stylish everyday wear.',
    price: 38,
    rating: 4.8,
    images: ['https://skims.imgix.net/s/files/1/0259/5448/4284/products/SKIMS-LOUNGEWEAR-AP-TNK-0038-SOT-FL_NEW.jpg?v=1611514832&auto=format&q=70&ixlib=react-9.10.0'],
    category: 'Fashion'
  },
  {
    name: 'Miu Miu Suede Loafers',
    description: 'Boat shoe style loafers in suede, trendy and comfortable.',
    price: 1570,
    rating: 4.6,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJR-pxkV5c0-JP5XArRySCU3JdTdks12yWsg&s'],
    category: 'Fashion'
  },
  {
    name: 'Vibram V-Soul Flats',
    description: 'Minimalist flats with individual toe spots, unique design.',
    price: 120,
    rating: 4.5,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_3Aj_g4xlTIixyDOvb5kwWM4IhHokTKuvPA&s'],
    category: 'Fashion'
  },
  {
    name: 'Prada Collapse Re-Nylon And Suede Sneakers',
    description: 'Sneakers with re-nylon and suede, luxury casual footwear.',
    price: 995,
    rating: 4.7,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL9EDADdH-52mt-FQoI-qaaKs_I7-kdG-I2Q&s'],
    category: 'Fashion'
  },
  {
    name: 'Nike Sneakers',
    description: 'Casual sneakers for everyday wear, comfortable and stylish.',
    price: 100,
    rating: 4.7,
    images: ['https://image.made-in-china.com/2f0j00nDQcHaYIuqur/Nike-Shoes-Branded-Men-Women-Sneakers-Air-Sport-Basketball-Running-Nike-Factory-in-China-Zapato-De-Marca-2024-New-Style-Nike-Sb-Dunk-Low.jpg'],
    category: 'Fashion'
  },
  {
    name: 'Lululemon Athleisure',
    description: 'Athleisure wear for active lifestyle, high-performance materials.',
    price: 98,
    rating: 4.8,
    images: ['https://i.pinimg.com/736x/70/02/8c/70028c86b2f8ffb74ad57f9d14593ecd.jpg'],
    category: 'Fashion'
  },
  {
    name: 'Allbirds Sneakers',
    description: 'Eco-friendly sneakers made with sustainable materials.',
    price: 95,
    rating: 4.6,
    images: ['https://i.insider.com/5e97366ed5873a5f6e52c433?width=1080&format=jpeg'],
    category: 'Fashion'
  },
  {
    name: 'Printful Custom T-Shirt',
    description: 'Customizable t-shirt with print-on-demand service.',
    price: 20,
    rating: 4.5,
    images: ['https://files.cdn.printful.com/o/upload/bfl-image/1f/20335_l_a-black-shirt-with-white-text-on-it'],
    category: 'Fashion'
  },
  {
    name: 'Depop Vintage Shirt',
    description: 'Second-hand vintage shirt, unique and sustainable fashion.',
    price: 30,
    rating: 4.4,
    images: ['https://assets.bigcartel.com/product_images/380984487/IMG_7978.jpg?auto=format&fit=max&w=2000'],
    category: 'Fashion'
  },
  // Appliances
  {
    name: 'Bosch 800 Series Dishwasher',
    description: 'High-tech cleaning performance and unparalleled customization, best dishwasher tested.',
    price: 1099,
    rating: 4.8,
    images: ['https://images.webfronts.com/cache/meyodfeiblwx.jpg?imgeng=/w_500/h_500/m_letterbox_ffffff_100'],
    category: 'Appliances'
  },
  {
    name: 'Samsung Bespoke Induction Range',
    description: 'Smart induction range with lightning-speed boiling, even baking, and touchscreen control.',
    price: 1899,
    rating: 4.7,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnthsaN03lcpfa_zYuRBrwQQC6JCvwH28tWQ&s'],
    category: 'Appliances'
  },
  {
    name: 'GE Refrigerator',
    description: 'Top appliance brand refrigerator with special features.',
    price: 2000,
    rating: 4.6,
    images: ['https://www.nelaappliancerepair.com/wp-content/uploads/2020/06/ge-refrigeartor-runs-all-the-time.png'],
    category: 'Appliances'
  },
  {
    name: 'LG Electric Range',
    description: 'Best electric range with comfortable features.',
    price: 1149,
    rating: 4.5,
    images: ['https://www.lg.com/us/business/images/kitchen/bd00040466/gallery/medium01.jpg'],
    category: 'Appliances'
  },
  {
    name: 'Samsung Refrigerator',
    description: 'Smart refrigerator with advanced cooling.',
    price: 2500,
    rating: 4.7,
    images: ['https://www.cnet.com/a/img/resize/1be4ceb5058ce3c094ddedc21edc48fbdd37f841/hub/2016/07/15/bda3c418-740a-4183-93fc-3b95d5a1cc58/samsung-family-hub-refrigerator-promo.jpg?auto=webp&fit=crop&height=1200&width=1200'],
    category: 'Appliances'
  },
  {
    name: 'Bosch Stove',
    description: 'Best for ranges and stoves, reliable performance.',
    price: 1200,
    rating: 4.6,
    images: ['https://media3.bosch-home.com/Product_Shots/600x/17812313_Bosch-range-HGIP056UC-SS-kitchen-detail-2_def.jpg'],
    category: 'Appliances'
  },
  {
    name: 'Frigidaire Refrigerator',
    description: 'Best for refrigerators and freezers, energy-efficient.',
    price: 1500,
    rating: 4.5,
    images: ['https://reliableappliances.net/wp-content/uploads/2023/12/FRSA15K2HVG-1.jpg'],
    category: 'Appliances'
  },
  {
    name: 'Whirlpool Washer',
    description: 'Best value appliance, reliable and affordable.',
    price: 800,
    rating: 4.4,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIbO9Q3vtknLOUlfA5ImvbX2026XbDXx1PHg&s'],
    category: 'Appliances'
  },
  {
    name: 'LG Microwave',
    description: 'Over-the-range microwave with good performance.',
    price: 300,
    rating: 4.5,
    images: ['https://www.lg.com/us/business/images/kitchen/bd00040451/gallery/medium02.jpg'],
    category: 'Appliances'
  },
  {
    name: 'Samsung Wall Oven',
    description: 'Smart wall oven with connectivity features.',
    price: 2000,
    rating: 4.6,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXQ1NnRmggbByy7Y5xfg4ziMTUZe8eyQ7RaA&s'],
    category: 'Appliances'
  },
  // Automotive
 
  {
    name: 'Kia Soul',
    description: 'Subcompact car, charming and practical, affordable.',
    price: 20000,
    rating: 4.5,
    images: ['https://www.wyattjohnsonkia.com/blogs/3606/wp-content/uploads/2024/10/WJK2410-Soul-BlogImages-1024x538.jpg'],
    category: 'Automotive'
  },
  {
    name: 'Toyota Prius Prime',
    description: 'Plug-in hybrid, efficient, quality, affordability, stylish.',
    price: 32000,
    rating: 4.8,
    images: ['https://www.wfyi.org/files/wfyi/articles/original/1_2017-toyota-prius-prime-advanced-013-d1a408c20bbdb059b6934ae8ffcb5230e25a7c1c.jpg'],
    category: 'Automotive'
  },
  {
    name: 'Nissan Versa',
    description: 'Least expensive new car, value, comfort, impressive gas mileage.',
    price: 15000,
    rating: 4.4,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3wz0H2vMcAz2UnxJZ1sSZqXK3d5TaMIV4YQ&s'],
    category: 'Automotive'
  },
  {
    name: 'Mazda MX-5 Miata',
    description: 'Superb little sports car, relished by wide range of drivers.',
    price: 28000,
    rating: 4.7,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSURzxM8aQoUTBECNRLByVtKW-FksaJzzcJow&s'],
    category: 'Automotive'
  },
  {
    name: 'Chevrolet Corvette',
    description: 'Awesome sports car, performance bargain.',
    price: 60000,
    rating: 4.8,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFHf-JA58P65KD11Wnj1-m2J46qO7vFDvyqg&s'],
    category: 'Automotive'
  },
  {
    name: 'BMW M5',
    description: 'Luxury car with no performance compromises.',
    price: 120000,
    rating: 4.7,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK7oF0s_gPiuA5rwr96lY0WjT4qEQ_xPgyHQ&s'],
    category: 'Automotive'
  },
  // Sports
  
  {
    name: 'SABRE Pepper Spray',
    description: 'Quick Release Keychain for Easy Carry and Fast Access, Finger Grip for More Accurate and Faster Aim, Maximum Police Strength OC Spray, 0.54 fl oz, Secure and Easy to Use Safety.',
    price: 9.99,
    rating: 4.7,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBgZVsS9uZfPhCWOrNjllm4Hjp1ATKzmWuUg&s'],
    category: 'Sports'
  },
  {
    name: 'Rantizon Swim Goggles',
    description: '2 Pack, Wide View Anti Fog&UV Swimming Goggles for Adult, No Leaking Swim Glasses for Men Women Kids.',
    price: 14.99,
    rating: 4.5,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRNsfxhIVM6hvTxZE9Nzw5tyXNnNqeP86s2g&s'],
    category: 'Sports'
  },
  {
    name: 'Owala Silicone Water Bottle Boot',
    description: 'Anti-Slip Protective Sleeve for Water Bottle, Protects FreeSip, Twist, and Flip Stainless Steel Water Bottles, 24 Oz, Blue.',
    price: 12.99,
    rating: 4.6,
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpkhO8GlDkh6FERLsPlyb239JYwwEHLQdkdg&s'],
    category: 'Sports'
  }
];

async function addProducts() {
  for (const product of products) {
    try {
      const response = await axios.post('http://localhost:8000/product/add/', product);
      console.log(`Added ${product.name}: ${response.data.Successfull}`);
    } catch (err) {
      console.error(`Error adding ${product.name}: ${err.message}`);
    }
  }
}

addProducts();





















// const axios = require('axios');

// const products = [
//   // Electronics
//   {
//     name: 'Apple AirTag',
//     description: 'Keep Track of and find Your Keys, Wallet, Luggage, Backpack, and More. Simple one-tap Set up with iPhone or iPad.',
//     price: 29,
//     rating: 4.7,
//     images: ['https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/airtag-2021?wid=940&hei=1112&fmt=png-alpha&.v=1617761672000'],
//     category: 'Electronics'
//   },
//   {
//     name: 'Apple AirPods Pro 2',
//     description: 'Wireless Earbuds, Active Noise Cancellation, Hearing Aid Feature, Bluetooth Headphones, Transparency, Personalized Spatial Audio, High-Fidelity Sound, H2 Chip, USB-C Charging.',
//     price: 249,
//     rating: 4.6,
//     images: ['https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MX512_AV1?wid=940&hei=1112&fmt=png-alpha&.v=1645036274210'],
//     category: 'Electronics'
//   },
//   {
//     name: 'Apple AirTag 4 Pack',
//     description: 'Keep Track of and find Your Keys, Wallet, Luggage, Backpack, and More. Simple one-tap Set up with iPhone or iPad. Pack of 4.',
//     price: 99,
//     rating: 4.7,
//     images: ['https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/airtag-4pack-2021?wid=940&hei=1112&fmt=png-alpha&.v=1617761694000'],
//     category: 'Electronics'
//   },
//   {
//     name: 'Apple AirPods 4',
//     description: 'Wireless Earbuds, Bluetooth Headphones, Personalized Spatial Audio, Sweat and Water Resistant, USB-C Charging Case, H2 Chip, Up to 30 Hours of Battery Life.',
//     price: 129,
//     rating: 4.5,
//     images: ['https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MN9Y3_AV1?wid=940&hei=1112&fmt=png-alpha&.v=1651061019597'],
//     category: 'Electronics'
//   },
//   {
//     name: 'Amazon Fire TV Stick HD',
//     description: 'Newest model, free and live TV, Alexa Voice Remote, smart home controls, HD streaming.',
//     price: 39.99,
//     rating: 4.6,
//     images: ['https://m.media-amazon.com/images/I/61XaXwOQDGL._AC_SL1500_.jpg'],
//     category: 'Electronics'
//   },
//   {
//     name: 'Amazon Fire TV Stick 4K',
//     description: 'Newest model with AI-powered Fire TV Search, Wi-Fi 6, stream over 1.8 million movies and shows, free & live TV.',
//     price: 49.99,
//     rating: 4.7,
//     images: ['https://m.media-amazon.com/images/I/61j6dW+OrPL._AC_SL1500_.jpg'],
//     category: 'Electronics'
//   },
//   {
//     name: 'Roku Streaming Stick Plus 2025',
//     description: '4K & HDR Roku Streaming Device for TV with Voice Remote - Free & Live TV.',
//     price: 49,
//     rating: 4.5,
//     images: ['https://m.media-amazon.com/images/I/71wrIZxmV7L._AC_SL1500_.jpg'],
//     category: 'Electronics'
//   },
//   {
//     name: 'Amazon Kindle Paperwhite',
//     description: '16GB (newest model) – Our fastest Kindle ever, with new 7" glare-free display and weeks of battery life – Black.',
//     price: 149.99,
//     rating: 4.8,
//     images: ['https://m.media-amazon.com/images/I/51j8f8R5WfL._AC_SL1500_.jpg'],
//     category: 'Electronics'
//   },
//   {
//     name: 'Apple Watch Series 10',
//     description: '[GPS 42mm case] Smartwatch with Rose Gold Aluminium Case with Light Blush Sport Band - S/M. Fitness Tracker, ECG App, Always-On Retina Display, Water Resistant.',
//     price: 399,
//     rating: 4.7,
//     images: ['https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MKU93_VW_PF+watch-40-alum-midnight-nc-6s_VW_PF_WF_CO_GEO_EMEA_LANG_FR?wid=940&hei=1112&fmt=png-alpha&.v=1671377434879'],
//     category: 'Electronics'
//   },
//   {
//     name: 'Apple iPad 11-inch',
//     description: 'A16 chip, 11-inch Model, Liquid Retina Display, 128GB, Wi-Fi 6, 12MP Front/12MP Back Camera, Touch ID, All-Day Battery Life — Blue.',
//     price: 349,
//     rating: 4.8,
//     images: ['https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/ipad-air-select-wifi-blue-202203?wid=940&hei=1112&fmt=png-alpha&.v=1645036274908'],
//     category: 'Electronics'
//   },
//   // Automotive
//   {
//     name: 'Nissan Sentra',
//     description: 'Compact car with comfortable ride, nimble handling, great fuel economy, roomy cabin.',
//     price: 24000,
//     rating: 4.5,
//     images: ['https://media.ed.edmunds-media.com/nissan/sentra/2025/oem/2025_nissan_sentra_4dr-sedan_sr_fq_oem_1_1600.jpg'],
//     category: 'Automotive'
//   },
//   // Sports
//   {
//     name: 'Fitbit Inspire 3',
//     description: 'Health & Fitness-Tracker with Stress Management, Workout Intensity, Sleep Tracking, 24/7 Heart Rate and more, Midnight Zen/Black One Size (S & L Bands Included).',
//     price: 99.99,
//     rating: 4.5,
//     images: ['https://static-cse.canva.com/blob/127748/0c9322ba56c71a911bf347b7f57cf7f0.jpg'],
//     category: 'Sports'
//   }
// ];

// async function addProducts() {
//   for (const product of products) {
//     try {
//       const response = await axios.post('http://localhost:8000/product/add/', product);
//       console.log(`Added ${product.name}: ${response.data.Successfull}`);
//     } catch (err) {
//       console.error(`Error adding ${product.name}: ${err.message}`);
//     }
//   }
// }

// addProducts();

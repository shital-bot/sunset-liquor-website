/* One { } block per product, separated by commas. Only "id" and "name" are required;
   blank fields are not shown. Photos live in assets/products/.
   Fields: id, name, brand, category, image, description, abv, size, price,
           tastingNotes, ingredients, specs:{ "Origin":"" }                                 */

const WHISKY = "Whisky & Bourbon", VG = "Vodka & Gin", RT = "Rum & Tequila",
      WINE = "Wine & Champagne", BEER = "Beer & Coolers", LIQ = "Liqueurs & Mixers";

window.PRODUCTS = [
  /* ---------- Whisky & Bourbon ---------- */
  { id:"crown-royal", name:"Crown Royal Fine De Luxe", brand:"Crown Royal", category:WHISKY, image:"image.png",
    description:"Canada's best-known blended whisky, in its classic faceted bottle. Smooth enough to sip, easy to mix.",
    abv:"40%", size:"750 mL", tastingNotes:"Vanilla, light oak, a touch of caramel and a soft, rounded finish.",
    specs:{ "Type":"Blended Canadian whisky", "Origin":"Canada" } },

  { id:"jack-daniels", name:"Jack Daniel's Old No. 7", brand:"Jack Daniel's", category:WHISKY, image:"image22.png",
    description:"Tennessee whiskey that is charcoal mellowed before ageing. A bar-shelf staple for neat pours, highballs and cola.",
    abv:"40%", tastingNotes:"Toasted oak, caramel, banana and light spice.",
    specs:{ "Type":"Tennessee whiskey", "Origin":"Tennessee, USA" } },

  { id:"makers-mark", name:"Maker's Mark Bourbon", brand:"Maker's Mark", category:WHISKY, image:"image7.png",
    description:"A soft wheated bourbon, hand-dipped in its signature red wax. Great in an Old Fashioned or on the rocks.",
    abv:"45%", size:"750 mL", tastingNotes:"Caramel, vanilla and baked fruit with a gentle sweetness.",
    specs:{ "Type":"Kentucky straight bourbon", "Origin":"Kentucky, USA" } },

  { id:"glenlivet-12", name:"The Glenlivet 12 Year Old", brand:"The Glenlivet", category:WHISKY, image:"image10.png",
    description:"A classic Speyside single malt aged 12 years. Light, fruity and approachable, a good first single malt.",
    abv:"40%", tastingNotes:"Summer fruit, honey, vanilla and a smooth, creamy finish.",
    specs:{ "Type":"Single malt Scotch", "Age":"12 years", "Origin":"Speyside, Scotland" } },

  { id:"glenfiddich-12", name:"Glenfiddich 12 Year Old", brand:"Glenfiddich", category:WHISKY, image:"image11.png",
    description:"Speyside single malt matured in American and European oak. Fresh and fruity with a clean finish.",
    abv:"40%", tastingNotes:"Ripe pear, fresh apple, subtle oak and butterscotch.",
    specs:{ "Type":"Single malt Scotch", "Age":"12 years", "Origin":"Speyside, Scotland" } },

  { id:"bowmore-12", name:"Bowmore 12 Year Old", brand:"Bowmore", category:WHISKY, image:"image2.png",
    description:"An Islay single malt with gentle peat smoke balanced by citrus and honey. A good step into smoky whisky.",
    abv:"40%", tastingNotes:"Honey, lemon and soft peat smoke with a hint of sea salt.",
    specs:{ "Type":"Single malt Scotch", "Age":"12 years", "Origin":"Islay, Scotland" } },

  /* ---------- Vodka & Gin ---------- */
  { id:"grey-goose", name:"Grey Goose Vodka", brand:"Grey Goose", category:VG, image:"image17.png",
    description:"Premium French vodka, very smooth and clean. Ideal for martinis or served ice cold.",
    abv:"40%", tastingNotes:"Clean and silky with a hint of sweetness and a crisp finish.",
    specs:{ "Type":"Vodka", "Origin":"France" } },

  { id:"bombay-sapphire", name:"Bombay Sapphire London Dry Gin", brand:"Bombay Sapphire", category:VG, image:"image5.png",
    description:"A bright London dry gin made with ten botanicals. Perfect for a gin and tonic with a slice of lime.",
    abv:"40%", size:"750 mL", tastingNotes:"Juniper, citrus peel and a light peppery spice.",
    specs:{ "Type":"London dry gin", "Origin":"England" } },

  { id:"tanqueray", name:"Tanqueray London Dry Gin", brand:"Tanqueray", category:VG, image:"image19.png",
    description:"A bold, juniper-forward London dry gin in the iconic green bottle. Made for gin and tonics and classic martinis.",
    tastingNotes:"Crisp juniper, coriander, citrus and a dry finish.",
    specs:{ "Type":"London dry gin", "Origin":"England" } },

  /* ---------- Rum & Tequila ---------- */
  { id:"bacardi-8", name:"Bacardí Gran Reserva Ocho", brand:"Bacardí", category:RT, image:"image6.png",
    description:"A rum aged 8 years, made to be sipped. Rich and mellow.",
    abv:"40%", tastingNotes:"Dried fruit, toasted oak, vanilla and a long, warm finish.",
    specs:{ "Type":"Aged rum", "Age":"8 years" } },

  { id:"bumbu-original", name:"Bumbu Original Rum", brand:"Bumbu", category:RT, image:"image8.png",
    description:"A Caribbean rum blended with natural spices and fruit. Easy to sip or mix.",
    abv:"35%", tastingNotes:"Vanilla, baking spice, banana and caramel.",
    specs:{ "Type":"Rum", "Origin":"Caribbean" } },

  { id:"captain-morgan", name:"Captain Morgan Original Spiced Rum", brand:"Captain Morgan", category:RT, image:"image16.png",
    description:"A smooth spiced rum that works with cola, ginger beer or on its own over ice.",
    abv:"35%", tastingNotes:"Vanilla, caramel and warm spice.",
    specs:{ "Type":"Spiced rum" } },

  { id:"1800-blanco", name:"1800 Tequila Blanco", brand:"1800", category:RT, image:"image12.png",
    description:"A crisp, unaged 100% agave tequila. A reliable pick for margaritas and palomas.",
    abv:"40%", tastingNotes:"Fresh agave, citrus and a touch of pepper.",
    specs:{ "Type":"Blanco tequila", "Made from":"100% agave", "Origin":"Mexico" } },

  { id:"don-julio-reposado", name:"Don Julio Reposado", brand:"Don Julio", category:RT, image:"image13.png",
    description:"A rested tequila aged in oak, smooth enough to sip neat. A popular gift bottle.",
    abv:"38%", tastingNotes:"Cooked agave, vanilla, light oak and a hint of spice.",
    specs:{ "Type":"Reposado tequila", "Made from":"100% agave", "Origin":"Mexico" } },

  { id:"patron-silver", name:"Patrón Silver", brand:"Patrón", category:RT, image:"image14.png",
    description:"A smooth, unaged 100% agave tequila, hand-crafted and bottled by hand. Great neat, chilled or in a margarita.",
    abv:"40%", size:"750 mL", tastingNotes:"Fresh agave, citrus and a light, clean finish.",
    specs:{ "Type":"Silver tequila", "Made from":"100% agave", "Origin":"Mexico" } },

  /* ---------- Wine ---------- */
  { id:"jlohr-seven-oaks", name:"J. Lohr Seven Oaks Cabernet Sauvignon", brand:"J. Lohr", category:WINE, image:"image3.png",
    description:"A California Cabernet Sauvignon that pairs well with steak, burgers and hard cheeses.",
    tastingNotes:"Dark berries, cassis, cocoa and soft tannins.",
    specs:{ "Type":"Red wine", "Grape":"Cabernet Sauvignon", "Origin":"Paso Robles, California" } },

  /* ---------- Liqueurs & Mixers ---------- */
  { id:"baileys", name:"Baileys Original Irish Cream", brand:"Baileys", category:LIQ, image:"image18.png",
    description:"Irish whiskey and cream liqueur. Pour it over ice, into coffee or over dessert.",
    abv:"17%", tastingNotes:"Cream, chocolate, vanilla and a hint of whiskey.",
    specs:{ "Type":"Cream liqueur", "Origin":"Ireland" } },

  { id:"cuervo-margarita", name:"Jose Cuervo Especial Margarita", brand:"Jose Cuervo", category:LIQ, image:"image9.png",
    description:"Ready-to-pour margarita mix, quick and easy for patio evenings and parties.",
    tastingNotes:"Zesty lime with a sweet tequila finish.",
    specs:{ "Type":"Ready-to-serve margarita" } },

  /* ---------- Beer & Coolers ---------- */
  { id:"brewhouse-pilsner", name:"Brewhouse Pilsner", brand:"Brewhouse", category:BEER, image:"image1.png", size:"15 cans",
    description:"A crisp, refreshing Western Canadian pilsner. An easy-drinking lager for the weekend.",
    specs:{ "Type":"Pilsner", "Origin":"Western Canada" } },

  { id:"coors-original", name:"Coors Original", brand:"Coors", category:BEER, image:"iamge28.png", size:"36 cans",
    description:"A smooth, clean-tasting lager in a big pack. A favourite for gatherings and game days.",
    specs:{ "Type":"Lager" } },

  { id:"miller-high-life", name:"Miller High Life", brand:"Miller", category:BEER, image:"image29.png", size:"15 cans",
    description:"The \"Champagne of Beers\": light, crisp and easy to drink.",
    specs:{ "Type":"American lager" } },

  { id:"keystone-light", name:"Keystone Light", brand:"Keystone", category:BEER, image:"image31.png", size:"24 cans",
    description:"A light, easy-drinking lager in a 24-pack, made for sharing.",
    specs:{ "Type":"Light lager" } },

  { id:"kokanee", name:"Kokanee Glacier Beer", brand:"Kokanee", category:BEER, image:"image32.png", size:"15 cans",
    description:"A crisp, clean lager from the mountains of British Columbia.",
    specs:{ "Type":"Lager", "Origin":"British Columbia, Canada" } },

  { id:"stella-artois", name:"Stella Artois", brand:"Stella Artois", category:BEER, image:"image30.png", size:"12 bottles",
    description:"A Belgian pilsner with a crisp, slightly bitter finish. Best served ice cold.",
    specs:{ "Type":"Pilsner", "Origin":"Belgium" } },

  { id:"sapporo", name:"Sapporo Premium Beer", brand:"Sapporo", category:BEER, image:"image33.png", size:"12 cans",
    description:"A crisp, clean Japanese lager that goes well with sushi, noodles and spicy food.",
    specs:{ "Type":"Lager", "Origin":"Japan" } },

  { id:"guinness-draught", name:"Guinness Draught Stout", brand:"Guinness", category:BEER, image:"image23.png", size:"8 cans",
    description:"The famous Irish stout: smooth and creamy with a rich, roasted flavour.",
    abv:"4.2%", tastingNotes:"Roasted barley, coffee, dark chocolate and a creamy head.",
    specs:{ "Type":"Dry stout", "Origin":"Ireland" } },

  { id:"smirnoff-ice", name:"Smirnoff Ice Original", brand:"Smirnoff", category:BEER, image:"image25.png", size:"12 pack",
    description:"A citrusy, sparkling ready-to-drink cooler, served cold.",
    specs:{ "Type":"Ready-to-drink cooler" } },

  { id:"white-claw-variety", name:"White Claw Hard Seltzer Variety Pack No. 1", brand:"White Claw", category:BEER, image:"image27.png", size:"12 cans",
    description:"Light, bubbly hard seltzer with a mix of fruit flavours in one pack.",
    specs:{ "Type":"Hard seltzer" } },

  { id:"cutwater-variety", name:"Cutwater Signature Cocktail Variety Pack", brand:"Cutwater", category:BEER, image:"image20.png", size:"8 cans",
    description:"Canned cocktails in an assorted pack. Open, pour over ice and enjoy.",
    specs:{ "Type":"Ready-to-drink cocktails" } },

  { id:"cottage-springs-vodka-water", name:"Cottage Springs Vodka Water", brand:"Cottage Springs", category:BEER, image:"image28.png", size:"12 cans",
    description:"Light vodka soda in a mixed flavour pack, made for the dock and the patio.",
    specs:{ "Type":"Vodka soda" } },

  { id:"crush-hard-iced-tea", name:"Crush Hard Iced Tea", brand:"Crush", category:BEER, image:"image26.png", size:"12 cans",
    description:"A refreshing hard iced tea, best served very cold.",
    specs:{ "Type":"Hard iced tea" } },

  { id:"motts-clamato-caesar", name:"Mott's Clamato Caesar Original", brand:"Mott's Clamato", category:BEER, image:"image24.png", size:"12 cans",
    description:"Canada's classic Caesar in a can. Open, pour over ice and add a celery stick.",
    specs:{ "Type":"Ready-to-drink Caesar", "Origin":"Canada" } }
];
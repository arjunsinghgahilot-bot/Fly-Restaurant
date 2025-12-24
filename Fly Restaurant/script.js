/**********************
  IMAGE SLIDER (4 IMAGES)
**********************/
let index = 0;
const slides = document.getElementById("slides");

if (slides) {
  const totalSlides = slides.children.length; // should be 4

  // Ensure proper width (100% per slide)
  slides.style.width = `${totalSlides * 100}%`;
  [...slides.children].forEach(slide => {
    slide.style.width = `${100 / totalSlides}%`;
  });

  setInterval(() => {
    index++;
    if (index >= totalSlides) {
      index = 0;
    }
    slides.style.transform = `translateX(-${index * (100 / totalSlides)}%)`;
  }, 3500);
}
/**********************
  MENU DATA
**********************/

    
const menuItems = [

  // STARTERS – VEG
  { name:"Paneer Tikka Royale", price:"₹320", category:"starter", tag:"veg", desc:"Char-grilled paneer with royal spices", img:"images/paneer-tikka-royale.jpg" },
  { name:"Veg Seekh Kebab", price:"₹280", category:"starter", tag:"veg", desc:"Minced veg kebabs with herbs", img:"images/veg-kebab.png" },
  { name:"Hara Bhara Kebab", price:"₹260", category:"starter", tag:"veg", desc:"Spinach & green peas kebab", img:"images/hara-bhara-kabab.jpg" },
  { name:"Cheese Corn Ball", price:"₹250", category:"starter", tag:"veg", desc:"Crispy cheese & corn balls", img:"images/cheese-corn-ball.jpg" },
  { name:"Crispy Veg Spring Roll", price:"₹240", category:"starter", tag:"veg", desc:"Golden fried rolls with veggies", img:"images/crispy-veg-springroll.jpg" },
  { name:"Mushroom Chilli Dry", price:"₹290", category:"starter", tag:"veg", desc:"Spicy Indo-Chinese mushrooms", img:"images/mushroom-chillidry.jpg" },
  { name:"Stuffed Cheese Mushroom", price:"₹310", category:"starter", tag:"veg", desc:"Mushroom stuffed with cheese", img:"images/stuffed-cheese-mushroom.jpg" },
  { name:"Veg Manchurian Dry", price:"₹260", category:"starter", tag:"veg", desc:"Classic Chinese veg balls", img:"images/veg-manchurian.webp" },
  { name:"Paneer 65", price:"₹300", category:"starter", tag:"veg", desc:"South Indian style paneer fry", img:"images/paneer65.jpg" },
  { name:"Crispy Baby Corn", price:"₹280", category:"starter", tag:"veg", desc:"Crunchy fried baby corn", img:"images/crispy-baby-corn.jpg" },

  // STARTERS – NON VEG
  { name:"Chicken Malai Kebab", price:"₹420", category:"starter", tag:"nonveg", desc:"Creamy grilled chicken", img:"images/chicken-malai-kebab.webp" },
  { name:"Chicken Tikka", price:"₹390", category:"starter", tag:"nonveg", desc:"Smoky tandoori chicken", img:"images/chicken-tikka.jpg" },
  { name:"Chicken Lollipop", price:"₹360", category:"starter", tag:"nonveg", desc:"Crispy fried wings", img:"images/chicken-lolipop.jpg" },
  { name:"Mutton Seekh Kebab", price:"₹480", category:"starter", tag:"nonveg", desc:"Juicy minced mutton kebab", img:"images/mutton-sekh-kebab.png" },
  { name:"Fish Finger", price:"₹420", category:"starter", tag:"nonveg", desc:"Golden fried fish strips", img:"images/fish-finger.jpg" },
  { name:"Chicken 65", price:"₹370", category:"starter", tag:"nonveg", desc:"Spicy South Indian chicken", img:"images/chicken65.avif" },
  { name:"Prawns Tempura", price:"₹520", category:"starter", tag:"nonveg", desc:"Crispy Japanese prawns", img:"images/prawns-tempura.jpg" },
  { name:"Chicken Manchurian", price:"₹360", category:"starter", tag:"nonveg", desc:"Indo-Chinese favourite", img:"images/chicken-manchurian.jpg" },

  // MAIN COURSE – VEG
  { name:"Butter Paneer Masala", price:"₹360", category:"main", tag:"veg", desc:"Rich buttery tomato gravy", img:"images/butter-paneer-masala.jpg" },
  { name:"Paneer Lababdar", price:"₹380", category:"main", tag:"veg", desc:"Creamy onion tomato gravy", img:"images/paneer-labadar.jpg" },
  { name:"Veg Kolhapuri", price:"₹320", category:"main", tag:"veg", desc:"Spicy Maharashtrian curry", img:"images/veg-kolhapuri.jpg" },
  { name:"Dal Makhani", price:"₹300", category:"main", tag:"veg", desc:"Slow cooked black lentils", img:"images/daalmakhni.jpg" },
  { name:"Mix Veg Curry", price:"₹280", category:"main", tag:"veg", desc:"Seasonal vegetables curry", img:"images/mix-veg-curry.jpg" },
  { name:"Mushroom Masala", price:"₹340", category:"main", tag:"veg", desc:"Mushrooms in spiced gravy", img:"images/mushroom-masala.jpg" },

  // MAIN COURSE – NON VEG
  { name:"Butter Chicken", price:"₹460", category:"main", tag:"nonveg", desc:"Classic creamy chicken curry", img:"images/butter-chicken.jpg" },
  { name:"Chicken Handi", price:"₹440", category:"main", tag:"nonveg", desc:"Slow cooked chicken curry", img:"images/chicken-handi.jpg" },
  { name:"Hyderabadi Dum Biryani", price:"₹480", category:"main", tag:"nonveg", desc:"Aromatic basmati rice", img:"images/hyderabad-biryani.jpg" },
  { name:"Mutton Rogan Josh", price:"₹560", category:"main", tag:"nonveg", desc:"Kashmiri style mutton curry", img:"images/mutton-rogan-josh.jpg" },
  { name:"Fish Curry", price:"₹420", category:"main", tag:"nonveg", desc:"Traditional coastal curry", img:"images/fish-curry.jpg" },

  // DESSERTS
  { name:"Chocolate Brownie", price:"₹220", category:"dessert", tag:"veg", desc:"Warm brownie with chocolate", img:"images/chocolate-brownie.jpg" },
  { name:"Classic Tiramisu", price:"₹260", category:"dessert", tag:"veg", desc:"Italian coffee dessert", img:"images/classic-tiramisu.avif" },
  { name:"Gulab Jamun", price:"₹180", category:"dessert", tag:"veg", desc:"Soft milk dumplings", img:"images/gulab-jamun.jpg" },
  { name:"Cheesecake", price:"₹280", category:"dessert", tag:"veg", desc:"Creamy baked cheesecake", img:"images/cheesecake.jpg" },

  // BEVERAGES
  { name:"Fresh Lime Soda", price:"₹120", category:"beverage", tag:"veg", desc:"Refreshing lime soda", img:"images/limesoda.jpg" },
  { name:"Virgin Mojito", price:"₹180", category:"beverage", tag:"veg", desc:"Mint & lemon cooler", img:"images/virginmojito.jpg" },
  { name:"Cold Coffee", price:"₹160", category:"beverage", tag:"veg", desc:"Chilled creamy coffee", img:"images/cold-coffee.avif" },
  { name:"Signature Mocktail", price:"₹220", category:"beverage", tag:"special", desc:"Fly Restaurant exclusive", img:"images/signature-mocktail.jpg" },

  // SPECIALS
  { name:"Chef’s Royal Platter", price:"₹799", category:"special", tag:"special", desc:"Assorted chef special dishes", img:"images/chefs-royal-platter.jpg" },
  { name:"Fly Special Thali", price:"₹599", category:"special", tag:"veg", desc:"Complete luxury veg thali", img:"images/fly-special-thali.avif" },
  { name:"Seafood Platter", price:"₹899", category:"special", tag:"nonveg", desc:"Prawns, fish & calamari", img:"images/seafoodplatter.jpg" }

];



/**********************
  MENU RENDER
**********************/
const grid = document.getElementById("menuGrid");

function displayMenu(items){
  if (!grid) return;   // safety check

  grid.innerHTML = "";
  items.forEach(item => {
    grid.innerHTML += `
      <div class="menu-card">
        <img src="${item.img}" 
             onerror="this.src='images/no-image.jpg'">
        <div class="menu-content">
          <h3>
            ${item.name}
            <span class="price">${item.price}</span>
          </h3>
          <p class="desc">${item.desc}</p>
          <span class="tag ${item.tag}">
            ${item.tag.toUpperCase()}
          </span>
        </div>
      </div>
    `;
  });
}

function filterMenu(cat){
  if(cat === "all") {
    displayMenu(menuItems);
  } else {
    displayMenu(menuItems.filter(i => i.category === cat));
  }
}

/* INITIAL LOAD */
displayMenu(menuItems);

// Footer year auto update (optional)
document.addEventListener("DOMContentLoaded", () => {
  const year = new Date().getFullYear();
  document.querySelector(".footer-bottom p").innerHTML =
    `© ${year} Fly Restaurant. All Rights Reserved.`;
});

const items = document.querySelectorAll(".gallery-item");
const buttons = document.querySelectorAll(".gallery-filter button");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

items.forEach(item=>{
  item.addEventListener("click",()=>{
    lightbox.style.display="flex";
    lightboxImg.src = item.querySelector("img").src;
  });
});

lightbox.addEventListener("click",()=>{
  lightbox.style.display="none";
});

buttons.forEach(btn=>{
  btn.addEventListener("click",()=>{
    buttons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    items.forEach(item=>{
      item.style.display =
        filter==="all" || item.classList.contains(filter)
        ? "block" : "none";
    });
  });
});

const cards = document.querySelectorAll(".feature-card");

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
},{threshold:0.2});

cards.forEach(card=>{
  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  observer.observe(card);
});

// CONTACT FORM HANDLER
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

if(contactForm){
  contactForm.addEventListener("submit", function(e){
    e.preventDefault();

    formMsg.style.color = "#d4a574";
    formMsg.textContent = "Thank you! Your message has been sent successfully.";

    contactForm.reset();

    setTimeout(() => {
      formMsg.textContent = "";
    }, 4000);
  });
}

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

/* Auto close menu on link click */
document.querySelectorAll(".nav-links a").forEach(link=>{
  link.addEventListener("click",()=>{
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

const productContainer = document.querySelector(".card-container1");

const productsArray = [
  {
    id: 1,
    imgSrc: "pic2/pro (14).jpg",
    title: "Tecno Camon 13",
    price: 27.99,
  },
  {
    id: 2,
    imgSrc: "pic2/pro (23).jpg",
    title: "EchoTune X",
    price: 68.50,
  },
  {
    id: 3,
    imgSrc: "pic2/pro (7).jpg",
    title: "iPhone 15 Pro",
    price: 1120.00,
  },
  {
    id: 4,
    imgSrc: "pic2/Apple AirPods .jpeg",
    title: "AirPods",
    price: 39.75,
  },
  {
    id: 5,
    imgSrc: "pic2/pro (17).jpg",
    title: "Apple Watch",
    price: 91.10,
  },
  {
    id: 6,
    imgSrc: "pic2/pro(36).jpg",
    title: "MacBook Pro",
    price: 905.25,
  },
  {
    id: 7,
    imgSrc: "pic2/pro (15).jpg",
    title: "AirPods Max",
    price: 24.30,
  },
  {
    id: 8,
    imgSrc: "pic2/pro(35).jpg",
    title: "VisionX 4K Elite",
    price: 74.99,
  },
];





function drawProducts(products) {
  productContainer.innerHTML = "";

  products.map((e) => {
    productContainer.innerHTML += `
      <div class="card md:w-[230px] w-[170px] text-center shadow-lg shadow-black/50 rounded-[10px] mb-5 duration-600 hover:-translate-y-4">
        <div>
          <img src="${e.imgSrc}" alt="" class=" w-full  md:h-[230px] h-[180px] bg-center bg-cover rounded-[10px]">
        </div>
        <div class="flex justify-between items-center p-2.5">
          <h2 class="text-[15px] capitalize font-medium">${e.title}</h2>
          <h3 class="text-[15px] capitalize font-medium">$${e.price}</h3>
        </div>
        <div class="pb-5 pt-2">
          <button class="py-2 px-2.5 text-[12px] text-[#B8860B] rounded-[3px] border border-[#B8860B] capitalize cursor-pointer hover:rotate-360 duration-500 hover:bg-[#B8860B] hover:text-white">add to cart</button>
        </div>
      </div>
    `;
  });
}


drawProducts(productsArray);
 


//  ________________Featured_______________ 



const productContainer3 = document.querySelector(".card-container3");

const productsArray3 = [
  {
    id: 1,
    imgSrc: "pic2/gold (15).jpg",
    title: "play station",
    price: 950.00,
  },
  {
    id: 2,
    imgSrc: "pic2/gold (2).jpg",
    title: "vivobook pro",
    price: 299.99,
  },
  {
    id: 3,
    imgSrc: "pic2/pro(30).jpg",
    title: "earpods 100",
    price: 199.00,
  },
  {
    id: 4,
   imgSrc: "pic2/gold (10).jpg",
    title: "JBL Portable",
    price: 679.00,
  },
  {
    id: 5,
    imgSrc: "pic2/gold (4).jpg",
    title: "LG UltraFine 4K",
    price: 129.99,
  },
  {
    id: 6,
   imgSrc: "pic2/gold (5).jpg",
    title: "xiaomi pad 7",
    price: 399.00,
  },
  {
    id: 7,
   imgSrc: "pic2/gold (6).jpg",
    title: "iQOO Z10",
    price: 89.99,
  },
  {
    id: 8,
    imgSrc: "pic2/gold (7).jpg",
    title: "Wireless charging",
    price: 84.50,
  },
];





function drawProducts3(products3) {
  productContainer3.innerHTML = "";

   products3.map((e) => {
    productContainer3.innerHTML += `
      <div class="card md:w-[230px] w-[170px] text-center shadow-lg shadow-black/50 rounded-[10px] mb-5 duration-600 hover:-translate-y-4">
        <div>
          <img src="${e.imgSrc}" alt="" class=" w-full  md:h-[230px] h-[180px] bg-center bg-cover rounded-[10px]">
        </div>
        <div class="flex justify-between items-center p-2.5">
          <h2 class="text-[15px] capitalize font-medium">${e.title}</h2>
          <h3 class="text-[15px] capitalize font-medium">$${e.price}</h3>
        </div>
        <div class="pb-5 pt-2">
          <button class="py-2 px-2.5 text-[12px] text-[#B8860B] rounded-[3px] border border-[#B8860B] capitalize cursor-pointer hover:rotate-360 duration-500 hover:bg-[#B8860B] hover:text-white">add to cart</button>
        </div>
      </div>
    `;
  });
}


drawProducts3(productsArray3);
  


// ________________top sales______________



const productContainer2 = document.querySelector(".card-container2");


const productsArray2 = [
  {
    id: 1,
    imgSrc: "pic2/pro (11).jpg",
    title: "RTX 4090",
    price: 289.00,
    discount : 220.50,
  },
  {
    id: 2,
    imgSrc: "pic2/pro (9).jpg",
    title: "PixelCore Z5",
    price: 143.00,
    discount : 120.00,
  },
  {
    id: 3,
    imgSrc: "pic2/pro (19).jpg",
    title: "VeloCam 4K ",
    price: 174.75,
    discount : 150.00,
  },
  {
    id: 4,
    imgSrc: "pic2/pro (28).jpg",
    title: "Pwnage Ultra",
    price: 220.50,
    discount : 199.99,
  },
  {
    id: 5,
    imgSrc: "pic2/pro (4).jpg",
    title: "EchoTune X",
    price: 134.20,
    discount : 109.99,
  },
  {
    id: 6,
    imgSrc: "pic2/pro (27).jpg",
    title: "VoltEdge Neo",
    price: 118.99,
    discount : 99.50,
  },
];



function drawProducts2(products2) {
  productContainer2.innerHTML = "";

  products2.map((e) => {
    productContainer2.innerHTML += `
      <div class="card w-[380px] h-[260px] flex text-center shadow-lg shadow-black/50 rounded-[10px] mb-5 duration-600 hover:-translate-y-4">
        <div>
          <img src="${e.imgSrc}" alt="" class="w-[250px] h-full rounded-[10px]">
        </div>
      <div class=" w-[30%] flex flex-col gap-15 items-center justify-center">
        <div class="flex flex-col gap-4 text-center justify-center">
          <h2 class="font-bold text-[16px]">${e.title}</h2>
          <h3 class="line-through text-red-500 font-bold text-[15px]">$${e.price}</h3>
          <h3 class="font-bold text-[20px]">$${e.discount}</h3>
        </div>
        <div>
          <button class="py-2 px-2.5 text-[12px] text-[#B8860B] rounded-[3px] border border-[#B8860B] capitalize cursor-pointer hover:rotate-360 duration-500 hover:bg-[#B8860B] hover:text-white">add to cart</button>
        </div>
        </div>
      </div>
    `;
  });
}


drawProducts2(productsArray2);





// ___________loading_______________



setTimeout(() => {
  ScrollReveal().reveal('.card', {
    origin: 'bottom',     
    distance: '50px',     
    duration: 1000,       
    interval: 150,   
    reset: true       
  });
}, 500);


ScrollReveal().reveal('.list ul', {
  distance: '60px',
  duration: 500,
  origin: 'bottom',
  interval: 80,
  reset: false
}, 500);


ScrollReveal().reveal('img, video,.main-dv,.main-dv h2,.main-dv h3, .main-dv a,.head,.head h2,signup-pic,.main-signup div', { 
  distance: '60px',
  duration: 500,
  origin: 'bottom',
  interval: 80,
  reset: true
});


ScrollReveal().reveal('.criedts div,.logo2 img,.rigts', { 
  distance: '60px',
  duration: 500,
  origin: 'bottom',
  interval: 80,
  reset: true
});





// _______________cart__________________

let cart = JSON.parse(localStorage.getItem("cart")) || [];


document.addEventListener("click", (e) => {
  if (e.target.textContent.toLowerCase() === "add to cart") {
    const card = e.target.closest(".card");
    const title = card.querySelector("h2").textContent;
    const price = parseFloat(card.querySelector("h3").textContent.replace("$", ""));
    const img = card.querySelector("img").src;

  
    const existing = cart.find((item) => item.title === title);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ title, price, img, quantity: 1 });
    }


    localStorage.setItem("cart", JSON.stringify(cart));


    e.target.textContent = "Added ✅";
    e.target.disabled = true;
    setTimeout(() => {
      e.target.textContent = "Add to Cart";
      e.target.disabled = false;
    }, 1500);
  }
});

// const array=[]
// const list=new Array()
// console.log(array);
// console.log(list);

// let users=["Eldar","Nursultan","Ayjigit","Didar"]
// console.log(users);
// console.log(users[1]);
// console.log(users[3]);
// users[2]="Sultan";

// let numbers=[1,3,6,2,8,11]

// numbers[2]=9;
// console.log(numbers);

// let fruits=["Alma","Juzum","Banan"]
// fruits.push("Almurut");
// fruits.push("Darbyz")
// fruits.pop();
// fruits.unshift("Kivi");
// fruits.unshift("Malina");
// fruits.shift();
// fruits.splice(2,1,"Gilos")
// console.log(fruits);
// console.log(fruits.length);
// console.log(fruits.indexOf("Alma"));
// console.log(fruits[fruits.length-1]);

// let numbers=[32,3,12,6,21,17,5,11,28,36]
// let about=numbers.map((item)=>item*2)
// let result=numbers.filter((item)=>item!=21)
// let box=numbers.reverse()
// console.log(about);
// console.log(result);
// console.log(box);


// console.log(numbers);

let user2=[
    {
        name:"Mandarin",
        price:180,
        weight:10,
        image:"https://onclinic.ua/storage/media/articles/243/HZWjENanBChC6x3J3MeU5UB0XrM7ERXJv70x86p7.webp",
        button:"Покупать",
        id:1
    },
    {
        name:"Alma",
        price:50,
        weight:20,
        image:"https://vkusvill.ru/upload/resize/765363/765363_1200x99999x90_c.webp",
        button:"Покупать",
        id:2
    },
    {
        name:"Kivi",
        price:300,
        weight:30,
        image:"https://здоровое-питание.рф/upload/iblock/e6f/f1loo4jwmbdwnwv1m7l6nikwyz3tx0i4/zagruzhennoe-_-2022_12_13T110342.045.jpg",
        button:"Покупать",
        id:3
        
    },
    {
        name:"Banan",
        price:120,
        weight:15,
        image:"https://organicmarket.ru/files/images/product/large_image/0/3399/banani-spelie_6333fc8346a4d.jpeg",
        button:"Покупать",
        id:4
    },
    {
        name:"Juzum",
        price:200,
        weight:25,     
        image:"https://s0.rbk.ru/v6_top_pics/media/img/2/57/756661838041572.webp",
        button:"Покупать",
        id:5
    },
    {
        name:"Mango",
        price:350,
        weight:12,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDh6RmUj-ZuZw_77mK_iQzGxg1R46_hVjSxg&s",
        button:"Покупать",
        id:6
    },
    {
        name:"Ananas",
        price:400,
        weight:18,
        image:"https://ixbt.online/live/images/original/31/75/24/2023/08/02/9c13e91466.webp",
        button:"Покупать",
        id:7
    },
    {
        name:"Klubnika",
        price:250,
        weight:8,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlryWMK80SjB1r7mAkQoat64LsFUsXFxA6XA&s",
        button:"Покупать",
        id:8
    }

]
const box=document.getElementById("box");
box.innerHTML=user2.map((item)=>{
    return`<div class="card">
    <img src="${item.image}" alt="">
    <h1>${item.name}</h1>
    <h4>${item.price} Сом</h4>
    <p>${item.weight} kg</p>
    <button class="buy">${item.button}</button>
    </div>`
}).join("")


let user3=[
    {
        name:"Iphone 17 Pro Max",
        price:"от 134 640 сомов за модель с 256 ГБ памяти" ,
        color:"Deep Purple, Gold, Silver, Space Black",
        image:"https://www.apple.com/in/iphone-17-pro/images/overview/highlights/highlights_design_endframe__flnga0hibmeu_large.jpg",
        button:"Покупать",
        id:1
    },
    {
        name:"Iphone 16 Pro Max",
        price:"от 117 990 сомов за модель с 256 ГБ памяти" ,
        color:"Titanium Silver, Titanium Space Black, Titanium Gold",
        image:"https://www.ipavlik.ru/uploadedFiles/images/news/2024/2/iphone-16-pro-6.jpg",
        button:"Покупать",
        id:2
    },
    {
        name:"Iphone 15 Pro Max",
        price:"от 109 990 сомов за модель с 256 ГБ памяти" ,
        color:"Natural Titanium, Blue Titanium, White Titanium",
        image:"https://media.wired.com/photos/6508ec5709b580a9d232c71f/master/w_2560%2Cc_limit/iPhone-15-Pro-Review-Top-Gear.jpg",
        button:"Покупать",
        id:3
        
    },
    {
        name:"Iphone 14 Pro Max",
        price:"от 99 990 сомов за модель с 256 ГБ памяти" ,
        color:"Deep Purple, Gold, Silver, Space Black",
        image:"https://img.etimg.com/thumb/width-420,height-315,imgsize-45376,resizemode-75,msid-93747525/magazines/panache/buzz/iphone-14-max-iphone-14-pro-max-see-which-apple-phones-demand-scaling-new-heights.jpg",
        button:"Покупать",
        id:4
    },
    {
        name:"Apple Watch Series 9",
        price:"от 34 990 сомов за модель с GPS" ,
        color:"Midnight, Starlight, Silver, Gold",
        image:"https://telefon.kg/image/catalog/new/Aksessuary/Apple/Chasy/Watch%209/5.jpg",
        button:"Покупать",
        id:5
    },

    {
        name:"AirPods Pro (2-го поколения)",
        price:"от 23 990 сомов" ,
        color:"Белый",
        image:"https://images.macrumors.com/t/M3vZlp8RozH_eScPJkHkuHt_LU8=/1600x0/article-new/2022/09/airpods-pro-2.jpg",
        button:"Покупать",
        id:6
    },
    {
        name:"Ipad 12.9 (6-го поколения)",
        price:"от 119 990 сомов за модель с 128 ГБ памяти" ,
        color:"Серебристый,Золотистый, Космический серый",
        image:"https://img.jabko.ua/image/cache//catalog/products/2022/10/211845/ipad-pro-11-select-202210full.jpg.webp",
        button:"Покупать",
        id:7
    },
    {
        name:"MacBook Air 15 (M2, 2023)",
        price:"от 159 990 сомов за модель с 256 ГБ памяти" ,
        color:"Серебристый, Космический серый",
        image:"https://www.ixbt.com/img/n1/news/2023/5/3/MacBook-Air-15-Inch-Feature-Blue_large.png",
        button:"Покупать",
        id:8
    }

]
const box1=document.getElementById("box1");
box1.innerHTML=user3.map((item1)=>{
    return`<div class="card1">
    <img src="${item1.image}" alt="">
    <h1>${item1.name}</h1>
    <h4>${item1.price} </h4>
    <p>${item1.color} </p>
    <button class="buy">${item1.button}</button>
    </div>`
}).join("")











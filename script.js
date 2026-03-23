
const chocolateData = [
    {
        name: "Dark Chocolate",
        price: "₹120",
        img: "https://png.pngtree.com/background/20230520/original/pngtree-3-chocolate-ice-creams-in-waffle-cones-on-black-background-picture-image_2678453.jpg"
    },
    {
        name: "Choco Chips",
        price: "₹110",
        img: "https://static.vecteezy.com/system/resources/previews/058/173/669/non_2x/delicious-chocolate-chip-ice-cream-served-in-a-bowl-viewed-from-above-in-high-resolution-chocolate-chip-ice-cream-in-a-bowl-top-view-isolated-on-white-background-free-png.png"
    },
    {
        name: "Brownie Fudge",
        price: "₹140",
        img: "https://media.istockphoto.com/id/160946353/photo/brownie-with-vanilla-ice-cream.jpg?s=612x612&w=0&k=20&c=E2Ioi7gEfRaAVyiYwRtdCIoblE4FSM43UlKhh4SM5f0="
    }
];

const fruitData = [
    {
        name: "Strawberry",
        price: "₹100",
        img: "https://insanelygoodrecipes.com/wp-content/uploads/2023/07/Bowl-of-Strawberry-Ice-Cream-with-Cones.jpg"
    },
    {
        name: "Mango",
        price: "₹110",
        img: "https://spicecravings.com/wp-content/uploads/2021/06/Mango-Ice-Cream-9-500x500.jpg"
    },
    {
        name: "Blueberry",
        price: "₹120",
        img: "https://hips.hearstapps.com/vidthumb/images/delish-blueberry-no-churn-ice-cream-still002-1530884427.jpg?crop=0.526xw:0.934xh;0.220xw,0.0199xh&resize=1200:*"
    }
];

const sundaeData = [
    {
        name: "Hot Fudge Sundae",
        price: "₹150",
        img: "https://static.vecteezy.com/system/resources/thumbnails/068/911/326/small/a-scoop-of-ice-cream-with-a-cherry-on-top-photo.jpg"
    },
    {
        name: "Caramel Crunch",
        price: "₹160",
        img: "https://www.loveandoliveoil.com/wp-content/uploads/2016/09/caramel-cookie-ice-creamH2.jpg"
    },
    {
        name: "Oreo Blast",
        price: "₹170",
        img: "https://thumbs.dreamstime.com/b/cookies-cream-ice-cream-sundae-high-angle-still-life-made-scoops-whipped-oreo-served-90238786.jpg"
    }
];

const premiumData = [
    {
        name: "Royal Gold Sundae",
        price: "₹220",
        img: "https://png.pngtree.com/thumb_back/fh260/background/20251005/pngtree-elegant-ice-cream-sundae-in-gold-rimmed-glass-dish-image_19750368.webp"
    },
    {
        name: "Belgian Chocolate Bliss",
        price: "₹240",
        img: "https://cdn11.bigcommerce.com/s-ham8sjk/product_images/uploaded_images/94302782-acc2-4f70-be32-1bca6ba94cdd.jpg"
    },
    {
        name: "Caramel Almond Royale",
        price: "₹230",
        img: "https://www.paleorunningmomma.com/wp-content/uploads/2018/06/salted-caramel-ice-cream-9.jpg"
    }
];

function renderProducts(data, containerId) {
    const container = document.getElementById(containerId);

    data.forEach(item => {
        const card = `
            <div class="product-card">
                <img src="${item.img}" alt="">
                <div class="product-info">
                    <h4>${item.name}</h4>
                    <p>Delicious handcrafted ice cream</p>
                    <div class="price">${item.price}</div>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

renderProducts(chocolateData, "chocolate");
renderProducts(fruitData, "fruits");
renderProducts(sundaeData, "sundaes");
renderProducts(premiumData, "premium");

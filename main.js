var swiper = new Swiper('.mySwiper', {
  loop: true,
  navigation: {
    nextEl: '#next',
    prevEl: '#prev',
  },
});
const cartIcon = document.querySelector('.cart-icon');
const cardTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cardList = document.querySelector('.card-list');
const cartList=document.querySelector('.cart-list');
const cartTotal=document.querySelector('.cart-total');
const cartValue=document.querySelector('.cart-value');
const hamburger=document.querySelector('.hamburger');
const mobileMenu=document.querySelector('.mobile-menu');
const bars=document.querySelector('.fa-bars');

cartIcon.addEventListener('click', () => {
  cardTab.classList.add('cart-tab-active')
})
closeBtn.addEventListener('click', () => {
  cardTab.classList.remove('cart-tab-active')
})
hamburger.addEventListener('click',()=>{
  mobileMenu.classList.toggle('mobile-menu-action');
  // works as switch if class already than varna delete
})
hamburger.addEventListener('click',()=>{
  bars.classList.toggle('fa-bars');
  bars.classList.toggle('fa-xmark');
  // works as switch if class already than varna delete
})
let productlist = [];
let cartProduct=[];
const updateTotals =()=>{
  let totalprice=0;
  let totalQuantity=0;
  // totalprice+=parseFloat(product.price.replace('$',''))
  document.querySelectorAll('.item').forEach(item=>{
    const quantity=parseInt(item.querySelector('.quantity-value').textContent);
    const price=parseFloat(item.querySelector('.item-total').textContent.replace('$',''));
    totalprice+=price;
    totalQuantity+=quantity;
    cartValue.textContent=totalQuantity;
  });

  cartTotal.textContent=`$${(totalprice).toFixed(2)}`;
}
const showCards = () => {
  productlist.forEach(product => {
    const orderCard = document.createElement('div');
    orderCard.classList.add('order-card');
    orderCard.innerHTML = `
    <div class="card-image">
    <img src=${product.image} alt="burger Image">
    </div>
    <h4>${product.name}</h4>
    <h4 class="price">${product.price}</h4>
    <a href="#" class="btn card-btn">Add to Cart</a>`;
    cardList.appendChild(orderCard);
    const cardBtn = orderCard.querySelector('.card-btn');
    cardBtn.addEventListener('click', (e) => {
      e.preventDefault();
      addToCart(product);
    })
  })
}
const addToCart = (product) => {
  const existingProduct=cartProduct.find(item=>item.id==product.id);
  if(existingProduct){
    alert('Item already added');
    return;
  }
  cartProduct.push(product);
  let quantity=1;
  let price=parseFloat(product.price.replace('$',''))
  const cartItem = document.createElement('div')
  cartItem.classList.add('item');
  cartItem.innerHTML = `
   <div class="item-image">
    <img src=${product.image} alt="">
  </div>
  <div class="detail">
      <h4>${product.name}</h4>
      <h4 class="item-total">${product.price}</h4>
  </div>
  <div class="flex">
  <a href="#" class="quality-btn minus">
      <i class="fa-solid fa-minus"></i>
  </a>
  <h4 class="quantity-value">${quantity}</h4>
  <a href="#" class="quality-btn plus">
      <i class="fa-solid fa-plus"></i>
  </a>
  </div>`;
  cartList.appendChild(cartItem);
  updateTotals();
  const plusBtn=cartItem.querySelector('.plus');
  const minusBtn=cartItem.querySelector('.minus');
  const itemTotal=cartItem.querySelector('.item-total');
  const quantityValue=cartItem.querySelector('.quantity-value');
  plusBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    quantity++;
    quantityValue.textContent=quantity;
    itemTotal.textContent=`$${(price * quantity).toFixed(2)}`
    updateTotals();
  })
  minusBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    quantity--;
    if(quantity==0){
      cartItem.classList.add("slide-out");
      setTimeout(()=>{
      cartItem.remove();
      updateTotals();
      cartProduct=cartProduct.filter(item=> item.id!== product.id);
      },500)
    }
    else{
    quantityValue.textContent=quantity;
    itemTotal.textContent=`$${(price * quantity).toFixed(2)}`
    updateTotals();
    }
  })
}
const initApp = () => {
  fetch('products.json')
    .then(response => response.json())
    .then(data => {
      productlist = data;
      showCards();
    })
}
initApp();
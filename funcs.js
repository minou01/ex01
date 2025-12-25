function toggleMenu(active) {
    const list1 = document.querySelector('.gen-list1');
    const list2 = document.querySelector('.gen-list2');
    const food = document.querySelector('.food-bowl');
    const fast = document.querySelector('.fast-food');
  
    const isFood = active === 'food';
  
    
    list1.classList.toggle('hidden', !isFood);
    list1.classList.toggle('flex', isFood);
  
    list2.classList.toggle('hidden', isFood);
    list2.classList.toggle('flex', !isFood);
  
   
    food.classList.toggle('text-[#FF6D1F]', isFood);
    food.classList.toggle('text-white', !isFood);
  
    fast.classList.toggle('text-[#FF6D1F]', !isFood);
    fast.classList.toggle('text-white', isFood);
  
}








 function removepop() {
    const popup = document.querySelector('.popup');

    popup.classList.add('opacity-0');
    popup.classList.remove('opacity-100')
    
};


document.addEventListener('DOMContentLoaded', () => {
    const popup = document.getElementById('popup');

    setTimeout(() => {
      popup.classList.add('opacity-100');
      popup.classList.remove('opacity-0');
    }, 3000);
  });



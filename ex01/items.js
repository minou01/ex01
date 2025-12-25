const list1 = [{
    img : 'https://i.ibb.co/6Jr8YtW2/bowl1.png',
    name : 'Food bowl 1',
},
{
    img : 'https://i.ibb.co/JjpctdbY/bowl2.png',
    name : 'Food bowl 2',
},
{
    img : 'https://i.ibb.co/v8GV78S/bowl3.png',
    name : 'Food bowl 3',
}];



const list2 = [{
    img : 'https://i.ibb.co/VptZZW08/food1.png',
    name : 'Food 1',
},
{
    img : 'https://i.ibb.co/v6bX49P8/food2.png',
    name : 'Food 2',
},
{
    img : 'https://i.ibb.co/LdgTXW95/food3.png',
    name : 'Food 3',
}];

const container1 = document.getElementById('gen-list1');

list1.forEach((product) => {
 const html = `
  <div class="flex flex-col bg-[#fd7025] rounded-3xl py-5 m-5 shadow-lg shadow-black/30 active:shadow-[#FF6D1F] active:shadow-2xl duration-75 active:scale-105 active:text-white " >
            <a ><img src="https://i.ibb.co/60ZbRQVm/like.png" class="top-4  w-12 invert cursor-pointer"></a>
            <img src="${product.img}" class="sm:w-64 w-[200px] mb-2 ">
            <h1 class="text-center">${product.name}</h1>
            
        </div>`

    container1.innerHTML += html;
});



const container2 = document.getElementById('gen-list2');

list2.forEach((product) => {
 const html = `
  <div class="flex flex-col bg-[#fd7025] rounded-3xl py-5 m-5 shadow-lg shadow-black/30 active:shadow-[#FF6D1F] active:shadow-2xl duration-75 active:scale-105 active:text-white " >
            <a ><img src="https://i.ibb.co/60ZbRQVm/like.png" class="top-4  w-12 invert cursor-pointer "></a>
            <img src="${product.img}" class="sm:w-64 w-[200px] mb-2 ">
            <h1 class="text-center">${product.name}</h1>
            
        </div>`

    container2.innerHTML += html;
});
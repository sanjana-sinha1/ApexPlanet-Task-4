
    // ==== Navigation (Single Page) ====
    document.querySelectorAll("nav a").forEach(link=>{
      link.addEventListener("click", e=>{
        e.preventDefault();
        const section = link.getAttribute("data-section");
        document.querySelectorAll("section").forEach(s=>s.classList.remove("active"));
        document.getElementById(section).classList.add("active");
      });
    });

    // ==== To-Do App ====
    const form=document.getElementById("new-item-form");
    const titleInput=document.getElementById("title");
    const list=document.getElementById("list");
    let todos=JSON.parse(localStorage.getItem("todos"))||[];
    function renderTodos(){ list.innerHTML=""; todos.forEach((todo,i)=>{ 
      const li=document.createElement("li"); li.textContent=todo; 
      const del=document.createElement("button"); del.textContent="❌"; 
      del.onclick=()=>{todos.splice(i,1); saveTodos();}; 
      li.appendChild(del); list.appendChild(li); 
    }); }
    function saveTodos(){ localStorage.setItem("todos",JSON.stringify(todos)); renderTodos(); }
    form.addEventListener("submit",e=>{ e.preventDefault(); const t=titleInput.value.trim(); if(t){todos.push(t); titleInput.value=""; saveTodos();} });
    renderTodos();

    // ==== Products ====
    const products=[
      {name:"Smartphone",category:"electronics",price:12000,rating:4.5,image:"https://picsum.photos/id/180/300/200"},
      {name:"Laptop",category:"electronics",price:45000,rating:4.8,image:"https://picsum.photos/id/1/300/200"},
      {name:"T-shirt",category:"clothing",price:800,rating:4.0,image:"https://picsum.photos/id/1059/300/200"},
      {name:"Jeans",category:"clothing",price:1500,rating:3.9,image:"https://picsum.photos/id/1060/300/200"},
      {name:"Novel Book",category:"books",price:500,rating:4.2,image:"https://picsum.photos/id/1070/300/200"}
    ];
    const container=document.getElementById("product-list");
    const category=document.getElementById("category");
    const sort=document.getElementById("sort");
    function render(items){ container.innerHTML=""; items.forEach(p=>{ 
      const card=document.createElement("div"); card.classList.add("product-card");
      card.innerHTML=`<img src="${p.image}" alt="${p.name}"><h3>${p.name}</h3><p class="price">₹${p.price}</p><p>⭐ ${p.rating}</p>`; 
      container.appendChild(card); }); }
    function update(){ let filtered=[...products]; if(category.value!=="all"){ filtered=filtered.filter(p=>p.category===category.value); }
      if(sort.value==="price-asc") filtered.sort((a,b)=>a.price-b.price);
      if(sort.value==="price-desc") filtered.sort((a,b)=>b.price-a.price);
      if(sort.value==="rating-desc") filtered.sort((a,b)=>b.rating-a.rating);
      render(filtered);}
    category.addEventListener("change",update); sort.addEventListener("change",update); update();
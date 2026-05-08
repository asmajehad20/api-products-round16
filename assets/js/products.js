let limit = 10;
let skip = 0 ;
const getProducts = async(page)=>{
  try{
    skip = (page - 1) * limit;
    const response = await axios.get(`https://dummyjson.com/products?limit=10&skip=${skip}`);
    console.log(response.data.products);
    return response.data;
  }catch(error){
    console.log(error);
    document.querySelector(".errorClass").classList.remove('d-none');
  }
  finally{
    document.querySelector(".loader").classList.add("d-none");
  }  
} 

const displayProducts = async(page = 1)=>{
  try{
    const result = await getProducts(page);
    const numberOfPages = Math.ceil(result.total / limit);
    const products = result.products.map((product)=>{
      console.log(product);
        return`
        <a href="./oneProduct.html?id=${product.id}" class="card text-center">
          
          <img src="${product.thumbnail}"/>
          <p>${product.title}</p>
          <p>price: ${product.price}$</p>
          <p>rating: ${product.rating}</p>
        </a>
        `
    }).join(' ');

    document.querySelector(".productCard").innerHTML = products;

    let paginationLink =``;
    if(page > 1){
      paginationLink = `<li class="page-item"><button class="page-link" onClick=displayProducts(${page-1})>Previous</button></li>`;
    }
    else{
      paginationLink = `<li class="page-item"><button class="page-link" disabled>Previous</button></li>`;
    }
    
    for(let i=1; i<=numberOfPages; i++){
      paginationLink += `<li class="page-item"><button class="page-link" onClick=displayProducts(${i})>${i}</button></li>`;
    }

    if(page < numberOfPages){
      paginationLink += `<li class="page-item"><button class="page-link" onClick=displayProducts(${page+1})>Next</button></li>`;
    }
    else{
      paginationLink += `<li class="page-item"><button class="page-link" disabled>Next</button></li>`;
    }
    document.querySelector(".pagination").innerHTML = paginationLink;
    
  }catch(error){
    console.log(error);
    
  }
    
}

displayProducts();
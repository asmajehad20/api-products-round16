const getProducts = async()=>{
    const params = new URLSearchParams(location.search);
    const productCategory = params.get('category');
    const response = await axios.get(`https://dummyjson.com/products/category/${productCategory}`);

    console.log(response.data);

    if(response.status == 200){
        return response.data;
    }
} 

const displayProductData = async()=>{
    try{
    const result = await getProducts();
    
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
  }catch(error){
    console.log(error);
    
  }
}
displayProductData();

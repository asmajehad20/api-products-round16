const getProducts = async()=>{
    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    const response = await axios.get(`https://dummyjson.com/products/${id}`);

    // console.log(response.data);

    if(response.status == 200){
        return response.data;
    }
} 

const displayProductData = async()=>{
    try{
    const result = await getProducts();
    console.log(result);
    const product = `
        <a href="./oneProduct.html?id=${result.id}" class="card2 text-center">
          
          <img src="${result.thumbnail}"/>
          <p>${result.title}</p>
          <p>price: ${result.price}$</p>
          <p>rating: ${result.rating}</p>
          <p>description: ${result.description}</p>
          <div class="reviews">
          <p>Reviews:</p>
             ${result.reviews.map(review => `
             <p>rating: ${review.rating}</p>
             <p>comment: ${review.comment}</p>
             <p>date: ${review.date}</p>
             `).join('')}
          </div>
        </a>
        `;

    document.querySelector(".productCard").innerHTML = product;
  }catch(error){
    console.log(error);
    
  }
}
displayProductData();

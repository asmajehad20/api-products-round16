let limit = 5;
let skip = 0 ;
const getCategories = async(page)=>{
  try{
    skip = (page - 1) * limit;
    
    const response = await axios.get(`https://dummyjson.com/products/category-list`);
    
    return response.data;
  }catch(error){
    console.log(error);
    document.querySelector(".errorClass").classList.remove('d-none');
  }
  finally{
    document.querySelector(".loader").classList.add("d-none");
  }  
} 

const displayCategories = async(page = 1)=>{
  try{
    const result = await getCategories(page);
    console.log(result.length);
    const numberOfPages = Math.ceil(result.length / limit);
    
    const categories = result.slice(skip, skip + limit).map((category)=>{
        return`
        <a href="./details.html?category=${category}" class="card p-5">${category}</a>
        `
    }).join(' ');

    document.querySelector(".categoryCard").innerHTML = categories;
  
    let paginationLink =``;
    if(page > 1){
      paginationLink = `<li class="page-item"><button class="page-link" onClick=displayCategories(${page-1})>Previous</button></li>`;
    }
    else{
      paginationLink = `<li class="page-item"><button class="page-link" disabled>Previous</button></li>`;
    }
    
    for(let i=1; i<=numberOfPages; i++){
      paginationLink += `<li class="page-item"><button class="page-link" onClick=displayCategories(${i})>${i}</button></li>`;
    }

    if(page < numberOfPages){
      paginationLink += `<li class="page-item"><button class="page-link" onClick=displayCategories(${page+1})>Next</button></li>`;
    }
    else{
      paginationLink += `<li class="page-item"><button class="page-link" disabled>Next</button></li>`;
    }
    document.querySelector(".pagination").innerHTML = paginationLink;
  
  }catch(error){
    console.log(error);
    
  }
    
}

displayCategories();
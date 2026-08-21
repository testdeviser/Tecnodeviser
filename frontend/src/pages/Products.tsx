import { useState } from 'react';
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";


//import buysell from "../assets/products/buysell.png";
//import news from "../assets/products/news.png";
//import astrology from "../assets/products/astrology.png";


interface Product {
    id:number;
    title:string;
    category:string;
    price:number;
    oldPrice?:number;
    sales:number;
    image:string;
}


const productData:Product[] = [

{
 id:1,
 title:"TD BuySell",
 category:"eCommerce",
 price:1,
 oldPrice:2,
 sales:543,
 image:buysell
},

{
 id:2,
 title:"TD News",
 category:"Technology",
 price:6500,
 oldPrice:13000,
 sales:546,
 image:news
},

{
 id:3,
 title:"TD Astrology",
 category:"Education",
 price:13000,
 sales:545,
 image:astrology
},

];


const Products =()=>{


const [search,setSearch]=useState("");

const [categories,setCategories]=useState<string[]>([
"All"
]);


const [sort,setSort]=useState("");



const handleCategory=(cat:string)=>{

if(cat==="All"){
 setCategories(["All"]);
 return;
}


let updated=[...categories];


updated=updated.filter(
 item=>item!=="All"
);


if(updated.includes(cat)){
 updated=updated.filter(
 item=>item!==cat
 )
}
else{
 updated.push(cat)
}


setCategories(updated);

}





let filteredProducts=productData.filter(product=>{


const searchMatch=
product.title
.toLowerCase()
.includes(search.toLowerCase());



const categoryMatch=
categories.includes("All") ||
categories.includes(product.category);


return searchMatch && categoryMatch;


});



if(sort==="low"){
filteredProducts.sort(
(a,b)=>a.price-b.price
)
}


if(sort==="high"){
filteredProducts.sort(
(a,b)=>b.price-a.price
)
}



return (

<div className="products-page">


<h1>
Our Products
</h1>


<div className="product-toolbar">


<div></div>


<div className="sort-box">

<label>
Sort By:
</label>

<select
value={sort}
onChange={(e)=>setSort(e.target.value)}
>

<option value="">
Select Filter
</option>

<option value="low">
Price Low to High
</option>

<option value="high">
Price High to Low
</option>

</select>


</div>


</div>



<div className="products-wrapper">



{/* FILTER */}

<aside className="filter-box">


<div className="search-box">

<input
placeholder="Search products..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

</div>



<h3>
Category's
</h3>



<label>
<input
type="checkbox"
checked={categories.includes("All")}
onChange={()=>handleCategory("All")}
/>
All
</label>



<label>
<input
type="checkbox"
checked={categories.includes("eCommerce")}
onChange={()=>handleCategory("eCommerce")}
/>
eCommerce
</label>



<label>
<input
type="checkbox"
checked={categories.includes("Education")}
onChange={()=>handleCategory("Education")}
/>
Education
</label>



<label>
<input
type="checkbox"
checked={categories.includes("Technology")}
onChange={()=>handleCategory("Technology")}
/>
Technology
</label>



</aside>





{/* PRODUCTS */}

<section className="product-grid">


{
filteredProducts.map(product=>(


<div className="product-card"
key={product.id}
>


<div className="discount">
50% OFF
</div>



<img
src={product.image}
alt={product.title}
/>


<h3>
{product.title}
</h3>


<div className="price">

₹{product.price}.00


{
product.oldPrice &&
<span>
₹{product.oldPrice}.00
</span>
}


</div>



<p>
{product.sales} Sales
</p>



<div className="bottom">

<div className="rating">
★★★★★
</div>


<button>
More Info
</button>


</div>



</div>


))
}



</section>



</div>


</div>


)


}


export default Products;
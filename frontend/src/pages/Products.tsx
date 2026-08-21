import { useState } from "react";

import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";

import buysell from "../assets/images/buysell.png";
import news from "../assets/images/news.png";
import astrology from "../assets/images/astrology.jpg";


interface Product {
    id:number;
    title:string;
    category:string;
    price:number;
    oldPrice?:number;
    discount?:string;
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
        discount:"50% OFF",
        sales:543,
        image:buysell
    },


    {
        id:2,
        title:"TD News",
        category:"Technology",
        price:6500,
        oldPrice:13000,
        discount:"50% OFF",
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
    }

];


const Products =()=>{


const [search,setSearch] = useState("");

const [categories,setCategories] = useState<string[]>([
    "All"
]);


const [sort,setSort] = useState("");



const handleCategory = (category:string)=>{

    if(category==="All"){

        setCategories(["All"]);
        return;

    }


    let updated=[...categories];


    updated = updated.filter(
        item=>item !== "All"
    );


    if(updated.includes(category)){

        updated = updated.filter(
            item=>item !== category
        );

    }else{

        updated.push(category);

    }


    if(updated.length===0){

        updated.push("All");

    }


    setCategories(updated);

};





let filteredProducts = productData.filter(product=>{


    const searchMatch =
    product.title
    .toLowerCase()
    .includes(
        search.toLowerCase()
    );


    const categoryMatch =
    categories.includes("All") ||
    categories.includes(product.category);


    return searchMatch && categoryMatch;


});



if(sort==="low"){

    filteredProducts.sort(
        (a,b)=>a.price-b.price
    );

}


if(sort==="high"){

    filteredProducts.sort(
        (a,b)=>b.price-a.price
    );

}




return (

<>

<Header />


<section className="py-16 bg-white">

<div className="max-w-7xl mx-auto px-5">


<h1 className="text-center text-4xl md:text-5xl font-bold mb-12">
    Our Products
</h1>



<div className="flex justify-end mb-8">


<div className="flex items-center gap-3">

<label className="font-medium">
Sort By:
</label>


<select

className="border rounded-lg px-4 py-2"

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





<div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">





{/* FILTER */}


<aside className="bg-gray-100 rounded-xl p-5 h-fit">


<input

type="text"

placeholder="Search products..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

className="w-full border rounded-lg px-4 py-3 mb-6 outline-none"

 />



<h3 className="text-xl font-semibold mb-4">
Category
</h3>



{

[
"All",
"eCommerce",
"Education",
"Technology"

].map((category)=>(


<label 
key={category}
className="flex items-center gap-3 mb-4 cursor-pointer"
>


<input

type="checkbox"

checked={categories.includes(category)}

onChange={()=>handleCategory(category)}

className="w-4 h-4"

/>


<span>
{category}
</span>


</label>


))


}


</aside>






{/* PRODUCTS */}



<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">



{

filteredProducts.length > 0 ?


filteredProducts.map(product=>(


<div

key={product.id}

className="border rounded-xl p-4 relative hover:shadow-lg transition"


>

{
product.discount && (

<div className="absolute top-0 left-0 bg-red-600 text-white text-xs px-3 py-1 rounded-br-lg">
    {product.discount}
</div>

)
}




<img src={product.image} alt={product.title} className="w-full h-48 object-contain mb-5" />



<h3 className="text-xl font-semibold mb-3"> {product.title} </h3>




<div className="text-xl font-bold"> ₹{product.price}.00
{

product.oldPrice &&

<span className="text-sm text-gray-400 line-through ml-3">

₹{product.oldPrice}.00

</span>

}


</div>



<p className="text-gray-500 mt-2">

{product.sales} Sales

</p>





<div className="flex justify-between items-center mt-5">


<div className="text-yellow-400">

★★★★★

</div>



<button className="border border-gray-900 rounded-full px-5 py-2 hover:bg-black hover:text-white transition">

More Info

</button>



</div>



</div>


))


:

<p className="text-xl">
No Products Found
</p>


}



</div>


</div>


</div>


</section>


<Footer />

</>

)


}


export default Products;
import logo1 from "../../assets/images/Logo-1.svg";
import logo2 from "../../assets/images/Logo-2.svg";


function MarqueeLogos(){


const logos=[
logo1,
logo2,
logo1,
logo2
]


return (

<section className="mrq-main-section">

<div className="container">


<div className="mrq-in-section">


<div className="mq-box-in">


{
logos.map((item,index)=>(

<div className="mq-img-in" key={index}>

<img src={item}/>

</div>

))
}


</div>


</div>


</div>


</section>

)

}


export default MarqueeLogos;
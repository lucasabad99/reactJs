export default function Item( props ) {
    console.log(props.title, props.price);
const texto = `soy el producto ${props.title}`
return <div>
<img 
src= {props.img}
alt="Remera roja" 
width= "200"/>
<h4> titulo: {props.title}</h4>
<p>price: {props.price}</p>
<button>Ver detalle</button>
<small>{texto}</small>
</div>
}

// * REUTILIZABLE
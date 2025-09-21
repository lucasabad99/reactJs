import Item from "./Item";

function ItemListContainer(){
return(
    <section className = "itemList">
        <h3>Nuestros productos</h3>
        <Item img= "https://www.mandragorastore.com/wp-content/uploads/2020/10/Desarrollo-Web-Camiseta-JavaScript-Rojo-Cereza.jpg "title= "Remera roja Js" price="100" />
        <Item img= "https://http2.mlstatic.com/D_NQ_NP_918625-MLA84442117389_052025-O.webp"title= "remera azul" price="200"/>      
        </section>
)
}

export default ItemListContainer;
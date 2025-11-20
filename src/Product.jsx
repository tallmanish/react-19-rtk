import { useDispatch, useSelector } from "react-redux";
import AddToCart from "./AddToCart";
import { addItem, removeItem } from "./redux/slice";
import { useEffect } from "react";
import { fetchProducts } from "./redux/productSlice";

const Product = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchProducts());
    }, [])

    const productSelector = useSelector((state) => state.products.items);
    const cartSelector = useSelector((state) => state.cart.items);

    return (

        <div className="grid">
            {
                productSelector.map((items,index) => (
                    <div key={index} className="card">
                        <img src={items.thumbnail} />
                        <div className="content">
                            <div className="title">{items.title} </div>
                            <div className="brand">{items.brand} </div>
                            <div className="price">{items.price} </div>
                            <div className="rating">{items.rating} </div>
                            {
                                cartSelector.find(cartitem =>cartitem.id===items.id)?
                                 <button  onClick={()=> dispatch(removeItem(items))} className="remove-cart-btn">Remove from Cart</button> :
                                  <button onClick={()=> dispatch(addItem(items))} className="btn">Add to Cart</button>    
                            }
                            
                        </div>
                    </div>
                ))
            }

        </div>
    )
}

export default Product;
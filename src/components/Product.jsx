import "./Product.css"

const Product = ({ id, title, price, rating, image }) => {
    return (
        <>
            <div className="product">
                <p>{title}</p>
            </div>
        </>
    )
};

export default Product;
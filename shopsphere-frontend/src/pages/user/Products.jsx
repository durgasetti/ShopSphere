
import ProductCard from "../../components/user/ProductCard";
import { useEffect, useState } from "react";
import { getAllProducts } from "../../services/productService";

function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await getAllProducts();
            setProducts(response.data.content);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            

            <div className="container mt-5">
                <h2 className="mb-4">All Products</h2>

                <div className="row g-4">
                    {products.map((product) => (
                        <div className="col-md-3" key={product.id}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Products;
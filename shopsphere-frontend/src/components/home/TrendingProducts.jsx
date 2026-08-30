import ProductCard from "../user/ProductCard";

function TrendingProducts({ products }) {

    return (

        <section className="home-container">

            <div className="home-title">

                <h2>🔥 Trending Products</h2>

                <p>Most popular products this week</p>

            </div>

            <div className="home-grid">

                {products.slice(0, 8).map(product => (

                    <ProductCard
                        key={product.id}
                        product={product}
                    />

                ))}

            </div>

        </section>

    );

}

export default TrendingProducts;
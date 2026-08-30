import ProductCard from "../user/ProductCard";

function AIPicksSection({ products }) {

    const aiProducts = [...products]
        .sort((a, b) => b.price - a.price)
        .slice(0, 8);

    return (

        <section className="home-container">

            <div className="home-title">

                <h2>🤖 AI Picks For You</h2>

                <p>Our AI recommends these premium products</p>

            </div>

            <div className="home-grid">

                {

                    aiProducts.map(product => (

                        <ProductCard
                            key={product.id}
                            product={product}
                        />

                    ))

                }

            </div>

        </section>

    );

}

export default AIPicksSection;
import ProductCard from "../user/ProductCard";

function DealsSection({ products }) {

    const dealProducts = products.slice(8, 16);

    return (

        <section className="home-container">

            <div className="home-title">

                <h2>⚡ Deals of the Day</h2>

                <p>Limited time offers on popular products</p>

            </div>

            <div className="home-grid">

                {

                    dealProducts.map(product => (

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

export default DealsSection;
import { useEffect, useState } from "react";
import { getAllProducts } from "../../services/productService";

import HeroBanner from "../../components/home/HeroBanner";
import CategorySection from "../../components/home/CategorySection";
import TrendingProducts from "../../components/home/TrendingProducts";
import ProductCard from "../../components/user/ProductCard";

import "../../styles/Home.css";
import DealsSection from "../../components/home/DealsSection";
import AIPicksSection from "../../components/home/AIPicksSection";

function Home() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {

        try {

            const response = await getAllProducts();

            if (Array.isArray(response.data.content)) {

                setProducts(response.data.content);

            } else {

                setProducts([]);

            }

        } catch (error) {

            console.error(error);

            setProducts([]);

        }

    };

    return (

        <>

            {/* Hero Banner */}

            <HeroBanner />

            {/* Categories */}

            <CategorySection />

            {/* Trending Products */}

            <TrendingProducts products={products} />

            <DealsSection products={products} />
            <AIPicksSection products={products} />

            {/* Featured Products */}
           

            <section className="home-container">

                <div className="home-title">

                    <h2>⭐ Featured Products</h2>

                    <p>Explore all available products</p>

                </div>

                <div className="home-grid">

                    {

                        products.length > 0 ?

                            products.map(product => (

                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />

                            ))

                            :

                            <h3>No Products Found</h3>

                    }

                </div>

            </section>

        </>

    );

}

export default Home;
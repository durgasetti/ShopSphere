import "./HeroBanner.css";

function HeroBanner() {
    return (
        <section className="hero">

            <div className="hero-left">

                <span className="hero-tag">
                    🚀 AI Powered Shopping Platform
                </span>

                <h1>
                    Shop Smarter,
                    <br />
                    Not Harder.
                </h1>

                <p>
                    Discover millions of products with AI-powered
                    recommendations, smart comparisons and personalized
                    shopping experience.
                </p>

                <div className="hero-buttons">

                    <button className="shop-btn">
                        Shop Now
                    </button>

                    <button className="ai-hero-btn">
                        Ask AI
                    </button>

                </div>

            </div>

            <div className="hero-right">

                <img
                    src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=900"
                    alt="Shopping"
                />

            </div>

        </section>
    );
}

export default HeroBanner;
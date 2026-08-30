import "./CategorySection.css";

import {
    FaMobileAlt,
    FaLaptop,
    FaTshirt,
    FaHeadphones,
    FaGamepad,
    FaHome,
    FaHeartbeat,
    FaBook
} from "react-icons/fa";

const categories = [
    {
        icon: <FaMobileAlt />,
        title: "Mobiles"
    },
    {
        icon: <FaLaptop />,
        title: "Laptops"
    },
    {
        icon: <FaTshirt />,
        title: "Fashion"
    },
    {
        icon: <FaHeadphones />,
        title: "Electronics"
    },
    {
        icon: <FaGamepad />,
        title: "Gaming"
    },
    {
        icon: <FaHome />,
        title: "Home"
    },
    {
        icon: <FaHeartbeat />,
        title: "Health"
    },
    {
        icon: <FaBook />,
        title: "Books"
    }
];

function CategorySection() {

    return (

        <section className="category-section">

            <h2>Shop by Category</h2>

            <div className="category-grid">

                {
                    categories.map((category, index) => (

                        <div
                            className="category-card"
                            key={index}
                        >

                            <div className="category-icon">

                                {category.icon}

                            </div>

                            <h5>{category.title}</h5>

                        </div>

                    ))
                }

            </div>

        </section>

    );

}

export default CategorySection;
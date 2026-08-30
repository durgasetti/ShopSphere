import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AIAssistant.css";

function AIAssistant({ isOpen, onClose }) {

    const navigate = useNavigate();

    const [message, setMessage] = useState("");

    const [messages, setMessages] = useState([
        {
            sender: "bot",
            text: "👋 Welcome to ShopSphere AI!",
            products: []
        }
    ]);

    if (!isOpen) return null;

    const sendMessage = async () => {

        if (!message.trim()) return;

        const userMessage = message;

        setMessages(prev => [
            ...prev,
            {
                sender: "user",
                text: userMessage
            }
        ]);

        setMessage("");

        try {

            const { data } = await axios.post(
                "http://localhost:8080/api/ai/chat",
                {
                    message: userMessage
                }
            );

            setMessages(prev => [
                ...prev,
                {
                    sender: "bot",
                    text: data.message,
                    products: data.products || []
                }
            ]);

        } catch (e) {

            setMessages(prev => [
                ...prev,
                {
                    sender: "bot",
                    text: "Unable to connect to AI server.",
                    products: []
                }
            ]);

        }

    };

    const openProduct = (id) => {

        onClose();

        navigate(`/products/${id}`);

    };

    return (

        <div className="ai-overlay">

            <div className="ai-container">

                <div className="ai-header">

                    <h2>🤖 ShopSphere AI</h2>

                    <button onClick={onClose}>
                        ✖
                    </button>

                </div>

                <div className="ai-body">

                    {

                        messages.map((msg, index) => (

                            <div
                                key={index}
                                className={`ai-message ${msg.sender === "bot" ? "ai-bot" : "ai-user"}`}
                            >

                                <div>{msg.text}</div>

                                {

                                    msg.products &&
                                    msg.products.length > 0 &&

                                    <div className="ai-products">

                                        {

                                            msg.products.map(product => (

                                                <div
                                                    className="ai-product-card"
                                                    key={product.id}
                                                >

                                                    <img
                                                        src={product.imageUrl}
                                                        alt={product.name}
                                                    />

                                                    <h4>{product.name}</h4>

                                                    <p>{product.brand}</p>

                                                    <h3>
                                                        ₹{product.price}
                                                    </h3>

                                                    <button
                                                        onClick={() => openProduct(product.id)}
                                                    >
                                                        View Product
                                                    </button>

                                                </div>

                                            ))

                                        }

                                    </div>

                                }

                            </div>

                        ))

                    }

                </div>

                <div className="ai-input">

                    <input
                        value={message}
                        placeholder="Ask ShopSphere AI..."
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                sendMessage();
                            }
                        }}
                    />

                    <button onClick={sendMessage}>
                        Send
                    </button>

                </div>

            </div>

        </div>

    );

}

export default AIAssistant;
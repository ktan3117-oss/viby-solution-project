
import { ShoppingBag, ArrowUpRight } from "lucide-react";

const products = [
    {
        name: "Herbal Hair Oil",
        category: "HAIR CARE",
        description: "A nourishing blend inspired by traditional Ayurvedic hair rituals.",
        price: "₹449",
        image:
            "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=700&q=85",
        tag: "BESTSELLER",
    },
    {
        name: "Botanical Face Serum",
        category: "SKIN CARE",
        description: "A gentle botanical addition to your everyday skincare routine.",
        price: "₹599",
        image:
            "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700&q=85",
        tag: "DAILY RITUAL",
    },
    {
        name: "Herbal Wellness Blend",
        category: "DAILY WELLNESS",
        description: "A thoughtfully crafted herbal blend for your wellness shelf.",
        price: "₹399",
        image:
            "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=700&q=85",
        tag: "NATURAL CARE",
    },
    {
        name: "Ayurvedic Body Oil",
        category: "BODY CARE",
        description: "Make self-care a calming part of your daily routine.",
        price: "₹499",
        image:
            "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700&q=85",
        tag: "SELF CARE",
    },
];

function ShopSection() {
    return (
        <section className="shop-section" id="shop">
            <div className="shop-container">
                <div className="shop-heading">
                    <div>
                        <span className="section-eyebrow">THE AURA COLLECTION</span>
                        <h2>
                            Little rituals.
                            <br />
                            <em>Meaningful wellness.</em>
                        </h2>
                    </div>

                    <div className="shop-heading-right">
                        <p>
                            Explore thoughtfully selected wellness essentials
                            inspired by the wisdom of Ayurveda.
                        </p>
                        <a href="#shop-products" className="shop-view-link">
                            EXPLORE COLLECTION <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>

                <div className="shop-categories">
                    <span>ALL PRODUCTS</span>
                    <span>SKIN & HAIR</span>
                    <span>BODY CARE</span>
                    <span>DAILY WELLNESS</span>
                    <span>HERBAL ESSENTIALS</span>
                </div>

                <div className="shop-grid" id="shop-products">
                    {products.map((product) => (
                        <article className="shop-card" key={product.name}>
                            <div className="shop-image-wrap">
                                <img src={product.image} alt={product.name} />
                                <span className="shop-tag">{product.tag}</span>
                                <button
                                    className="shop-cart-button"
                                    type="button"
                                    aria-label={`Add ${product.name} to bag`}
                                    onClick={() =>
                                        alert("Shopping cart functionality will be added soon.")
                                    }
                                >
                                    <ShoppingBag size={18} />
                                </button>
                            </div>

                            <div className="shop-product-info">
                                <span className="shop-product-category">
                                    {product.category}
                                </span>
                                <div className="shop-product-title">
                                    <h3>{product.name}</h3>
                                    <span>{product.price}</span>
                                </div>
                                <p>{product.description}</p>
                                <button
                                    className="shop-add-link"
                                    type="button"
                                    onClick={() =>
                                        alert("Shopping cart functionality will be added soon.")
                                    }
                                >
                                    ADD TO BAG <ArrowUpRight size={15} />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="shop-bottom">
                    <span>ROOTED IN NATURE. CHOSEN WITH CARE.</span>
                    <span>✳</span>
                </div>
            </div>
        </section>
    );
}

export default ShopSection;

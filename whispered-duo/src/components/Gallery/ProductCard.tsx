import React from 'react';

interface ProductCardProps {
    title: string;
    description: string;
    imageUrl: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ title, description, imageUrl }) => {
    return (
        <div className="product-card">
            <img src={imageUrl} alt={title} className="product-image" />
            <h3 className="product-title">{title}</h3>
            <p className="product-description">{description}</p>
        </div>
    );
};

export default ProductCard;
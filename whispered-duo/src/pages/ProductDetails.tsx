import React from 'react';

const ProductDetails: React.FC<{ productId: string }> = ({ productId }) => {
    // Placeholder for product data
    const [product, setProduct] = React.useState<any>(null);

    React.useEffect(() => {
        // Fetch product details based on productId
        const fetchProductDetails = async () => {
            try {
                const response = await fetch(`/api/products/${productId}`);
                const data = await response.json();
                setProduct(data);
            } catch (error) {
                console.error('Error fetching product details:', error);
            }
        };

        fetchProductDetails();
    }, [productId]);

    if (!product) {
        return <div>Loading...</div>;
    }

    return (
        <div className="product-details">
            <h1>{product.title}</h1>
            <img src={product.imageUrl} alt={product.title} />
            <p>{product.description}</p>
            <p>Price: ${product.price}</p>
        </div>
    );
};

export default ProductDetails;
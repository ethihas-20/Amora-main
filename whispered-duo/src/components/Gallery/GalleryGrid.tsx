import React from 'react';
import './GalleryGrid.css'; // Assuming you have a CSS file for styling

const GalleryGrid = ({ images }) => {
    return (
        <div className="gallery-grid">
            {images.map((image, index) => (
                <div key={index} className="gallery-item">
                    <img src={image.src} alt={image.alt} />
                    <div className="gallery-item-details">
                        <h3>{image.title}</h3>
                        <p>{image.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default GalleryGrid;
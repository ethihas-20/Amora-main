import React, { useState, useEffect } from 'react';
import { uploadImage, deleteImage, fetchImages } from '../../services/imageService';

const ImageManager: React.FC = () => {
    const [images, setImages] = useState<File[]>([]);
    const [selectedImage, setSelectedImage] = useState<File | null>(null);

    useEffect(() => {
        const loadImages = async () => {
            const fetchedImages = await fetchImages();
            setImages(fetchedImages);
        };
        loadImages();
    }, []);

    const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            const file = event.target.files[0];
            await uploadImage(file);
            setImages([...images, file]);
        }
    };

    const handleImageDelete = async (image: File) => {
        await deleteImage(image);
        setImages(images.filter(img => img !== image));
    };

    return (
        <div>
            <h2>Image Manager</h2>
            <input type="file" onChange={handleImageUpload} />
            <div>
                {images.map((image, index) => (
                    <div key={index}>
                        <img src={URL.createObjectURL(image)} alt={`Uploaded ${index}`} width="100" />
                        <button onClick={() => handleImageDelete(image)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageManager;
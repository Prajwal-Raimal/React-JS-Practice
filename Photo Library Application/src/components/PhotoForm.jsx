
import { useState } from 'react';

function PhotoForm({ onAdd, onClose }) {

    const [title, setTitle] = useState("");

    const [imageUrl, setImageUrl] = useState("");


    const handleSubmit = (e) => {

        e.preventDefault();

        if (!title.trim() || !imageUrl.trim()) {
            return;
        }

        onAdd({
            title: title.trim(),
            imageUrl: imageUrl.trim()
        });

        setTitle("");
        setImageUrl("");

    };


    return (

        <div
            className="modal-overlay"
            onClick={onClose}
        >

            <div
                className="photo-form"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="modal-header">

                    <h2>Add New Photo</h2>

                    <button
                        className="close-btn"
                        type="button"
                        onClick={onClose}
                    >
                        ×
                    </button>

                </div>


                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>Photo Title</label>

                        <input
                            type="text"
                            placeholder="Enter photo title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label>Image URL</label>

                        <input
                            type="url"
                            placeholder="Enter image URL"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            required
                        />

                    </div>


                    <div className="form-buttons">

                        <button
                            type="submit"
                            className="save-btn"
                        >
                            Add Photo
                        </button>

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default PhotoForm;

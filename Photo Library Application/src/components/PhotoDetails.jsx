
function PhotoDetails({ photo, isFavorite, onClose }) {

    if (!photo) {
        return null;
    }

    return (

        <div
            className="modal-overlay"
            onClick={onClose}
        >

            <div
                className="photo-details"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="modal-header">

                    <h2>Photo Details</h2>

                    <button
                        className="close-btn"
                        onClick={onClose}
                    >
                        ×
                    </button>

                </div>


                <img
                    src={photo.imageUrl}
                    alt={photo.title}
                />


                <div className="details-info">

                    <h3>{photo.title}</h3>

                    <p>
                        Photo ID: {photo.id}
                    </p>

                    <p>
                        Status: {isFavorite ? "❤️ Favorite" : "Normal Photo"}
                    </p>

                </div>


                <button
                    className="details-close-btn"
                    onClick={onClose}
                >
                    Close
                </button>

            </div>

        </div>

    );

}

export default PhotoDetails;

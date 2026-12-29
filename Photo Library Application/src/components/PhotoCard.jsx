
function PhotoCard({
    photo,
    isFavorite,
    onToggleFavorite,
    onDelete,
    onView
}) {

    return (

        <div className="photo-card">

            <div
                className="photo-image"
                onClick={() => onView(photo)}
            >

                <img
                    src={photo.imageUrl}
                    alt={photo.title}
                />

                <div className="photo-actions">

                    <button
                        className={isFavorite ? "favorite active" : "favorite"}
                        title="Add or remove favorite"
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(photo.id);
                        }}
                    >
                        {isFavorite ? "❤️" : "♡"}
                    </button>

                    <button
                        className="delete-btn"
                        title="Delete photo"
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete(photo.id);
                        }}
                    >
                        🗑️
                    </button>

                </div>

            </div>


            <div className="photo-info">

                <h3>{photo.title}</h3>

                <button
                    className="view-btn"
                    onClick={() => onView(photo)}
                >
                    View Details
                </button>

            </div>

        </div>

    );

}

export default PhotoCard;

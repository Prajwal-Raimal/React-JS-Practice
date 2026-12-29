
import PhotoCard from './PhotoCard';

function PhotoGrid() {

    const photos = [
        {
            id: 1,
            title: "Beautiful Mountains",
            imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600"
        },
        {
            id: 2,
            title: "Nature Landscape",
            imageUrl: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600"
        },
        {
            id: 3,
            title: "Ocean View",
            imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600"
        },
        {
            id: 4,
            title: "Forest Beauty",
            imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600"
        },
        {
            id: 5,
            title: "City View",
            imageUrl: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600"
        },
        {
            id: 6,
            title: "Desert Landscape",
            imageUrl: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600"
        }
    ];

    return (

        <div className="photo-grid">

            {photos.map((photo) => (

                <PhotoCard
                    key={photo.id}
                    photo={photo}
                />

            ))}

        </div>

    );

}

export default PhotoGrid;

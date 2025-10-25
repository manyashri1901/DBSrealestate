import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api.js";

export default function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    api.get(`/properties/${id}`)
      .then(res => setProperty(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!property) return <div>Loading...</div>;

  const getImageUrl = (imagePath) => !imagePath ? "/placeholder.jpg" : imagePath.startsWith("http") ? imagePath : `http://localhost:5000${imagePath}`;

  return (
    <div>
      <h2>{property.title}</h2>
      <img src={getImageUrl(property.image)} alt={property.title} style={{ maxWidth: "400px" }} />
      <p>{property.location}</p>
      <p>₹{property.price}</p>
      <p>{property.description}</p>
      <iframe
        title="map"
        width="100%"
        height="300"
        src={`https://www.google.com/maps?q=${encodeURIComponent(property.location)}&output=embed`}
      />
    </div>
  );
}

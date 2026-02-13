import { Carousel } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const cities = [
  {
    name: "Roma",
    url: "https://assets.voxcity.com/uploads/blog_images/What-is-the-first-place-to-visit-when-you-travel-to-Rome_original.jpg",
  },
  {
    name: "Parigi",
    url: "https://allemandich.it/wp-content/uploads/2023/03/Parigi-2-min-1024x683.jpg",
  },
  {
    name: "Londra",
    url: "https://londra.io/wp-content/uploads/2021/10/Londra.jpg",
  },
  {
    name: "New York",
    url: "https://i.natgeofe.com/k/5b396b5e-59e7-43a6-9448-708125549aa1/new-york-statue-of-liberty.jpg",
  },
  {
    name: "Tokyo",
    url: "https://img.static-kl.com/transform/216337e7-bfe5-4aa6-9c9e-180c3e5ac6a2/",
  },
  {
    name: "Madrid",
    url: "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/bltdb42d0af0dddb0dd/65006732539fa162b64ae755/0_-_BCC-2023-MADRID-LANDMARKS-0.webp?fit=crop&disable=upscale&auto=webp&quality=60&crop=smart",
  },
  {
    name: "Berlino",
    url: "https://images.lonelyplanetitalia.it/uploads/veduta-della-skyline-di-berlino-cpatinoshutterstoc-628.jpg?q=80&p=slider&s=b54af11e23f338b10a8117ec6e1d45ef",
  },
  {
    name: "Amsterdam",
    url: "https://www.columbusassicurazioni.it/media/3mik55uh/amsterdam.webp",
  },
  {
    name: "Sydney",
    url: "https://upload.wikimedia.org/wikipedia/commons/5/53/Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg",
  },
  {
    name: "Dubai",
    url: "https://media.cntravellerme.com/photos/68b6f73e5582520a305ec87b/16:9/w_2560%2Cc_limit/1225427289",
  },
];

const CityCarousel = () => {
  const navigate = useNavigate();

  return (
    <Carousel interval={3000} className="rounded-4 overflow-hidden shadow-lg">
      {cities.map((city, index) => (
        <Carousel.Item key={index}>
          <div
            className="d-flex justify-content-center align-items-center"
            style={{
              height: "clamp(300px, 60vh, 600px)",
              position: "relative",
              backgroundColor: "#222",
            }}
          >
            <img
              src={city.url}
              alt={city.name}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                zIndex: 1,
              }}
            />

            <h2
              className="text-white fw-bold text-uppercase"
              onClick={() => navigate(`/details/${city.name}`)}
              style={{
                zIndex: 3,
                fontSize: "clamp(2.5rem, 8vw, 5rem)",
                cursor: "pointer",
                textShadow: "0px 0px 20px rgba(0,0,0,0.8), 2px 2px 5px rgba(0,0,0,1)",
                padding: "10px 20px",
              }}
            >
              {city.name}
            </h2>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default CityCarousel;

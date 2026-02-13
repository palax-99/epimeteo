import { Carousel } from "react-bootstrap";

const ForecastCarousel = ({ day, data }) => {
  return (
    <>
      <h4 className="mt-4">{day}</h4>

      <Carousel interval={null}>
        {data.map((item, index) => (
          <Carousel.Item key={index}>
            <div
              style={{
                height: "250px",
                backgroundColor: "#20c997",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <h5>{item.dt_txt.split(" ")[1]}</h5>
              <p>🌡 {item.main.temp}°C</p>
              <p>☁ {item.weather[0].description}</p>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </>
  );
};

export default ForecastCarousel;

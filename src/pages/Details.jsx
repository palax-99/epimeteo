import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import ForecastCarousel from "../components/ForecastCarousel";

const API_KEY = "8ad5543fb66e354570aaaaac8d325358";

const Details = () => {
  const { city } = useParams();
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`)
      .then((res) => res.json())
      .then((data) => {
        if (data.list) {
          setForecast(data.list);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [city]);

  const groupedByDay = forecast.reduce((acc, item) => {
    const date = item.dt_txt.split(" ")[0];
    if (!acc[date]) acc[date] = [];
    acc[date].push(item);
    return acc;
  }, {});

  const days = Object.keys(groupedByDay).slice(0, 5);

  return (
    <Container fluid className="mt-4 px-3 px-md-5">
      <Row>
        <Col xs={12}>
          <h2 className="text-center mb-4 display-6">Previsioni per {city}</h2>
        </Col>
      </Row>

      {loading && (
        <Row className="justify-content-center">
          <Col xs="auto">
            <Spinner animation="border" />
          </Col>
        </Row>
      )}

      {!loading &&
        days.map((day, index) => (
          <Row key={index} className="mb-5">
            <Col xs={12}>
              <ForecastCarousel day={day} data={groupedByDay[day]} />
            </Col>
          </Row>
        ))}
    </Container>
  );
};

export default Details;

import { Container, Row, Col } from "react-bootstrap";
import CityCarousel from "../components/CityCarousel";

const Home = () => {
  return (
    <Container fluid className="mt-4 px-3 px-md-5">
      <Row>
        <Col xs={12}>
          <h1 className="text-center mb-4">Benvenuto su EpiMeteo</h1>
        </Col>
      </Row>

      <Row>
        <Col xs={12}>
          <CityCarousel />
        </Col>
      </Row>
    </Container>
  );
};

export default Home;

import { Container } from "react-bootstrap";

const CustomFooter = () => {
  return (
    <footer className="bg-dark text-light text-center py-3 mt-5">
      <Container>
        <p>© 2026 EpiMeteo - Powered by OpenWeatherMap</p>
      </Container>
    </footer>
  );
};

export default CustomFooter;

import Card from './components/Card';

const App = () => {
  return (
    <div className="container py-5">
      <div className="row g-4">
        {/* Карточка 1 */}
        <div className="col-md-6 col-lg-4">
          <Card>
            <Card.ImgPlaceholder text="Image cap" position="top" />
            <Card.Body>
              <Card.Title>Card title</Card.Title>
              <Card.Text>
                Some quick example text to build on the card title.
              </Card.Text>
              <Card.Button href="#">Go somewhere</Card.Button>
            </Card.Body>
          </Card>
        </div>

        {/* Карточка 2 */}
        <div className="col-md-6 col-lg-4">
          <Card>
            <Card.Body>
              <Card.Title as="h4">Special title treatment</Card.Title>
              <Card.Text>
                With supporting text below as a natural lead-in.
              </Card.Text>
              <Card.Button>Go somewhere</Card.Button>
            </Card.Body>
          </Card>
        </div>

        {/* Карточка 3 */}
        <div className="col-md-6 col-lg-4">
          <Card>
            <Card.Header>Featured</Card.Header>
            <Card.Body>
              <Card.Title>Special title treatment</Card.Title>
              <Card.Text>
                With supporting text below as a natural lead-in.
              </Card.Text>
              <Card.Button>Go somewhere</Card.Button>
            </Card.Body>
            <Card.Footer>
              <small className="text-muted">Last updated 3 mins ago</small>
            </Card.Footer>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default App;
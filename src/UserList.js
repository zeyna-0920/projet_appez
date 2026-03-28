import React, { useState, useEffect } from 'react';
import axios from 'axios';
// Importation des composants React-Bootstrap
import { Container, Row, Col, Card, Form, InputGroup, Spinner, Alert } from 'react-bootstrap';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // Ajout d'un état d'erreur

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        // Simuler un léger délai pour voir le Spinner (optionnel)
        // await new Promise(resolve => setTimeout(resolve, 800)); 
        setListOfUser(response.data);
      } catch (err) {
        setError("Impossible de récupérer la liste des utilisateurs.");
        console.error("Erreur API:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Filtrage
  const filteredUsers = listOfUser.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- États d'affichage ---

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </Spinner>
        <p className="mt-2 text-muted">Récupération des données...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          <Alert.Heading>Erreur détectée !</Alert.Heading>
          <p>{error}</p>
        </Alert>
      </Container>
    );
  }

  // --- Rendu Principal ---
  return (
    <Container className="py-5">
      <h1 className="text-center mb-5 text-dark fw-bold">Répertoire Collaborateurs</h1>

      {/* Barre de recherche améliorée avec InputGroup */}
      <Row className="justify-content-center mb-5">
        <Col md={8} lg={6}>
          <Form.Group>
            <InputGroup className="shadow-sm">
              <InputGroup.Text id="search-icon">🔍</InputGroup.Text>
              <Form.Control
                size="lg"
                type="text"
                placeholder="Rechercher par nom ou email..."
                aria-label="Rechercher"
                aria-describedby="search-icon"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </InputGroup>
            <Form.Text className="text-muted ms-2">
              {filteredUsers.length} collaborateur(s) correspondant(s).
            </Form.Text>
          </Form.Group>
        </Col>
      </Row>

      {/* Liste des cartes d'utilisateurs */}
      <Row>
        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <Col key={user.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <Card className="h-100 shadow border-0 hover-effect"> {/* Note: hover-effect nécessite un peu de CSS personnalisé */}
                <Card.Header className="bg-primary text-white text-center fw-bold text-truncate">
                  {user.name}
                </Card.Header>
                <Card.Body className="d-flex flex-column">
                  <Card.Subtitle className="mb-3 text-center">
                    <span className="badge bg-light text-primary rounded-pill">@{user.username}</span>
                  </Card.Subtitle>
                  
                  <Card.Text className="flex-grow-1">
                    <i className="bi bi-envelope-fill text-muted me-2"></i><strong>Email:</strong><br/>
                    <span className="text-truncate d-block ms-4">{user.email}</span><br/>
                    
                    <i className="bi bi-geo-alt-fill text-muted me-2"></i><strong>Ville:</strong><br/>
                    <span className="ms-4">{user.address.city}</span>
                  </Card.Text>
                  
                </Card.Body>
                <Card.Footer className="bg-white border-0 text-center pb-3">
                    <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm w-100">
                       Voir Site Web
                    </a>
                </Card.Footer>
              </Card>
            </Col>
          ))
        ) : (
          <Col xs={12}>
            <Alert variant="warning" className="text-center">
              <Alert.Heading>Aucun résultat</Alert.Heading>
              Aucun collaborateur ne correspond à "<strong>{searchTerm}</strong>".
            </Alert>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default UserList;
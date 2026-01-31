import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { predefinedRecipes } from '../components/predefinedRecipes';

// Predefined recipes data
// const predefinedRecipes = [
//   {
//     _id: '1',
//     title: 'Classic Margherita Pizza',
//     ingredients: ['Pizza dough', 'Tomato sauce', 'Fresh mozzarella', 'Basil leaves'],
//     cookingTime: '30 mins',
//     difficulty: 'Medium'
//   },
//   {
//     _id: '2',
//     title: 'Vegetable Stir Fry',
//     ingredients: ['Bell peppers', 'Broccoli', 'Carrots', 'Soy sauce'],
//     cookingTime: '20 mins',
//     difficulty: 'Easy'
//   },
//   {
//     _id: '3',
//     title: 'Chocolate Chip Cookies',
//     ingredients: ['Flour', 'Butter', 'Chocolate chips', 'Sugar'],
//     cookingTime: '25 mins',
//     difficulty: 'Easy'
//   }
// ];

// const BrowseRecipes = () => {
//   return (
//     <Container className="my-4">
//       <h2 className="mb-4">Browse Recipes</h2>
//       <Row xs={1} md={2} lg={3} className="g-4">
//         {predefinedRecipes.map(recipe => (
//           <Col key={recipe._id}>
//             <Card className="h-100">
//               <Card.Body>
//                 <Card.Title>{recipe.title}</Card.Title>
//                 <Card.Subtitle className="mb-2 text-muted">
//                   {recipe.cookingTime} | {recipe.difficulty}
//                 </Card.Subtitle>
//                 <Card.Text>
//                   <strong>Ingredients:</strong> {recipe.ingredients.join(', ')}
//                 </Card.Text>
//               </Card.Body>
//               <Card.Footer>
//                 <Button 
//                   as={Link} 
//                   to={`/recipe/${recipe._id}`}
//                   variant="primary"
//                   size="sm"
//                 >
//                   View Recipe
//                 </Button>
//               </Card.Footer>
//             </Card>
//           </Col>
//         ))}
//       </Row>
//     </Container>
//   );
// };

const BrowseRecipes = () => {
  return (
    <Container className="my-4">
      <h2 className="mb-4">Browse Recipes</h2>
      <Row xs={1} md={2} lg={3} className="g-4">
        {predefinedRecipes.map(recipe => (
          <Col key={recipe._id}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>{recipe.title}</Card.Title>
                <Card.Text className="text-muted">
                  ⏱️ {recipe.cookingTime} | ⚡ {recipe.difficulty}
                </Card.Text>
                <Card.Text>
                  <strong>Ingredients:</strong> {recipe.ingredients.slice(0, 3).join(', ')}...
                </Card.Text>
              </Card.Body>
              <Card.Footer>
                <Button 
                  as={Link} 
                  to={`/recipe/${recipe._id}`}
                  variant="primary"
                >
                  View Recipe
                </Button>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default BrowseRecipes;
import Card from 'react-bootstrap/Card';

function CategoryCards({ fileName, categoryName }) {
  return (
    <Card
      className="text-white"
      style={{ width: '250px', height: '200px' }}
    >
      <Card.Img
        src={fileName}
        alt={categoryName}
        style={{ height: '200px', objectFit: 'cover' }}
      />

      <Card.ImgOverlay
        style={{
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Card.Title style={{ fontSize: '30px' }}>
          {categoryName}
        </Card.Title>
      </Card.ImgOverlay>
    </Card>
  );
}

export default CategoryCards;

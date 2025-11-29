import React from "react";

const Explore = () => {
  const movies = [
    {
      id: 1,
      title: "The Godfather",
      img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Inception",
      img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&h=400&fit=crop"
    },
    {
      id: 3,
      title: "The Dark Knight",
      img: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=300&h=400&fit=crop"
    },
    {
      id: 4,
      title: "Pulp Fiction",
      img: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=300&h=400&fit=crop"
    },
    {
      id: 5,
      title: "Interstellar",
      img: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"
    }
  ];

  // Rasmlarni 2 marta takrorlash uchun
  const doubleMovies = [...movies, ...movies];

  return (
    <div style={{ 
      background: '#000', 
      padding: '60px 20px',
      overflow: 'hidden',
      paddingTop: '120px'
    }}>
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <h1 style={{ 
          color: '#fff', 
          fontSize: '2.5rem', 
          fontWeight: '700',
          marginBottom: '16px',
          justifyContent: 'space-between',
        }}>
          Explore our wide variety of categories
        </h1>
        <p style={{ 
          color: '#999', 
          fontSize: '1.1rem',
          maxWidth: '800px',
          margin: '0 auto 60px'
        }}>
          Whether you're looking for a comedy to make you laugh, a drama to make you think, or a documentary to learn something new
        </p>
      </div>

      <div style={{ 
        width: '100%',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <div style={{
          display: 'flex',
          gap: '20px',
          animation: 'scroll 30s linear infinite',
          width: 'fit-content'
        }}>
          {doubleMovies.map((movie, index) => (
            <div 
              key={index}
              style={{
                minWidth: '250px',
                background: '#111',
                borderRadius: '12px',
                overflow: 'hidden',
                transition: 'transform 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <img
                src={movie.img}
                alt={movie.title}
                style={{
                  width: '100%',
                  height: '350px',
                  objectFit: 'cover'
                }}
              />
              <h2 style={{
                color: '#fff',
                fontSize: '1.2rem',
                padding: '16px',
                margin: 0,
                textAlign: 'center'
              }}>
                {movie.title}
              </h2>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
};

export default Explore;
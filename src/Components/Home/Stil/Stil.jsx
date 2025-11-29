import React from 'react'

const Stil = () => {

    const movies1 = [
        "https://image.tmdb.org/t/p/w500/uS1AIL7I1Ycgs8PTfqUeN6jYNsQ.jpg", 
        "https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg", 
        "https://image.tmdb.org/t/p/w500/qYxdZlRLqX3CMLgD2TGDT09HeJK.jpg", 
        "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg", 
        "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
        "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg", 
        "https://image.tmdb.org/t/p/w500/qhb1qOilapbapxWQn9jtRCMwXJF.jpg", 
        "https://image.tmdb.org/t/p/w500/5ScPNT6fHtfYJeWBajZciPV3hEL.jpg"  
    ];

    const movies2 = [
        "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg", 
        "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg", 
        "https://image.tmdb.org/t/p/w500/clnyhPqj1SNgpAdeSS6a6fwE6Bo.jpg", 
        "https://image.tmdb.org/t/p/w500/pwpGv5RYOkQ8T91erXgfhLqNAHT.jpg", 
        "https://image.tmdb.org/t/p/w500/628Dep6AxEtDxjZoGP78TsOxYbK.jpg", 
        "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg", 
        "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg", 
        "https://image.tmdb.org/t/p/w500/8I37NtDffNV7AZlDa7uDvvqhovU.jpg"  
    ];

    const movies3 = [
        "https://image.tmdb.org/t/p/w500/kuf6dutpsT0vSVehic3EZIqkOBt.jpg", 
        "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg", 
        "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg", 
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwr7W2wozy8aJ3k1NPazME-mBAGtR_KO0LiQ&s", 
        "https://image.tmdb.org/t/p/w500/dIWwZW7dJJtqC6CgWzYkNVKIUm8.jpg", 
        "https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg", 
        "https://image.tmdb.org/t/p/w500/bQXAqRx2Fgc46uCVWgoPz5L5Dtr.jpg", 
        "https://image.tmdb.org/t/p/w500/iPTdZVGsngIYGiGI8mjKrAAyRfL.jpg"  
    ];
    const allMovies1 = [...movies1, ...movies1];
    const allMovies2 = [...movies2, ...movies2];
    const allMovies3 = [...movies3, ...movies3];

    return (
        <>
            <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          overflow-x: hidden;
        }

        .container {
          width: 100%;
          min-height: 100vh;
          background: #0a0a0a;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 20px;
          padding: 30px 0;
        }

        .rotating-bg {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 120%;
          height: 120%;
          transform: translate(-50%, -50%);
          animation: rotate 60s linear infinite;
          opacity: 0.15;
          z-index: 0;
        }

        @keyframes rotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        .movie-row {
          position: relative;
          z-index: 1;
          width: 100%;
          overflow: hidden;
        }

        .movies-scroll {
          display: flex;
          gap: 20px;
          animation: scrollLeft 30s linear infinite;
          width: fit-content;
        }

        .movies-scroll.row2 {
          animation: scrollLeft 35s linear infinite;
        }

        .movies-scroll.row3 {
          animation: scrollLeft 40s linear infinite;
        }

        @keyframes scrollLeft {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .movie-item {
          flex: 0 0 auto;
          width: 150px;
          height: 225px;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
        }

        .movie-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        @media (max-width: 768px) {
          .movie-item {
            width: 120px;
            height: 180px;
          }

          .container {
            gap: 20px;
            padding: 30px 0;
          }
        }
          
      `}</style>

            <div className="container">
                <div className="rotating-bg">
                    <svg width="100%" height="100%" viewBox="0 0 1000 1000">
                        <defs>
                            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#E50914', stopOpacity: 0.3 }} />
                                <stop offset="50%" style={{ stopColor: '#831010', stopOpacity: 0.2 }} />
                                <stop offset="100%" style={{ stopColor: '#E50914', stopOpacity: 0.3 }} />
                            </linearGradient>
                        </defs>
                        <circle cx="500" cy="500" r="400" fill="url(#grad1)" />
                        <circle cx="300" cy="300" r="200" fill="url(#grad1)" />
                        <circle cx="700" cy="700" r="250" fill="url(#grad1)" />
                    </svg>
                </div>

                <div className="movie-row">
                    <div className="movies-scroll row1">
                        {allMovies1.map((movie, index) => (
                            <div key={index} className="movie-item">
                                <img src={movie} alt={`Movie ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="movie-row">
                    <div className="movies-scroll row2">
                        {allMovies2.map((movie, index) => (
                            <div key={index} className="movie-item">
                                <img src={movie} alt={`Movie ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="movie-row">
                    <div className="movies-scroll row3">
                        {allMovies3.map((movie, index) => (
                            <div key={index} className="movie-item">
                                <img src={movie} alt={`Movie ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );


    
    return (
        <div className=""></div>

);
};



export default Stil
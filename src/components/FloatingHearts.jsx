import { Heart } from 'lucide-react';

const FloatingHearts = () => {
  return (
    <div className="floating-hearts">
      {[...Array(25)].map((_, index) => {
        const size = Math.random() * 20 + 10; // 10px to 30px
        const left = Math.random() * 100; // 0% to 100%
        const delay = Math.random() * 10; // 0s to 10s
        const duration = Math.random() * 5 + 7; // 7s to 12s
        
        return (
          <div 
            key={index} 
            className="heart"
            style={{
              left: `${left}%`,
              width: `${size}px`,
              height: `${size}px`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              color: index % 3 === 0 ? '#FF69B4' : index % 3 === 1 ? '#C71585' : '#FF1493'
            }}
          >
            <Heart 
              className="w-full h-full" 
              style={{ 
                opacity: Math.random() * 0.4 + 0.4,
                fill: index % 2 === 0 ? 'currentColor' : 'none'
              }} 
            />
          </div>
        );
      })}
    </div>
  );
};

export default FloatingHearts;
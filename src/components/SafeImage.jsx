import { useState } from 'react';
import { FALLBACK_FOOD_IMAGE } from '../utils/images';

const SafeImage = ({ src, alt, className = '', ...props }) => {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_FOOD_IMAGE);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (imgSrc !== FALLBACK_FOOD_IMAGE) {
          setImgSrc(FALLBACK_FOOD_IMAGE);
        }
      }}
      {...props}
    />
  );
};

export default SafeImage;

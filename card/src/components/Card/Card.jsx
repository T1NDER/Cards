import styles from './Card.module.scss';

const Card = ({ children, className = '', width = '18rem', ...props }) => {
  return (
    <div 
      className={`card ${styles.card} ${className}`} 
      style={{ width }}
      {...props}
    >
      {children}
    </div>
  );
};

Card.Img = ({ src, alt = 'Card image', position = 'top', className = '' }) => {
  const positionClass = position === 'top' ? 'card-img-top' : 'card-img-bottom';
  return (
    <img 
      src={src} 
      className={`card-img ${positionClass} ${styles.cardImg} ${className}`} 
      alt={alt}
    />
  );
};

Card.ImgPlaceholder = ({ text = 'Image cap', position = 'top', className = '' }) => {
  const positionClass = position === 'top' ? 'card-img-top' : 'card-img-bottom';
  return (
    <div className={`card-img ${positionClass} ${styles.cardImgPlaceholder} ${className}`}>
      {text}
    </div>
  );
};

Card.Body = ({ children, className = '', ...props }) => (
  <div className={`card-body ${styles.cardBody} ${className}`} {...props}>
    {children}
  </div>
);

Card.Title = ({ children, className = '', as: Component = 'h5', ...props }) => (
  <Component className={`card-title ${styles.cardTitle} ${className}`} {...props}>
    {children}
  </Component>
);

Card.Text = ({ children, className = '', ...props }) => (
  <p className={`card-text ${styles.cardText} ${className}`} {...props}>
    {children}
  </p>
);

Card.Button = ({ children, variant = 'primary', href = '#', className = '', ...props }) => {
  if (href && href !== '#') {
    return (
      <a 
        href={href}
        className={`btn btn-${variant} ${styles.cardButton} ${className}`}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <button 
      className={`btn btn-${variant} ${styles.cardButton} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

Card.Header = ({ children, className = '', as: Component = 'div', ...props }) => (
  <Component className={`card-header ${styles.cardHeader} ${className}`} {...props}>
    {children}
  </Component>
);

Card.Footer = ({ children, className = '', ...props }) => (
  <div className={`card-footer ${styles.cardFooter} ${className}`} {...props}>
    {children}
  </div>
);

export default Card;
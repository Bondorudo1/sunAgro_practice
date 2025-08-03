import React from 'react';

const ErrorPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
};

export default ErrorPage;

const CardWrapper = ({ title, subtitle, children }) => (
  <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center p-3 p-md-4 app-bg">
    <div className="card shadow-sm flow-card">
      <div className="card-body p-4 p-md-5">
        <h1 className="h4 mb-2">{title}</h1>
        {subtitle ? <p className="text-muted mb-4">{subtitle}</p> : null}
        {children}
      </div>
    </div>
  </div>
);

export default CardWrapper;

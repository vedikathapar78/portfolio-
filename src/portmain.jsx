const Portmain = ({ immg, title, description }) => {
    return (
      <div>
        <img src={immg} alt={title} className="myyimg" />
  
        <h3>{title}</h3>
        <a href=""></a>
        <p>{description}</p>
      </div>
    );
  };
  
  export default Portmain;
const Portmain = ({ immg, title, description }) => {
    return (
      <div class="myClass">
       <div className="img" ><img src={immg} alt={title} />
       </div> 
        <div className="content">
        <h3><a href="#">{title}</a></h3>
        <p>{description}</p>
        </div>
      </div>
    )
  };
  
  export default Portmain;
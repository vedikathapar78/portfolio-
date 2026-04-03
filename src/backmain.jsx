const Back = ({ immgg, title, description }) => {
    return (
      <div class="myClass">
       <div className="imgg" ><img src={immgg} alt={title} />
       </div> 
        <div className="content">
        <h3><a href="#">{title}</a></h3>
        <p>{description}</p>
        </div>
      </div>
    )
  };
  
  export default Back;
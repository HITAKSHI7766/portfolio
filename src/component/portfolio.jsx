import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import "../index.css";

export function Portfolio() {
  return (
    <>
    
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow">
        <div className="container">
          <a className="navbar-brand fw-bold">My Portfolio</a>

          <button 
            className="navbar-toggler" 
            data-bs-toggle="collapse" 
            data-bs-target="#menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#work">Work</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      
      <section id="home" className="hero d-flex align-items-center text-center text-white">
        <div className="container">
          <h1 className="display-4 fw-bold fade-in">Hi, I'm Hitakshi 👋</h1>
          <p className="lead fade-in delay">I am frontend develope</p>
          <button className="btn btn-primary mt-3 fade-in delay2">Explore Work</button>
        </div>
      </section>

      
      <section id="work" className="container my-5">
        <h2 className="text-center mb-5 section-title">My Work</h2>

        <div className="row">
          {[
            {
                title: "Project 1", 
                img:"https://assets.teamosis.com/thumbs/cafedine.png"
            },
            {
              title: "Project 2",
              img:"https://i.ytimg.com/vi/w2zix0oYyE8/sddefault.jpg"
            },
            {
              title: "Project 3",
             img:"https://bootstraptaste.com/content/screenshots/bethany-bootstrap-website-template-640x512.jpg"
            }
          ].map((item, i) => (
            <div className="col-md-4 mb-4" key={i}>
              <div className="card work-card shadow overflow-hidden">
                
             
                <img 
                  src={item.img}
                  className="card-img-top work-img" 
                  alt={item.title} 
                />

                <div className="card-body text-center">
                  <h5>{item.title}</h5>
                  <p>Modern responsive project with HTML,CSS & BOOTSTRAP.</p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      
      <section id="contact" className="container my-5">
        <h2 className="text-center mb-4 section-title">Contact Me</h2>

        <form className="w-50 mx-auto contact-form">
          <input className="form-control mb-3" type="text" placeholder="Your Name" />
          <input className="form-control mb-3" type="email" placeholder="Email" />
          <textarea className="form-control mb-3" placeholder="Message"></textarea>
          <button className="btn btn-primary w-100">Send Message</button>
        </form>
      </section>

    
      <footer className="bg-dark text-white text-center p-3">
        <p>© 2026 MyPortfolio | Designed with ❤️</p>
      </footer>
    </>
  );
}
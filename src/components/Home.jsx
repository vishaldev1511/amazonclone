// import Header from "../Header";
import "./Home.css";
import Product from "./Product";
const Home = () => {
  return (
    <>
      <div className="home">
        <img className="home__image" src="https://images.ctfassets.net/q17uls4wkkdz/2s5tbo61pZKbLeumh5cHKe/e6eb94fbbd7c4003e895eaa5fa0f8106/Amazon_blog_banner_25_Website_desktop_1200x350px.png" alt="home__banner" />
          {/* product id title price rating image */}
          <Product
            id={1}
            title={"The greatest Trimmer ever made"}
            price={11.99}
            rating={5}
            image={"https://static.vecteezy.com/system/resources/thumbnails/036/291/458/small/ai-generated-hair-clipper-with-transparent-background-ai-png.png"}
          />
      </div>
    </>
  );
};

export default Home;

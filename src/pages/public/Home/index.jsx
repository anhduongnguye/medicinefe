import Product from "../products/Product"
import Category from "../categories/Category"
import Footer from "../../../layouts/public/PublicLayout/footer";
import PanerHome from "./panerHome";


function Home() {
  return (
    <> 
    <PanerHome/>
    <Category/>
    <Product/>
    <Footer/>
   </>
  );
}

export default Home;

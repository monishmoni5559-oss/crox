import React from 'react'
import "./Home.css"
import img0 from "../images/b1.jpg"
import img1 from "../images/s1.jpg"
import img2 from "../images/s2.jpg"
import img3 from "../images/s3.jpg"
import img4 from "../images/s4.jpg"
import img5 from "../images/s5.jpg"
import img6 from "../images/s6.jpg"
import img7 from "../images/s7.jpg"
import img8 from "../images/bc2.jpg"
import img9 from "../images/ss1.jpg"
import img10 from "../images/ss2.jpg"
import img11 from "../images/ss3.jpg"
import img12 from "../images/ss4.jpg"
import img13 from "../images/ss5.jpg"
import img14 from "../images/bc3.jpg"
import img15 from "../images/sss1.jpg"
import img16 from "../images/sss2.jpg"
import img17 from "../images/sss3.jpg"
import img18 from "../images/sss4.jpg"
import img19 from "../images/sss5.jpg"
import img20 from "../images/bc4.jpg"
import img21 from "../images/bc5.jpg"
import img22 from "../images/ssss1.jpg"
import img23 from "../images/ssss2.jpg"
import img24 from "../images/ssss3.jpg"
import img25 from "../images/ssss4.jpg"
import img26 from "../images/ssss5.jpg"
import img27 from "../images/ssss6.jpg"
import img28 from "../images/bc6.jpg"
import img29 from "../images/truck.jpg"
import img30 from "../images/dust.jpg"
import img31 from "../images/tick.jpg"
import img32 from "../images/lock.jpg"
import Navbar from '../components/Navbar'
import { Footer } from '../components/Footer'
const Home = () => {
  return (
    <div>


      <div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner">
          <div class="carousel-item active">
            <p>Price Drop: minimum 45% Off + Extra 5% Off On Prepaid Orders* Shop Now</p>
          </div>
          <div class="carousel-item">
            <p>Steal Deal: By a Classic Clog, Get a Pack Of 5 gibbitz Free* shop Now</p>
          </div>
          <div class="carousel-item">
            <p>New User Exclusive: Get 50% Off* sign up now</p>
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>





      <div class="row-2">
        <img src={img0} width="100" height="100" />
        <h5>Popular Collections</h5>
      </div>















      <div class="row-4">
        <div class="rowcad" >
          <img src={img1} alt="..." />
          <p>Classic</p>
        </div>
        <div class="rowcad" >
          <img src={img2} alt="..." />
          <p>InMotion</p>
        </div>
        <div class="rowcad">
          <img src={img3} alt="..." />
          <p>Echo</p>
        </div>
        <div class="rowcad" >
          <img src={img4} alt="..." />
          <p>Mellow</p>
        </div>
        <div class="rowcad">
          <img src={img5} alt="..." />
          <p>Brooklyn</p>
        </div>
        <div class="rowcad" >
          <img src={img6} alt="..." />
          <p>crush</p>
        </div>
        <div class="rowcad" >
          <img src={img7} alt="..." />
          <p>Getaway</p>
        </div>
      </div>




















      <div class="row-5">
        <img src={img8} />
      </div>














      {/* <div class="row-6">
        <h5>Trending Styles</h5>
      </div> */}










      <div class="row-7">
        <div class="rowcad" >
          <img src={img9} alt="..." />
          <p>Partnership</p>
        </div>
        <div class="rowcad" >
          <img src={img10} alt="..." />
          <p>Classic New Colors</p>
        </div>
        <div class="rowcad">
          <img src={img11} alt="..." />
          <p>New Arrivals</p>
        </div>
        <div class="rowcad" >
          <img src={img12} alt="..." />
          <p>New Arrivals</p>
        </div>
        <div class="rowcad">
          <img src={img13} alt="..." />
          <p>Jibbits New Arrivals</p>
        </div>
      </div>











      <div class="row-8">
        <img src={img14} />
      </div>









      <div class="row-9">
        <h5>Shop By Silhouette</h5>
      </div>












      <div class="row-10">
        <div class="rowcad" >
          <img src={img15} alt="..." />
          <p>Clogs</p>
        </div>
        <div class="rowcad" >
          <img src={img16} alt="..." />
          <p>Sandals</p>
        </div>
        <div class="rowcad">
          <img src={img17} alt="..." />
          <p>Platforms</p>
        </div>
        <div class="rowcad" >
          <img src={img18} alt="..." />
          <p>Flips</p>
        </div>
        <div class="rowcad">
          <img src={img19} alt="..." />
          <p>Slides</p>
        </div>
      </div>









      <div class="row-11">
        <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
          <div class="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
          </div>
          <div class="carousel-inner">
            <div class="carousel-item active">
              <img src={img20} class="d-block w-100" alt="..." />
            </div>
            <div class="carousel-item">
              <img src={img21} class="d-block w-100" alt="..." />
            </div>
          </div>
          <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Previous</span>
          </button>
          <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Next</span>
          </button>
        </div>
      </div>











      <div class="row-12">
        <h5>Personalize Your Crocs</h5>
      </div>








      <div class="row-13">
        <div class="rowcad" >
          <img src={img22} alt="..." />
          <p>Buy 2,Get 2 Jibbits Free*</p>
        </div>
        <div class="rowcad" >
          <img src={img23} alt="..." />
          <p>Jibbits Charms</p>
        </div>
        <div class="rowcad">
          <img src={img24} alt="..." />
          <p>Letters & Numbers</p>
        </div>
        <div class="rowcad" >
          <img src={img25} alt="..." />
          <p>Characters</p>
        </div>
        <div class="rowcad">
          <img src={img26} alt="..." />
          <p>Jewels & Metals</p>
        </div>
        <div class="rowcad" >
          <img src={img27} alt="..." />
          <p>Nature</p>
        </div>
      </div>










      <div class="row-14">
        <img src={img28} />
      </div>










      <div class="row-15">
        <div class="lastcol-1">
          <img src={img29} />
          <h6>Free Shipping</h6>
          <p>Free shipping on all orders</p>
        </div>
        <div class="lastcol-2">
          <img src={img30} />
          <h6>Easy Returns</h6>
          <p>Change your Mind? No Problem. Crocs Our Free Returns process make it easy.</p>
        </div>
        <div class="lastcol-3">
          <img src={img31} />
          <h6>Crocs Guarantee</h6>
          <p>Crocs products covered by a 90-day warranty</p>
        </div>
        <div class="lastcol-4">
          <img src={img32} />
          <h6>Your Information is Secure</h6>
          <p>100% secured transaction using SSL encrypted conection.</p>
        </div>
      </div>

      {/* <Footer /> */}
    </div>
  )
}

export default Home
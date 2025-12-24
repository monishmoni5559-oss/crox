import React from 'react'
import "./Men.css"
import { Mensdata } from '../constant/Mensdata'
import { Women } from '../constant/Mensdata'
import img0 from "../images/w1.jpg"
import img8 from "../images/www.jpg"
import img12 from "../images/ww5.jpg"
import img13 from "../images/ww6.jpg"
import img14 from "../images/ww7.jpg"
import img15 from "../images/ww8.jpg"
import Navbar from '../components/Navbar'
import { Footer } from '../components/Footer'
import { data } from "../constant/Mensdata"
import { useSelector, useDispatch } from "react-redux"
import { addTocart, deleteFromCart } from "../pages/redux/cartslice"

const Men = () => {

    const cartitems = useSelector((state) => state.cart.cartitems);

    const dispatch = useDispatch();

    const addCart = (item) => {
        dispatch(addTocart(item))
    }

    const deleteCart = (item) => {
        dispatch(deleteFromCart(item))
    }

    return (
        <div>
            <div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
                <div class="carousel-inner">
                    <div class="carousel-item active">
                        <center>Price Drop: minimum 45% Off + Extra 5% Off On Prepaid Orders* Shop Now</center>
                    </div>
                    <div class="carousel-item">
                        <center>Steal Deal: By a Classic Clog, Get a Pack Of 5 gibbitz Free* shop Now</center>
                    </div>
                    <div class="carousel-item">
                        <center>New User Exclusive: Get 50% Off* sign up now</center>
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






















            <div style={{ padding: 40 }}>
                <div class="row">
                    <h4>Men</h4>

                    {
                        Mensdata.map(
                            (item) => (
                                <div className='col-3'>
                                    <div class="card grid">
                                        <img src={item.img} class="card-img-top" alt="..." />
                                        <div class="card-body">
                                            <p class="card-text">{item.tittle}</p>
                                            <h6>{item.num}</h6>
                                            <h6>{item.para}</h6>


                                            {
                                                cartitems.find(Items => Items.id === item.id) ? (
                                                    <button class="btn btn-danger cartbutton" onClick={() => deleteCart(item)} > Remove From Cart </button>)
                                                    :
                                                    (<button class="btn btn-danger cartbutton" onClick={() => addCart(item)} > Add To Cart </button>)
                                            }
                                        </div>
                                    </div>
                                </div>
                            )
                        )
                    }



                    {/* <div class="card grid">
  <img src={img1} class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Offer details</p>
  </div>
</div>
<div class="card grid">
  <img src={img2} class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">New Arrivals</p>
  </div>
</div>
<div class="card grid">
  <img src={img3} class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Platform</p>
  </div>
</div> */}
                    {/* <div class="card grid">
  <img src={img4} class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Clogs</p>
  </div>
</div> */}
                    {/* <div class="card grid">
  <img src={img5} class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Women's sale</p>
  </div>
</div>
<div class="card grid">
  <img src={img6} class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Buy2 Get2 Free</p>
  </div>
</div>
<div class="card grid">
  <img src={img7} class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Jibbitz Charms Free</p>
  </div>
</div> */}


                </div>

                <div class="row">
                    <h4>Kids</h4>


                    {
                        data.map(
                            (mens) => (
                                <div className='col-4  ' key={mens.id}>


                                    <div class="card grid">
                                        <img src={mens.img} class="card-img-top" alt="..." height="180" />
                                        <div class="card-body">
                                            <p class="a"><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                            </svg>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                                    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                                </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                                    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                                </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                                    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                                </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-half" viewBox="0 0 16 16">
                                                    <path d="M5.354 5.119 7.538.792A.52.52 0 0 1 8 .5c.183 0 .366.097.465.292l2.184 4.327 4.898.696A.54.54 0 0 1 16 6.32a.55.55 0 0 1-.17.445l-3.523 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256a.5.5 0 0 1-.146.05c-.342.06-.668-.254-.6-.642l.83-4.73L.173 6.765a.55.55 0 0 1-.172-.403.6.6 0 0 1 .085-.302.51.51 0 0 1 .37-.245zM8 12.027a.5.5 0 0 1 .232.056l3.686 1.894-.694-3.957a.56.56 0 0 1 .162-.505l2.907-2.77-4.052-.576a.53.53 0 0 1-.393-.288L8.001 2.223 8 2.226z" />
                                                </svg>2264 Reviews</p>
                                            <p class="b">{mens.tittle}</p>
                                            <a href="#" class="btn btn">Bae clog</a>
                                            <h6>{mens.num}</h6>
                                        </div>
                                        <p>{mens.para}</p>
                                        {
                                            cartitems.find(Items => Items.id === mens.id) ? (
                                                <button class="btn btn-danger cartbutton" onClick={() => deleteCart(mens)} > Remove From Cart </button>)
                                                :
                                                (<button class="btn btn-danger cartbutton" onClick={() => addCart(mens)} > Add To Cart </button>)
                                        }
                                    </div>
                                </div>
                            )
                        )
                    }
                </div>


                <div class="row">

                    <h1 style={{ paddingTop: 30 }}>Famous Products</h1>

                    {
                        Women.map(
                            (anyname) =>
                            (
                                <div className='col-4'>

                                    <div class="card grid">
                                        <img src={anyname.img} class="card-img-top" alt="..." height="180" />
                                        <div class="card-body">
                                            <p class="a"><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                            </svg>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                                    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                                </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                                    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                                </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                                    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                                </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-half" viewBox="0 0 16 16">
                                                    <path d="M5.354 5.119 7.538.792A.52.52 0 0 1 8 .5c.183 0 .366.097.465.292l2.184 4.327 4.898.696A.54.54 0 0 1 16 6.32a.55.55 0 0 1-.17.445l-3.523 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256a.5.5 0 0 1-.146.05c-.342.06-.668-.254-.6-.642l.83-4.73L.173 6.765a.55.55 0 0 1-.172-.403.6.6 0 0 1 .085-.302.51.51 0 0 1 .37-.245zM8 12.027a.5.5 0 0 1 .232.056l3.686 1.894-.694-3.957a.56.56 0 0 1 .162-.505l2.907-2.77-4.052-.576a.53.53 0 0 1-.393-.288L8.001 2.223 8 2.226z" />
                                                </svg>316 Reviews</p>
                                            <p class="b">{anyname.tittle}</p>
                                            <a href="#" class="btn btn">Brooklyn Buckle Low Sandal</a>
                                            <h6>{anyname.num}</h6>
                                        </div>
                                        <p>{anyname.para}</p>
                                        {
                                            cartitems.find(Items => Items.id === anyname.id) ? (
                                                <button class="btn btn-danger cartbutton" onClick={() => deleteCart(anyname)} > Remove From Cart </button>)
                                                :
                                                (<button class="btn btn-danger cartbutton" onClick={() => addCart(anyname)} > Add To Cart </button>)
                                        }
                                    </div>
                                </div>

                            )
                        )

                    }

                    {/* <div class="card grid">
                    <img src={img13} class="card-img-top" alt="..." height="180" />
                    <div class="card-body">
                        <p class="a"><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                        </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                            </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                            </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                            </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-half" viewBox="0 0 16 16">
                                <path d="M5.354 5.119 7.538.792A.52.52 0 0 1 8 .5c.183 0 .366.097.465.292l2.184 4.327 4.898.696A.54.54 0 0 1 16 6.32a.55.55 0 0 1-.17.445l-3.523 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256a.5.5 0 0 1-.146.05c-.342.06-.668-.254-.6-.642l.83-4.73L.173 6.765a.55.55 0 0 1-.172-.403.6.6 0 0 1 .085-.302.51.51 0 0 1 .37-.245zM8 12.027a.5.5 0 0 1 .232.056l3.686 1.894-.694-3.957a.56.56 0 0 1 .162-.505l2.907-2.77-4.052-.576a.53.53 0 0 1-.393-.288L8.001 2.223 8 2.226z" />
                            </svg>46 Reviews</p>
                        <p class="b">2 colors</p>
                        <a href="#" class="btn btn">Splash Flip</a>
                        <h6>₹3,495</h6>
                    </div>
                    <p>Extra 10% Off | Use Code: PREPAID10</p>
                </div>
                <div class="card grid">
                    <img src={img14} class="card-img-top" alt="..." height="180" />
                    <div class="card-body">
                        <p class="a"><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                        </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                            </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                            </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                            </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-half" viewBox="0 0 16 16">
                                <path d="M5.354 5.119 7.538.792A.52.52 0 0 1 8 .5c.183 0 .366.097.465.292l2.184 4.327 4.898.696A.54.54 0 0 1 16 6.32a.55.55 0 0 1-.17.445l-3.523 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256a.5.5 0 0 1-.146.05c-.342.06-.668-.254-.6-.642l.83-4.73L.173 6.765a.55.55 0 0 1-.172-.403.6.6 0 0 1 .085-.302.51.51 0 0 1 .37-.245zM8 12.027a.5.5 0 0 1 .232.056l3.686 1.894-.694-3.957a.56.56 0 0 1 .162-.505l2.907-2.77-4.052-.576a.53.53 0 0 1-.393-.288L8.001 2.223 8 2.226z" />
                            </svg>2264 Reviews</p>
                        <p class="b">2 colors</p>
                        <a href="#" class="btn btn">Capri V sporty Flip</a>
                        <h6>₹4,495</h6>
                    </div>
                    <p>Extra 10% Off | Use Code: PREPAID10</p>
                </div>
                <div class="card grid">
                    <img src={img15} class="card-img-top" alt="..." height="180" />
                    <div class="card-body">
                        <p class="a"><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                        </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                            </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                            </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                            </svg><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-star-half" viewBox="0 0 16 16">
                                <path d="M5.354 5.119 7.538.792A.52.52 0 0 1 8 .5c.183 0 .366.097.465.292l2.184 4.327 4.898.696A.54.54 0 0 1 16 6.32a.55.55 0 0 1-.17.445l-3.523 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256a.5.5 0 0 1-.146.05c-.342.06-.668-.254-.6-.642l.83-4.73L.173 6.765a.55.55 0 0 1-.172-.403.6.6 0 0 1 .085-.302.51.51 0 0 1 .37-.245zM8 12.027a.5.5 0 0 1 .232.056l3.686 1.894-.694-3.957a.56.56 0 0 1 .162-.505l2.907-2.77-4.052-.576a.53.53 0 0 1-.393-.288L8.001 2.223 8 2.226z" />
                            </svg>68 Reviews</p>
                        <p class="b">2 colors</p>
                        <a href="#" class="btn btn">Splash Strappy Sandal</a>
                        <h6>₹3,995</h6>
                    </div>
                    <p>Extra 10% Off | Use Code: PREPAID10</p>
                </div> */}
                </div>

            </div>








            {/* <div class="row-4">
                <div class="ncol-1">
                    <p class="m"><svg width="25" height="25" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_29146_99771)"><path d="M6.66211 9.7373C7.581 9.7373 8.3539 10.354 8.55664 11.1846H13.5498C13.7974 11.1847 14 11.3792 14 11.6211C13.9998 11.8628 13.7973 12.0565 13.5498 12.0566H8.55664C8.35394 12.8872 7.58103 13.5068 6.66211 13.5068C5.74321 13.5068 4.97028 12.8872 4.76758 12.0566H0.450195C0.200434 12.0565 0.000192024 11.8607 0 11.6211C0 11.3814 0.200314 11.1847 0.450195 11.1846H4.76758C4.9703 10.354 5.74324 9.73733 6.66211 9.7373ZM6.66211 10.6094C6.24782 10.6094 5.88771 10.8446 5.71875 11.1846C5.65118 11.3176 5.61523 11.4641 5.61523 11.6211C5.61529 11.7779 5.65123 11.9238 5.71875 12.0566C5.88767 12.3989 6.24773 12.6347 6.66211 12.6348C7.0765 12.6348 7.43654 12.3989 7.60547 12.0566C7.67299 11.9238 7.70893 11.7779 7.70898 11.6211C7.70898 11.4641 7.67304 11.3176 7.60547 11.1846C7.43649 10.8446 7.0764 10.6094 6.66211 10.6094ZM10.8535 4.89062C11.7724 4.89062 12.5453 5.59861 12.748 6.54785H13.5498C13.7974 6.54801 13.9999 6.77201 14 7.0459C14 7.31986 13.7974 7.54379 13.5498 7.54395H12.748C12.5453 8.49069 11.7724 9.19824 10.8535 9.19824C9.93464 9.1982 9.16461 8.49066 8.96191 7.54395H0.450195C0.200314 7.54379 0 7.32235 0 7.0459C7.92316e-05 6.76952 0.200364 6.548 0.450195 6.54785H8.96191C9.16461 5.59864 9.93464 4.89067 10.8535 4.89062ZM10.8535 5.8877C10.4369 5.88773 10.0788 6.15672 9.91211 6.54785C9.84459 6.69976 9.80862 6.86661 9.80859 7.0459C9.80859 7.22514 9.84464 7.39206 9.91211 7.54395C10.0788 7.93258 10.4391 8.20211 10.8535 8.20215C11.2679 8.20215 11.628 7.93261 11.7969 7.54395C11.8644 7.39201 11.9014 7.22272 11.9014 7.0459C11.9013 6.86913 11.8651 6.69974 11.7998 6.54785C11.6309 6.1567 11.2702 5.8877 10.8535 5.8877ZM3.29492 0.583008C4.21159 0.583008 4.98382 1.20262 5.18652 2.0332H13.5498C13.7973 2.03334 13.9998 2.22916 14 2.46875C14 2.70847 13.7974 2.90514 13.5498 2.90527H5.18652C4.9837 3.7357 4.21372 4.35254 3.29492 4.35254C2.37618 4.35248 1.60418 3.73565 1.40137 2.90527H0.450195C0.200314 2.90514 0 2.71065 0 2.46875C0.00015932 2.22699 0.200414 2.03334 0.450195 2.0332H1.40137C1.60406 1.20266 2.37831 0.583063 3.29492 0.583008ZM3.29492 1.45508C2.87831 1.45512 2.51821 1.69098 2.35156 2.0332C2.28405 2.16609 2.24809 2.31192 2.24805 2.46875C2.24805 2.62571 2.28399 2.77229 2.35156 2.90527C2.51827 3.24517 2.88067 3.48042 3.29492 3.48047C3.70923 3.48047 4.06961 3.24522 4.23633 2.90527C4.3039 2.77229 4.33984 2.62571 4.33984 2.46875C4.3398 2.31193 4.30383 2.16608 4.23633 2.0332C4.06966 1.69094 3.71159 1.45508 3.29492 1.45508Z" fill="#141215"></path></g><defs><clipPath id="clip0_29146_99771"><rect width="14" height="14" fill="white"></rect></clipPath></defs></svg></p>
                    <nav class="navbar navbar-expand-lg navbar-light bg-light">
                        <div class="container-fluid">
                            <div class="collapse navbar-collapse" id="navbarNavDropdown">
                                <ul class="navbar-nav">
                                    <li class="nav-item dropdown">
                                        <a class="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            Gender
                                        </a>
                                        <ul class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                            <li><a class="dropdown-item" href="#">Action</a></li>
                                            <li><a class="dropdown-item" href="#">Another action</a></li>
                                            <li><a class="dropdown-item" href="#">Something else here</a></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>
                    <nav class="navbar navbar-expand-lg navbar-light bg-light">
                        <div class="container-fluid">
                            <div class="collapse navbar-collapse" id="navbarNavDropdown">
                                <ul class="navbar-nav">
                                    <li class="nav-item dropdown">
                                        <a class="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            Style
                                        </a>
                                        <ul class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                            <li><a class="dropdown-item" href="#">Action</a></li>
                                            <li><a class="dropdown-item" href="#">Another action</a></li>
                                            <li><a class="dropdown-item" href="#">Something else here</a></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>
                    <nav class="navbar navbar-expand-lg navbar-light bg-light">
                        <div class="container-fluid">
                            <div class="collapse navbar-collapse" id="navbarNavDropdown">
                                <ul class="navbar-nav">
                                    <li class="nav-item dropdown">
                                        <a class="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            Size (india/UK)
                                        </a>
                                        <ul class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                            <li><a class="dropdown-item" href="#">Action</a></li>
                                            <li><a class="dropdown-item" href="#">Another action</a></li>
                                            <li><a class="dropdown-item" href="#">Something else here</a></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>
                    <nav class="navbar navbar-expand-lg navbar-light bg-light">
                        <div class="container-fluid">
                            <div class="collapse navbar-collapse" id="navbarNavDropdown">
                                <ul class="navbar-nav">
                                    <li class="nav-item dropdown">
                                        <a class="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            Color
                                        </a>
                                        <ul class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                            <li><a class="dropdown-item" href="#">Action</a></li>
                                            <li><a class="dropdown-item" href="#">Another action</a></li>
                                            <li><a class="dropdown-item" href="#">Something else here</a></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>
                    <nav class="navbar navbar-expand-lg navbar-light bg-light">
                        <div class="container-fluid">
                            <div class="collapse navbar-collapse" id="navbarNavDropdown">
                                <ul class="navbar-nav">
                                    <li class="nav-item dropdown">
                                        <a class="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            Price
                                        </a>
                                        <ul class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                            <li><a class="dropdown-item" href="#">Action</a></li>
                                            <li><a class="dropdown-item" href="#">Another action</a></li>
                                            <li><a class="dropdown-item" href="#">Something else here</a></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>
                </div>
                <nav class="navbar navbar-expand-lg navbar-light bg-light">
                    <div class="container-fluid">
                        <div class="collapse navbar-collapse" id="navbarNavDropdown">
                            <p>419 items</p>
                            <ul class="navbar-nav/">
                                <li class="nav-item-1 dropdown">
                                    <a class="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        sort buy just for you
                                    </a>
                                    <ul class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                        <li><a class="dropdown-item" href="#">Action</a></li>
                                        <li><a class="dropdown-item" href="#">Another action</a></li>
                                        <li><a class="dropdown-item" href="#">Something else here</a></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div> */}








            {/* <Footer /> */}
        </div>
    )
}

export default Men

































































// import Mensdata from "../constant/Mensdata"

// const Men = () =>
//     [
//         <div>
//             <div className="Product1">
//                 <div className="c">
//                     {
//                         Mensdata.map((item) => (
//                             <div className="any" key={item.id}>
//                                 <img src={item.img}/>
//                                 <p>{item.title}</p>
//                                 <p>{item.quantity}</p>
//                             </div>
//                         ))
//                     }
//                 </div>
//             </div>
//         </div>
//     ]
//     export default Mensdata
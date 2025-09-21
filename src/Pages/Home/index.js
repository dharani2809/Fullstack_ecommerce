import React from "react";
import HomeBanner from "../../Components/HomeBanner";
import banner1 from "../../assets/images/banner1.png";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaExpandArrowsAlt, FaRegHeart } from "react-icons/fa";


const products = [
  {
    id: 1,
    name: "Werther's Original Caramel Hard Candies",
    image: "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-3-346x310.jpg",
    stock: "In Stock",
    priceOld: "₹200.00",
    priceNew: "₹140.00",
    discount: "28%"
  },
  {
    id: 2,
    name: "Bacola Natural Quinoa Burger",
    image: "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-1.jpg",
    stock: "In Stock",
    priceOld: "₹100.00",
    priceNew: "₹65.00",
    discount: "35%"
  },
  {
    id: 3,
    name: "Organic Almond Milk 1L",
    image: "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-2.jpg",
    stock: "In Stock",
    priceOld: "₹50.00",
    priceNew: "₹37.50",
    discount: "25%"
  },
  {
    id: 4,
    name: "Fresh Brown Eggs - 12 Pack",
    image: "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-5.jpg",
    stock: "In Stock",
    priceOld: "₹150.00",
    priceNew: "₹105.00",
    discount: "30%"
  },
  {
    id: 5,
    name: "Coca-Cola Original - 1.5L",
    image: "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-6.jpg",
    stock: "In Stock",
    priceOld: "₹60.00",
    priceNew: "₹45.00",
    discount: "25%"
  },
  {
    id: 6,
    name: "Nestle Everyday Dairy Whitener",
    image: "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-7.jpg",
    stock: "In Stock",
    priceOld: "₹180.00",
    priceNew: "₹150.00",
    discount: "17%"
  },
  {
    id: 7,
    name: "Tropicana Orange Juice 1L",
    image: "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-8.jpg",
    stock: "In Stock",
    priceOld: "₹120.00",
    priceNew: "₹90.00",
    discount: "25%"
  },
  {
    id: 8,
    name: "Oreo Chocolate Cream Biscuits",
    image: "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-4.jpg",
    stock: "In Stock",
    priceOld: "₹40.00",
    priceNew: "₹30.00",
    discount: "25%"
  }
];

const Home = () => {
  return (
    <>
      <HomeBanner />

      <section className="homeProducts py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <img
                src={banner1}
                alt="Best seller banner"
                className="cursor"
                style={{ marginTop: "15px", width: "100%" }}
              />
            </div>

            <div className="col-md-9">
              <div className="d-flex align-items-center justify-content-between mt-3 mb-3">
                <div>
                  <h3 className="mb-0 hd">NEW PRODUCTS</h3>
                  <p className="text-light text-sml mb-0">
                    New products with updated stocks.
                  </p>
                </div>
                <Button
                  variant="outlined"
                  className="viewAllBtn"
                  endIcon={<IoIosArrowRoundForward />}
                >
                  View All
                </Button>
              </div>

              <div className="row">
                {products.map((product) => (
                  <div className="col-md-3 mb-4" key={product.id}>
                    <div className="productItem p-2 bg-white rounded shadow-sm text-center h-100">
                      <div className="imgWrapper position-relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-100"
                          style={{ maxHeight: "150px", objectFit: "contain" }}
                        />
                        <span className="badge bg-primary position-absolute top-0 start-0 m-2">
                          {product.discount}
                        </span>

                        {/* Icons */}
                        <div className="product-icons">
                          <FaExpandArrowsAlt className="product-icon" />
                          <FaRegHeart className="product-icon" />
                        </div>
                      </div>

                      <h4 style={{ fontSize: "14px", marginTop: "10px" }}>
                        {product.name}
                      </h4>
                      <span className="text-success d-block">{product.stock}</span>
                      <Rating name="read-only" value={5} readOnly size="small" />
                      <div className="d-flex justify-content-center gap-2 mt-1" style={{ fontSize: "14px" }}>
                        <del className="text-muted">{product.priceOld}</del>
                        <strong className="text-danger">{product.priceNew}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

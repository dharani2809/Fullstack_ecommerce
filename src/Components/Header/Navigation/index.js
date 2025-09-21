import React, { useState } from 'react';
import Button from '@mui/material/Button';
import { IoIosMenu } from "react-icons/io";
import { FaAngleDown } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const Navigation = () => {
  const [isOpenSidebarVal, setIsOpenSidebarVal] = useState(false);

  const toggleCategoryPanel = () => {
    setIsOpenSidebarVal(!isOpenSidebarVal);
  };

  return (
    <nav>
      <div className='container'>
        <div className='row align-items-start position-relative'>
          <div className='col-sm-2 navPart1'>
            <Button className='allCartTab align-items-center' onClick={toggleCategoryPanel}>
              <span className='icon1 mr-2'><IoIosMenu /></span>
              <span className="text">ALL CATEGORIES</span>
              <span className='icon2 ml-2'><FaAngleDown /></span>
            </Button>

            {isOpenSidebarVal && (
              <div className="category-dropdown shadow">
                
                  <li><Link to="/"><Button>Appliances</Button></Link></li>
<li><Link to="/"><Button>Beauty</Button></Link></li>
<li><Link to="/"><Button>Blog</Button></Link></li>
<li><Link to="/"><Button>Books</Button></Link></li>
<li><Link to="/"><Button>Contact Us</Button></Link></li>
<li><Link to="/"><Button>Deals</Button></Link></li>
<li><Link to="/"><Button>Electronics</Button></Link></li>
<li><Link to="/"><Button>Fitness</Button></Link></li>
<li><Link to="/"><Button>Gifts</Button></Link></li>
<li><Link to="/"><Button>Home Decor</Button></Link></li>
<li><Link to="/"><Button>Kids</Button></Link></li>
<li><Link to="/"><Button>Men</Button></Link></li>
<li><Link to="/"><Button>Music</Button></Link></li>
<li><Link to="/"><Button>Pets</Button></Link></li>
<li><Link to="/"><Button>Stationery</Button></Link></li>
<li><Link to="/"><Button>Travel</Button></Link></li>
<li><Link to="/"><Button>Watches</Button></Link></li>
<li><Link to="/"><Button>Women</Button></Link></li>

               
              </div>
            )}
          </div>

          <div className='col-sm-10 navPart2 d-flex align-items-center'>
            <ul className='list list-inline ml-alto'>

              <li className='list-inline-item'>
                <Link to="/"><Button>Home</Button></Link>
              </li>

              <li className='list-inline-item'>
                <Link to="/"><Button>boys</Button></Link>
                <div className='submenu shadow'>
                  <Link to="/"><Button>Clothing</Button></Link>
                  <Link to="/"><Button>Footwear</Button></Link>
                  <Link to="/"><Button>Sportswear</Button></Link>
                  <Link to="/"><Button>Accessories</Button></Link>
                </div>
              </li>

              <li className='list-inline-item'>
                <Link to="/"><Button>girls</Button></Link>
                <div className='submenu shadow'>
                  <Link to="/"><Button>Dresses</Button></Link>
                  <Link to="/"><Button>Accessories</Button></Link>
                  <Link to="/"><Button>Footwear</Button></Link>
                  <Link to="/"><Button>Hairbands</Button></Link>
                </div>
              </li>

              <li className='list-inline-item'>
                <Link to="/"><Button>beauty</Button></Link>
                <div className='submenu shadow'>
                  <Link to="/"><Button>Skincare</Button></Link>
                  <Link to="/"><Button>Makeup</Button></Link>
                  <Link to="/"><Button>Fragrance</Button></Link>
                  <Link to="/"><Button>Haircare</Button></Link>
                </div>
              </li>

              <li className='list-inline-item'>
                <Link to="/"><Button>watches</Button></Link>
                <div className='submenu shadow'>
                  <Link to="/"><Button>Men's Watches</Button></Link>
                  <Link to="/"><Button>Women's Watches</Button></Link>
                  <Link to="/"><Button>Smart Watches</Button></Link>
                  <Link to="/"><Button>Luxury Watches</Button></Link>
                </div>
              </li>

              <li className='list-inline-item'>
                <Link to="/"><Button>kids</Button></Link>
                <div className='submenu shadow'>
                  <Link to="/"><Button>Toys</Button></Link>
                  <Link to="/"><Button>Clothing</Button></Link>
                  <Link to="/"><Button>School Supplies</Button></Link>
                  <Link to="/"><Button>Books</Button></Link>
                </div>
              </li>

              <li className='list-inline-item'>
                <Link to="/"><Button>gift</Button></Link>
                <div className='submenu shadow'>
                  <Link to="/"><Button>Birthday Gifts</Button></Link>
                  <Link to="/"><Button>Anniversary Gifts</Button></Link>
                  <Link to="/"><Button>Wedding Gifts</Button></Link>
                  <Link to="/"><Button>Festival Gifts</Button></Link>
                </div>
              </li>

              <li className='list-inline-item'>
                <Link to="/"><Button>Blog</Button></Link>
                <div className='submenu shadow'>
                  <Link to="/"><Button>Fashion Tips</Button></Link>
                  <Link to="/"><Button>Shopping Guides</Button></Link>
                  <Link to="/"><Button>Style Trends</Button></Link>
                  <Link to="/"><Button>Product Reviews</Button></Link>
                </div>
              </li>

              <li className='list-inline-item'>
                <Link to="/"><Button>Contact Us</Button></Link>
                <div className='submenu shadow'>
                  <Link to="/"><Button>Support</Button></Link>
                  <Link to="/"><Button>Feedback</Button></Link>
                  <Link to="/"><Button>FAQs</Button></Link>
                  <Link to="/"><Button>Live Chat</Button></Link>
                </div>
              </li>

            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

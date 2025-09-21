import React, { useContext, useState } from 'react';
import Button from '@mui/material/Button';
import { FaAngleDown } from "react-icons/fa6";
import Dialog from '@mui/material/Dialog';
import { MdClose } from "react-icons/md";
import { IoSearchSharp } from "react-icons/io5";
import Slide from '@mui/material/Slide';
import { MyContext } from '../../App'; 

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const CountryDropdown = () => {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState("Select Location");
  const [searchTerm, setSearchTerm] = useState("");

  const context = useContext(MyContext);

  const selectCountry = (index, countryName) => {
    setSelectedTab(index);
    setSelectedCountry(countryName);
    setIsOpenModal(false);
  };

  // Filter countries based on searchTerm
  const filteredCountries = context.countryList.filter(item =>
    item.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Button className="countryDrop d-flex align-items-start justify-content-between" onClick={() => setIsOpenModal(true)}>
        <div className="info d-flex flex-column text-start">
          <span className="label">Your Location</span>
          <span className="name">{selectedCountry}</span>
        </div>
        <span className="arrowIcon"><FaAngleDown /></span>
      </Button>

      <Dialog
        open={isOpenModal}
        onClose={() => setIsOpenModal(false)}
        className="locationModel"
        TransitionComponent={Transition}
      >
        <div className="dialogContent">
          <Button className="close" onClick={() => setIsOpenModal(false)}><MdClose /></Button>

          <h5>Choose your Delivery Location</h5>
          <p>Enter your address and we will specify the offer for your area.</p>

          <div className='headerSearch w-100 d-flex'>
            <input 
              type='text' 
              placeholder='Search for country...' 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='form-control'
            />
            <Button><IoSearchSharp /></Button>
          </div>

          <ul className='countryList mt-3'>
            {
              filteredCountries.length !== 0 ? (
                filteredCountries.map((item, index) => (
                  <li key={index}>
                    <Button 
                      onClick={() => selectCountry(index, item.country)}
                      className={`${selectedTab === index ? 'active' : ''}`}
                    >
                      {item.country}
                    </Button>
                  </li>
                ))
              ) : (
                <p className="mt-3">No countries found.</p>
              )
            }
          </ul>
        </div>
      </Dialog>
    </>
  );
};

export default CountryDropdown;

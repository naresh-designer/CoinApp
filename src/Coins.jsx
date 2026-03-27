import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
// import 'swiper/css/pagination';


// import required modules
import {Autoplay } from 'swiper/modules';

const Coins = () => {
    const[coinsData,setCoinsData] = useState([])
  const api = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false'
  useEffect(() => {
    const fetchCoins = async () => {
      const response = await fetch(api)
      const data = await response.json()
      setCoinsData(data)
    }
    fetchCoins()
  })
  return (
    <>
    <Swiper
        slidesPerView={3}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 500,
          disableOnInteraction: false,
        }}
        breakpoints={{
          1024: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          320: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
        }}
        modules={[Autoplay]}
        className="mySwiper"
      >
        {coinsData.map((coin) => {
          return (
            <SwiperSlide key={coin.id}>
              <div className="coin">
                <img src={coin.image} alt={coin.name} />
                <h4>{coin.name}</h4>
                <p>${coin.current_price}</p>
              </div>
            </SwiperSlide>
          )
        })}
        
      </Swiper>
    </>
  )
}

export default Coins
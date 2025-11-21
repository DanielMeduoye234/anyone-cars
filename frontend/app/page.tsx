import React from 'react'
import Hero from '../components/hero/hero'
import Values from '../components/values/values'
import FeaturedCars from '../components/featuredCars/featuredCars'
import Numbers from '../components/numbers/numbers'
import Download from '../components/download/download'
import PromoBanner from '../components/promoBanner/promoBanner'

const page = () => {
  return (
    <div>
      <Hero />
      <Values />
      <FeaturedCars />
      <Numbers />
      <Download />
      <PromoBanner />
    </div>
  )
}

export default page
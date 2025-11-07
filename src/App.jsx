

import Navbar from './components/Navbar'
import Header from './components/Header' 
import AdvertisementSection from './components/Advertisement/AdvertisementSection'
import SectionGrid from './components/ProjectCard/FirstCard/FirstCardGrid'
import Footer from './components/Footer'


const App = () => {
  return (
   <main className='px-4'>
   <Navbar/>
   <Header/>
   <SectionGrid/>
   <AdvertisementSection/>
   <SectionGrid firtSection={false}/>
   <Footer/>
    </main>
  )
}

export default App

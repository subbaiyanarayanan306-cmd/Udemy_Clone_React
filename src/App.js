import './Styles.css'
import Navbar from './Navbar'
import Categories from './Categories'
import Sales from './Sales'
import Topices from './Topices'
import Popular from './Popular'
import Footer from './Footer'
function App(){
    return(
        <>
        {/* <h1>HELLOW</h1> */}
        <Navbar/>
        <Categories/>
        <Sales/>
        <Topices/>
        <Popular/>
        <Footer/>
        </>
    )
}

export default App
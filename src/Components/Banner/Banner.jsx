import React from 'react'
import './Banner.scss'
import Carousel from 'react-bootstrap/Carousel';


function Banner() {
    return (
        <div className='banner'>
            
            <div className='carousel'>

                <Carousel>
                    <Carousel.Item>
                        {/* <ExampleCarouselImage text="First slide" /> */}
                        <img className='img-03' src="https://m-files.cdn1.cc/lpfile/5/c/8/5c88bbed3fca6102b5d825d1b910a585.png" alt="" />
                        <Carousel.Caption>
                            <h3>First slide label</h3>
                            <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item>
                        {/* <ExampleCarouselImage text="Second slide" /> */}
                        <img className='img-01' src="https://aspro.ru/upload/Documetation/Med/glavnaya/image10.jpg" alt="" />
                        <Carousel.Caption>
                            <h3>Second slide label</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item>
                        {/* <ExampleCarouselImage text="Third slide" /> */}
                        <img className='img-02' src="https://respect-clinic.ru/wp-content/uploads/2018/09/respect-clinic.ru-banner-akcziya.png" alt="" />
                        <Carousel.Caption>
                            <h3>Third slide label</h3>
                            <p>
                                Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                            </p>
                        </Carousel.Caption>
                    </Carousel.Item>
                </Carousel>
            </div>  
        </div>

    )
}

export default Banner

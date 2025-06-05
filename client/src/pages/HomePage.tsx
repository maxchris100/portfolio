import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const images = [
    '/images/rtrw.png',
    '/images/kiss-kanaan-app.png',
    '/images/kiss-kanaan-staff.png',
    '/images/ghuraf.png',
    '/images/naturalens.png',
    '/images/solubis-ecom.png',
    '/images/solubis-mobile.png',
];

const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    centerMode: true,
    centerPadding: '0',
    className: 'center',
    arrows: true,
};

export default function CarouselComponent() {
    return (
        <div className="max-w-6xl mx-auto py-8">
            <Slider {...settings}>
                {images.map((src, idx) => (
                    <div key={idx} className="px-2">
                        <img src={src} alt={`project-${idx}`} className="rounded-xl shadow-md mb-2" />
                        {
                            src.includes("rtrw") ?
                                <div>RTRW App</div>
                                : src.includes("naturalens") ?
                                    <div>Naturalens</div>
                                    : src.includes("solubis") ?
                                        <div>Solubis</div>
                                        :
                                        <div></div>
                        }

                    </div>
                ))}
            </Slider>
        </div>
    );
}

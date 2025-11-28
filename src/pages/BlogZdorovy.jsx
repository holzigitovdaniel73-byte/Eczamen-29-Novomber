import React from 'react';
import './BlogZdorovy.scss';

const BlogCard = ({ imageUrl, title, description }) => (
    <div className="blog-card">
        <div className="blog-card__image-placeholder">
            <img src={imageUrl} alt={title} />
        </div>
        
        <h3 className="blog-card__title">{title}</h3>
        
        <p className="blog-card__description">{description}</p>
    </div>
);

const BlogZdorovy = () => {
    const cardData = [
        {
            id: 1,
            imageUrl: 'https://cxid.info/upload/670x/1690132318.jpg', 
            title: 'Активная жизнь без "приливов" - все в ваших руках',
            description: 'И все же природу обмануть невозможно, и почти каждая женщина после сорока лет задумывается о приближении климакса.'
        },
        {
            id: 2,
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMzi5JfueFhs1FjAqApc4VKwbuPlZ0BKtFIw&s',
            title: 'Активная жизнь без "приливов" - все в ваших руках',
            description: 'И все же природу обмануть невозможно, и почти каждая женщина после сорока лет задумывается о приближении климакса.'
        },
        {
            id: 3,
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1qX47zwHolKuHGHN4Qfl90UK6UA1G5nxUuA&s',
            title: 'Активная жизнь без "приливов" - все в ваших руках',
            description: 'И все же природу обмануть невозможно, и почти каждая женщина после сорока лет задумывается о приближении климакса.'
        },
        {
            id: 4,
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa5jNoW7fgzc7uEgRqFxPQ1UMISfHfmo_dDA&s',
            title: 'Активная жизнь без "приливов" - все в ваших руках',
            description: 'И все же природу обмануть невозможно, и почти каждая женщина после сорока лет задумывается о приближении климакса.'
        },
    ];

    return (
        <section className="blog-section">
         <div className='new-text'>
            <h2>Блог о здоровье</h2>
            <p>Последние записи</p>
         </div>

            <div className="blog-section__cards-container">
                {cardData.map(card => (
                    <BlogCard 
                        key={card.id}
                        imageUrl={card.imageUrl}
                        title={card.title}
                        description={card.description}
                    />
                ))}
            </div>
        </section>
    );
}

export default BlogZdorovy;


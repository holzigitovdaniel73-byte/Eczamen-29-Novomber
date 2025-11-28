import React from 'react';
import { Link } from 'react-router-dom';
import './Alfavit.scss';
import Text from '../assets/svg/text.svg';
import BazaZnany from './BazaZnany';

function Alfavit() {
  const cyrillic = [
    "А", "Б", "В", "Г", "Д", "Е", "Ё", "Ж", "З", "И", "Й", "К", "Л", "М", "Н", "О", "П", "Р", "С", "Т",
    "У", "Ф", "Х", "Ц", "Ч", "Ш", "Щ", "Ъ", "Ы", "Ь", "Э", "Ю", "Я"
  ];

  const english = [
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
    "U", "V", "W", "X", "Y", "Z"
  ];



  return (
    <div className="alfavit">
      <div className='new-text'>
        <h1>Поиск по алфавиту</h1>
      </div>
      <br /><br />
      <img src={Text} alt="" />

      <div className="row">
        {cyrillic.map(letter => (
          <Link key={letter} to={`/letter/${letter}`} className="cell">
            {letter}
          </Link>
        ))}
      </div>

      <div className="row">
        {english.map(letter => (
          <Link key={letter} to={`/letter/${letter}`} className="cell">
            {letter}
          </Link>
        ))}
      </div>

   
      <br /><br />
      <BazaZnany/>
    </div>
  );
}

export default Alfavit;




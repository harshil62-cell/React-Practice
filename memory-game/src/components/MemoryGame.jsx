import _ from "lodash";
import { useState } from "react";
import Card from "./Card";

function createCards(images) {
  const dupImages = [...images, ...images];
  const cards = dupImages.map((image, index) => ({
    id: index + 1,
    image: image,
    isFlipped: false,
    isMatched: false,
  }));
  const shuffledCards = _.shuffle(cards);
  return shuffledCards;
}

export default function MemoryGame({ images }) {
  const [cards, setCards] = useState(() => createCards(images));
  const [selectedCards, setSelectedCards] = useState([]);
  const [isChecking, setIsChecking] = useState(false);

  const handleCardClick = (cardId) => {
    if (isChecking || selectedCards.length === 2) {
      return;
    }

    const clickedCard = cards.find((card) => card.id === cardId);
    if (clickedCard.isFlipped || clickedCard.isMatched) {
      return;
    }

    setCards((prevCards) => {
      return prevCards.map((card) => {
        return card.id === cardId ? { ...card, isFlipped: true } : card;
      });
    });

    setSelectedCards((prevSelected) => [...prevSelected, cardId]);

    const newSelectedCards = [...selectedCards, cardId];

    setSelectedCards(newSelectedCards);

    if (newSelectedCards.length === 2) {
      setIsChecking(true);

      const firstCard = cards.find((card) => card.id === newSelectedCards[0]);

      const secondCard = cards.find((card) => card.id === newSelectedCards[1]);

      if (firstCard.image === secondCard.image) {
        setCards((prevCards) =>
          prevCards.map((card) =>
            newSelectedCards.includes(card.id)
              ? { ...card, isMatched: true }
              : card,
          ),
        );

        setSelectedCards([]);
        setIsChecking(false);
      } else {
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((card) =>
              newSelectedCards.includes(card.id)
                ? { ...card, isFlipped: false }
                : card,
            ),
          );

          setSelectedCards([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  };

  return (
    <>
      <div>
        <h1>Memory Game</h1>
        <p>Total cards:{cards.length}</p>
        <div className="cards-container">
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              onCardClick={handleCardClick}
              isDisabled={isChecking || selectedCards.length === 2}
            />
          ))}
        </div>
      </div>
    </>
  );
}

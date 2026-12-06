
export default function Card({card,onCardClick,isDisabled}){
    const handleClick = ()=>{
        if(isDisabled || card.isFlipped || card.isMatched){
            return;
        }
        onCardClick(card.id);
    }

    return (
        <>
            <div className="card" onClick={handleClick}>
                {
                    card.isFlipped || card.isMatched ? 
                     (<img src={card.image} alt="image"></img>):
                     (<div className="card-back">?</div>)
                }
            </div>
        </>
    )
}
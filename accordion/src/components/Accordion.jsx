import AccordionItem from "./AccordionItem";

function Accordion({ items }) {
  return (
    <>
      <div className="accordion">
        {items.map((item) => (
          <AccordionItem key={item.title} item={item}></AccordionItem>
        ))}
      </div>
    </>
  );
}

export default Accordion;

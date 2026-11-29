import { useState } from "react";
function AccordionItem({item}){
    const[isOpen,setIsOpen] = useState(false);
    return(
        <>
            <section className="accordion-item">
                <h2 className="accordion-title" onClick={()=>setIsOpen(!isOpen)}><span>{item.title}</span><span>{!isOpen?'+':'-'}</span></h2>
                {isOpen && <p>{item.content}</p>}
            </section>
        </>
    )
}

export default AccordionItem
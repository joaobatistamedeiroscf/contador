import { useState } from "react";
import "../styles/styleContador.css";

function Contador(){
    const [valor,setValor] = useState(0)  

    function incrementar(){
        setValor(valor+1)
    }
    function decrementar(){
        setValor(valor-1)
    }

    return (
        <div className="conteiner">
            <div className="introducao">
                <h1>Contador dev</h1>
                <p>Para incrementar: clique no botão que possui o sinal de soma</p>
                <p>Para decrementar: clique no botão que possui o sinal de subtração </p>
            </div>
           
            <div className="buttons">
                <button className="button-1" onClick={decrementar}> - </button>
                <button className="button-2" onClick={incrementar}> + </button>
            </div>
            <div className="valor"> 
                <h2>{valor}</h2>
            </div>
            
        </div>
    )





}

export default Contador; 
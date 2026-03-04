import Card from "../components/Card";
import { useParams } from "react-router-dom";

export default function Home(){
      const { id } = useParams();
      
      return(
            <div>
                  {
                        /*
                  pokemons.map((pokemon,index) => (
                  <Card key={index} id={index} url={pokemon.url} name = {pokemon.name}/>
                  ))
                  */
            }
                        
            </div>
      )
}
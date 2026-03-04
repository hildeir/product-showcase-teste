import { useEffect, useState} from "react";
import axios from "axios";
import type { data_pokemon } from "../types/data_pokemon";
import Card from "../components/Card";
import { useNavigate } from "react-router-dom";

export default function Home(){
      const navigate = useNavigate();
      const [pokemons, setPokemons] = useState<data_pokemon[]>([]);

      useEffect(() => {
            axios
            .get("https://pokeapi.co/api/v2/pokemon?limit=151&offset=0")
            .then((response) => {
                  //console.log("data",response.data.results);
                  setPokemons(response.data.results);
            })
            .catch((error) => {
                  alert(error)
            })
            .finally(() => {
            });
      }, []);
      return(
            <div>
                  
                  {   
                   pokemons.map((pokemon,index) => (
                        <Card key={index} id={index} url={pokemon.url} name = {pokemon.name}/>
                  ))
                  }
                  
            </div>
      )
}
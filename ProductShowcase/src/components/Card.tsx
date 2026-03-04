import type { data_pokemon } from "../types/data_pokemon";
import axios from "axios";
import { useEffect, useState} from "react";

export default function Card({id,url,name}: data_pokemon){
      const [imagem, setImagem] = useState("");

      useEffect(() => {
            axios
            .get(url)
            .then((response) => {
                  const url_img = response.data.sprites.front_default;
                 setImagem(url_img);
            })
            .catch((error) => {
                  alert(error)
            })
            .finally(() => {
            });
      }, []);
      return(
            <div className="border border-red-500 m-4">
                  <div>
                        {imagem && <img src={imagem} alt="Imagem" />}
                  </div>
                  <div>
                        {name}
                  </div>
            </div>

      )
}
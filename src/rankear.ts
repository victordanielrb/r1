import type { Personagem } from "./personagem";



export function rankearPersonagens(personagens:Personagem[]): void {
    personagens.forEach(personagem => {
        console.log(personagem.descricao());
    });

}
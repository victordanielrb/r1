//Cria todos vingadores, pedi pra ia fazer também porque não vou escrever um por um 
import { Personagem } from "./personagem";

export default function criarVingadores(): Personagem[] {
    
const vingadores : Personagem[] = []
const thanos = new Personagem({
    nome: "Thanos",
    codinome: "Titã Louco",
    armaPrincipal: "Manopla do Infinito",
    armaSecundaria: "forca Bruta",
    atributos: {
        velocidade: 70,
        forca: 110,
        resistencia: 70
    }
})
vingadores.push(new Personagem({
  nome: "Tony Stark",
  codinome: "Homem de Ferro",
  armaPrincipal: "Traje de Ferro",
  armaSecundaria: "Pistola de Repulsão",
  atributos: {
    velocidade: 85,
    forca: 75,
    resistencia: 80
  }
}));    

vingadores.push(new Personagem({
  nome: "Steve Rogers",
  codinome: "Capitão América",
  armaPrincipal: "Escudo",
  armaSecundaria: "Motosserra",
  atributos: {
    velocidade: 80,
    forca: 95,
    resistencia: 90
  }
}));

vingadores.push(new Personagem({
  nome: "Thor Odinson",
  codinome: "Thor",
  armaPrincipal: "Mjolnir",
  armaSecundaria: "Tempestade",
  atributos: {
    velocidade: 75,
    forca: 100,
    resistencia: 95
  }
}));

vingadores.push(new Personagem({
  nome: "Bruce Banner",
  codinome: "Hulk",
  armaPrincipal: "forca Bruta",
  armaSecundaria: "Raiva",
  atributos: {
    velocidade: 60,
    forca: 98,
    resistencia: 88
  }
}));

vingadores.push(new Personagem({
  nome: "Natasha Romanoff",
  codinome: "Viúva Negra",
  armaPrincipal: "Pistolas",
  armaSecundaria: "Adaga",
  atributos: {
    velocidade: 90,
    forca: 75,
    resistencia: 85
  }
}));

vingadores.push(new Personagem({
  nome: "Clint Barton",
  codinome: "Gavião Arqueiro",
  armaPrincipal: "Arco",
  armaSecundaria: "Flechas Explosivas",
  atributos: {
    velocidade: 88,
    forca: 70,
    resistencia: 80
  }
}));

vingadores.push(new Personagem({
  nome: "Flavio Caça-Rato",
  codinome: "Flavio Caça-Rato",
  armaPrincipal: "Faca",
  armaSecundaria: "Faca",
  atributos: {
    velocidade: 50,
    forca: 50,
    resistencia: 50
  }
}));

vingadores.push(new Personagem({
  nome: "Wanda Maximoff",
  codinome: "Feiticeira Escarlate",
  armaPrincipal: "Magia Vermelha",
  armaSecundaria: "Telecinese",
  atributos: {
    velocidade: 85,
    forca: 88,
    resistencia: 82
  }
}));
//Unwrap dos vingadores pra botar o thanos
vingadores.push(thanos)
return vingadores
}

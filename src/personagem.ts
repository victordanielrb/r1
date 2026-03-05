
//Usei IA pra transformar o codigo do pdf em imagem, ele criu essa interface que deixei pra facilitar na hora de criar, porém alterei a estrutura pra que o for só rode nos atributos
export interface PersonagemProps {
  nome: string;
  codinome: string;
  armaPrincipal: string;
  armaSecundaria: string;
  atributos: {
    velocidade: number;
    forca: number;
    resistencia: number;
  }
}

export class Personagem  {
  nome: string;
  codinome: string;
  armaPrincipal: string;
  armaSecundaria: string;
  atributos: {
    velocidade: number;
    forca: number;
    resistencia: number;
  }

  constructor(props: PersonagemProps) {
    this.nome = props.nome;
    this.codinome = props.codinome;
    this.armaPrincipal = props.armaPrincipal;
    this.armaSecundaria = props.armaSecundaria;
    this.atributos = props.atributos;
  }

  descricao(): string {
    return (
      `Nome do personagem: ${this.nome}\n` +
      `Codinome do personagem: ${this.codinome}\n` +
      `Arma principal: ${this.armaPrincipal}\n` +
      `Arma secundaria: ${this.armaSecundaria}\n` +
      `Nível de força: ${this.atributos.forca}\n` +
      `Nível de velocidade: ${this.atributos.velocidade}\n` +
      `Nível de resistência: ${this.atributos.resistencia}`
    );
  }
}

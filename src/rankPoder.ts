import { Personagem } from "./personagem"

export default class RankPoder {
    public vencedorforca: Personagem
    public vencedorVelocidade: Personagem
    public vencedorResistencia: Personagem

    constructor(personagens:Personagem[]){
        //ordena e pega o primeiro de cada atributo, logo o vencedor de cada atributo kkkk
        //Tava dando pau e desecobri que mesmo definindo novas variaveis tava tudo apontando pro mesmo endereço
        const forcaPersonagems = [...personagens].sort((a, b) => b.atributos.forca - a.atributos.forca);
        const velocidadePersonagems = [...personagens].sort((a, b) => b.atributos.velocidade - a.atributos.velocidade);
        const resistenciaPersonagems = [...personagens].sort((a, b) => b.atributos.resistencia - a.atributos.resistencia);
        console.log();
        
        this.vencedorforca = forcaPersonagems[0]
        this.vencedorVelocidade = velocidadePersonagems[0]
        this.vencedorResistencia = resistenciaPersonagems[0]

    
        
    }
    
    public checkarVencedor(personagem: Personagem) : String {
        if(personagem.nome === this.vencedorforca.nome){
            return (`${personagem.nome} é o vencedor da forca!`)
        }
        if(personagem.nome === this.vencedorVelocidade.nome){
            return (`${personagem.nome} é o vencedor da velocidade!`)
        }
        if(personagem.nome === this.vencedorResistencia.nome){
            return (`${personagem.nome} é o vencedor da resistência!`)
        }
        return (`${personagem.nome} não é o vencedor de nenhum atributo!`)
    }
    public mostrarVencedores(): void {
        console.log(`Vencedor da forca: ${this.vencedorforca.nome}`);
        console.log(`Vencedor da velocidade: ${this.vencedorVelocidade.nome}`);
        console.log(`Vencedor da resistência: ${this.vencedorResistencia.nome}`);
    }

    
}
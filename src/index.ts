import RankPoder from "../rankPoder";
import criarVingadores from "../vingadores";


const personagens  = criarVingadores();
const rankPoder = new RankPoder(personagens);

for (const personagem of personagens) {
    console.log(personagem.descricao());
    console.log(rankPoder.checkarVencedor(personagem));
    console.log('-----------------------------');
}
rankPoder.mostrarVencedores(); 
import type { ImageMetadata } from 'astro';

// Fotos estáticas da casa (pasta "fotos 11.11" do cliente)
import fachada from '../assets/fotos/fachada-frente.jpg';
import foto1 from '../assets/fotos/foto-1.jpg';
import foto2 from '../assets/fotos/foto-2.jpg';
import foto3 from '../assets/fotos/foto-3.jpg';
import foto4 from '../assets/fotos/foto-4.jpg';
import foto5 from '../assets/fotos/foto-5.jpg';

// Cartazes dos ensinamentos da Raiz de Guiné (assinados pela Choupana)
import orixala from '../assets/fotos/cartazes/orixala.jpg';
import ogum from '../assets/fotos/cartazes/ogum.jpg';
import oxossi from '../assets/fotos/cartazes/oxossi.jpg';
import xango from '../assets/fotos/cartazes/xango.jpg';
import yemanja from '../assets/fotos/cartazes/yemanja.jpg';
import yori from '../assets/fotos/cartazes/yori.jpg';
import yorima from '../assets/fotos/cartazes/yorima.jpg';
import exuGuardiao from '../assets/fotos/cartazes/exu-guardiao-agente-executor.jpg';
import exuLeis from '../assets/fotos/cartazes/exu-guarda-das-leis.jpg';
import grafia from '../assets/fotos/cartazes/grafia-raiz-de-guine.jpg';
import pontoPrata from '../assets/fotos/cartazes/ponto-riscado-prata.jpg';
import pontoNome from '../assets/fotos/cartazes/ponto-riscado-nome-da-casa.jpg';
import chakras from '../assets/fotos/cartazes/painel-chakras-orixas.jpg';

// Formato na grade: 'grande' (8 de 12 colunas), 'alta' (4 colunas, vertical) ou 'meia' (6 colunas)
export type Formato = 'grande' | 'alta' | 'meia';
export interface Foto { src: ImageMetadata; titulo: string; alt: string; formato: Formato }

// Para adicionar uma foto: coloque o arquivo em src/assets/fotos/, importe acima e inclua na lista.
// Cada linha da grade soma 12 colunas: grande + alta, alta + grande ou meia + meia.
export const fotos: Foto[] = [
  { src: foto3, formato: 'grande', titulo: 'O congá', alt: 'Congá da Choupana à luz do dia, com o arco amarelo, a cruz e o altar coberto de branco sobre o chão de areia' },
  { src: fachada, formato: 'alta', titulo: 'A fachada', alt: 'Fachada da Choupana com o ponto riscado, as letras T.U.O, a frase Seja bem-vindo e o nome da casa pintados na parede' },
  { src: foto2, formato: 'alta', titulo: 'Quadros do salão', alt: 'Parede do salão com quadros de Jesus e de guias espirituais' },
  { src: foto1, formato: 'grande', titulo: 'A assistência', alt: 'Cadeiras brancas da assistência voltadas para o congá, com espadas-de-são-jorge em floreiras' },
  { src: foto4, formato: 'meia', titulo: 'O salão visto do terreiro', alt: 'Salão da Choupana visto do terreiro de areia, com plantas e as portas de vidro ao fundo' },
  { src: foto5, formato: 'meia', titulo: 'A porta do salão', alt: 'Porta de vidro do salão entre samambaias e plantas do quintal' },
];

// Cartazes verticais: aparecem inteiros (sem corte) na seção "Ensinamentos" da galeria.
// Para adicionar um: coloque em src/assets/fotos/cartazes/, importe acima e inclua na lista.
export interface Cartaz { src: ImageMetadata; titulo: string; alt: string }
export const cartazes: Cartaz[] = [
  { src: orixala, titulo: 'Orixalá: Fé, Paz, União', alt: 'Cartaz Orixalá: Fé, Paz, União, com o atributo de Orixalá em benefício da humanidade' },
  { src: ogum, titulo: 'Ogum: Lei, Ordem, Trabalho', alt: 'Cartaz Ogum: Lei, Ordem, Trabalho, com o atributo de Ogum em benefício da humanidade' },
  { src: oxossi, titulo: 'Oxóssi: Conhecimento, Fartura, Cura', alt: 'Cartaz Oxóssi: Conhecimento, Fartura, Cura, com o atributo de Oxóssi em benefício da humanidade' },
  { src: xango, titulo: 'Xangô: Justiça, Verdade, Equilíbrio', alt: 'Cartaz Xangô: Justiça, Verdade, Equilíbrio, com o atributo de Xangô em benefício da humanidade' },
  { src: yemanja, titulo: 'Yemanjá: Amor, Maternidade, Vida', alt: 'Cartaz Yemanjá: Amor, Maternidade, Vida, com o atributo de Yemanjá em benefício da humanidade' },
  { src: yori, titulo: 'Yori: Pureza, Alegria, Inocência', alt: 'Cartaz Yori: Pureza, Alegria, Inocência, com o atributo de Yori, a linha das crianças' },
  { src: yorima, titulo: 'Yorimá: Humildade, Sabedoria, Caridade', alt: 'Cartaz Yorimá: Humildade, Sabedoria, Caridade, com o atributo de Yorimá em benefício da humanidade' },
  { src: exuGuardiao, titulo: 'Exu: Guardião, Agente, Executor', alt: 'Cartaz Exu: Guardião, Agente, Executor. Deus pensa, Orixá transmite, Exu concretiza' },
  { src: exuLeis, titulo: 'Exu: a Guarda das Leis Divinas', alt: 'Cartaz Exu: Guardião, Agente, Executor, com o atributo de Exu, a guarda das leis divinas' },
  { src: grafia, titulo: 'Grafia da Raiz de Guiné', alt: 'Cartaz Grafia da Raiz de Guiné, Umbanda Esotérica: a grafia é escrita sagrada, a lei de pemba' },
  { src: pontoPrata, titulo: 'O ponto riscado em prata', alt: 'Pingente de prata com o ponto riscado da Choupana sobre tecido preto e vermelho' },
  { src: chakras, titulo: 'Chakras principais e os Orixás', alt: 'Painel T.F.Luz dos chakras principais e suas correspondências vibratórias: Orixalá no coronário, Yemanjá no frontal, Yori no laríngeo, Xangô no cardíaco, Ogum no solar, Oxóssi no esplênico e Yorimá no básico' },
  { src: pontoNome, titulo: 'O ponto riscado da Choupana', alt: 'Ponto riscado em azul dentro de um círculo com folhagens e o nome Choupana do Caboclo Mata Virgem' },
];

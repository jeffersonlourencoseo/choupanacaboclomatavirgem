import type { ImageMetadata } from 'astro';

// Fotos estáticas da casa (pasta "fotos 11.11" do cliente)
import fachada from '../assets/fotos/fachada-frente.jpg';
import foto1 from '../assets/fotos/foto-1.jpg';
import foto2 from '../assets/fotos/foto-2.jpg';
import foto3 from '../assets/fotos/foto-3.jpg';
import foto4 from '../assets/fotos/foto-4.jpg';
import foto5 from '../assets/fotos/foto-5.jpg';

import congaVelas from '../assets/fotos/conga-velas-cruz.jpg';
import congaAltar from '../assets/fotos/conga-altar-cruz.jpg';
import pilar from '../assets/fotos/pilar-filhos-da-luz.jpg';
import salaoB from '../assets/fotos/salao-visto-do-quintal-b.jpg';
import salaoA from '../assets/fotos/salao-visto-do-quintal.jpg';
import quintalCob from '../assets/fotos/quintal-corredor-coberto.jpg';
import muroNoite from '../assets/fotos/muro-ponto-riscado-noite.jpg';
import corredorLat from '../assets/fotos/corredor-lateral-noite.jpg';
import corredorIlum from '../assets/fotos/corredor-iluminado-noite.jpg';
import pontoMuro from '../assets/fotos/ponto-riscado-muro.jpg';
import muroBemVindo from '../assets/fotos/muro-seja-bem-vindo.jpg';
import terreiroNoite from '../assets/fotos/terreiro-noite.jpg';
import cafeeiro from '../assets/fotos/cafeeiro.jpg';
import vasoErvas from '../assets/fotos/vaso-de-ervas.jpg';
import arvoreQuintal from '../assets/fotos/arvore-do-quintal.jpg';
import samambaia from '../assets/fotos/samambaia.jpg';
import samambaiaVaso from '../assets/fotos/samambaia-vaso.jpg';
import muroPlanta from '../assets/fotos/muro-ponto-riscado-planta.jpg';
import casinha from '../assets/fotos/casinha-do-terreiro-noite.jpg';
import pontoMuroB from '../assets/fotos/ponto-riscado-muro-b.jpg';
import salaoAssist from '../assets/fotos/salao-assistencia.jpg';
import congaAreia from '../assets/fotos/conga-giro-areia.jpg';
import salaoPortas from '../assets/fotos/salao-cadeiras-portas.jpg';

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

import ervasYorima from '../assets/fotos/cartazes/ervas-yorima.jpg';
import ervasXango from '../assets/fotos/cartazes/ervas-xango.jpg';
import ervasOxala from '../assets/fotos/cartazes/ervas-oxala.jpg';
import ervasOxossi from '../assets/fotos/cartazes/ervas-oxossi.jpg';
import ervasYori from '../assets/fotos/cartazes/ervas-yori.jpg';
import ervasOgum from '../assets/fotos/cartazes/ervas-ogum.jpg';
import ervasYemanja from '../assets/fotos/cartazes/ervas-yemanja.jpg';
import ervasExu from '../assets/fotos/cartazes/ervas-exu.jpg';

// Fotos da gira de 19/12/2026 (enviadas pela casa; rostos de visitantes e crianças borrados)
import gira01 from '../assets/fotos/gira-19-12/gira-19-12-01.jpg';
import gira02 from '../assets/fotos/gira-19-12/gira-19-12-02.jpg';
import gira03 from '../assets/fotos/gira-19-12/gira-19-12-03.jpg';
import gira04 from '../assets/fotos/gira-19-12/gira-19-12-04.jpg';
import gira05 from '../assets/fotos/gira-19-12/gira-19-12-05.jpg';
import gira06 from '../assets/fotos/gira-19-12/gira-19-12-06.jpg';
import gira07 from '../assets/fotos/gira-19-12/gira-19-12-07.jpg';
import gira08 from '../assets/fotos/gira-19-12/gira-19-12-08.jpg';
import gira09 from '../assets/fotos/gira-19-12/gira-19-12-09.jpg';
import gira10 from '../assets/fotos/gira-19-12/gira-19-12-10.jpg';
import gira11 from '../assets/fotos/gira-19-12/gira-19-12-11.jpg';
import gira12 from '../assets/fotos/gira-19-12/gira-19-12-12.jpg';
import gira13 from '../assets/fotos/gira-19-12/gira-19-12-13.jpg';
import gira14 from '../assets/fotos/gira-19-12/gira-19-12-14.jpg';
import gira15 from '../assets/fotos/gira-19-12/gira-19-12-15.jpg';
import gira16 from '../assets/fotos/gira-19-12/gira-19-12-16.jpg';
import gira17 from '../assets/fotos/gira-19-12/gira-19-12-17.jpg';
import gira18 from '../assets/fotos/gira-19-12/gira-19-12-18.jpg';
import gira19 from '../assets/fotos/gira-19-12/gira-19-12-19.jpg';
import gira20 from '../assets/fotos/gira-19-12/gira-19-12-20.jpg';
import gira21 from '../assets/fotos/gira-19-12/gira-19-12-21.jpg';
import gira22 from '../assets/fotos/gira-19-12/gira-19-12-22.jpg';
import gira23 from '../assets/fotos/gira-19-12/gira-19-12-23.jpg';
import gira24 from '../assets/fotos/gira-19-12/gira-19-12-24.jpg';
import gira25 from '../assets/fotos/gira-19-12/gira-19-12-25.jpg';
import gira26 from '../assets/fotos/gira-19-12/gira-19-12-26.jpg';
import gira27 from '../assets/fotos/gira-19-12/gira-19-12-27.jpg';
import gira28 from '../assets/fotos/gira-19-12/gira-19-12-28.jpg';
import gira29 from '../assets/fotos/gira-19-12/gira-19-12-29.jpg';
import gira30 from '../assets/fotos/gira-19-12/gira-19-12-30.jpg';
import gira31 from '../assets/fotos/gira-19-12/gira-19-12-31.jpg';
import gira32 from '../assets/fotos/gira-19-12/gira-19-12-32.jpg';
import gira33 from '../assets/fotos/gira-19-12/gira-19-12-33.jpg';
import gira34 from '../assets/fotos/gira-19-12/gira-19-12-34.jpg';
import gira35 from '../assets/fotos/gira-19-12/gira-19-12-35.jpg';
import gira36 from '../assets/fotos/gira-19-12/gira-19-12-36.jpg';
import gira37 from '../assets/fotos/gira-19-12/gira-19-12-37.jpg';
import gira38 from '../assets/fotos/gira-19-12/gira-19-12-38.jpg';
import gira39 from '../assets/fotos/gira-19-12/gira-19-12-39.jpg';

// Formato na grade: 'grande' (8 de 12 colunas), 'alta' (4 colunas, vertical), 'meia' (6 colunas) ou 'larga' (linha inteira)
export type Formato = 'grande' | 'alta' | 'meia' | 'larga' | 'retrato';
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
  { src: congaVelas, formato: 'grande', titulo: 'O congá à noite', alt: 'Congá da Choupana à noite, com o altar coberto de branco, a cruz de madeira, velas acesas e o painel amarelo ao fundo' },
  { src: congaAltar, formato: 'alta', titulo: 'O altar e a cruz', alt: 'Altar do congá com a cruz de madeira, velas acesas e a toalha branca sobre o chão de areia' },
  { src: pilar, formato: 'alta', titulo: 'O ponto riscado do Templo Filhos da Luz', alt: 'Pilar da casa com o ponto riscado e a inscrição Filhos da Luz, entre folhagens do quintal' },
  { src: salaoB, formato: 'grande', titulo: 'O salão visto do quintal à noite', alt: 'Salão iluminado visto do quintal à noite, com samambaias penduradas e as portas de vidro abertas' },
  { src: salaoA, formato: 'meia', titulo: 'A entrada do salão', alt: 'Entrada de vidro do salão iluminado, com plantas penduradas e samambaias no chão do quintal' },
  { src: quintalCob, formato: 'meia', titulo: 'O quintal e o corredor coberto', alt: 'Quintal da Choupana com o corredor coberto, vasos de plantas e o terreiro ao fundo' },
  { src: muroNoite, formato: 'grande', titulo: 'O muro da casa à noite', alt: 'Muro da casa iluminado à noite, com o ponto riscado, as letras T.U.O e o nome da Choupana pintados' },
  { src: corredorLat, formato: 'alta', titulo: 'O corredor lateral', alt: 'Corredor lateral coberto da casa à noite, com cadeiras e vasos de plantas ao longo da parede' },
  { src: corredorIlum, formato: 'alta', titulo: 'O corredor iluminado', alt: 'Corredor da casa iluminado à noite, com plantas em vasos e o chão de cimento claro' },
  { src: pontoMuro, formato: 'grande', titulo: 'O ponto riscado na parede', alt: 'Ponto riscado em triângulo pintado na parede, com as letras T.U.O e o nome Choupana do Caboclo Mata Virgem' },
  { src: muroBemVindo, formato: 'grande', titulo: 'Seja bem-vindo', alt: 'Muro externo da Choupana à noite com a frase Seja bem-vindo, o ponto riscado e uma planta na frente' },
  { src: terreiroNoite, formato: 'alta', titulo: 'O terreiro à noite', alt: 'Terreiro de terra batida à noite, com plantas ao fundo e a luz do salão à direita' },
  { src: cafeeiro, formato: 'alta', titulo: 'O pé de café', alt: 'Pé de café com frutos verdes no quintal da Choupana' },
  { src: vasoErvas, formato: 'grande', titulo: 'As ervas do quintal', alt: 'Vaso grande com ervas verdes sobre o piso de cimento do quintal' },
  { src: arvoreQuintal, formato: 'grande', titulo: 'O quintal', alt: 'Árvore de folhas finas no quintal da Choupana, com samambaias e a parede branca ao fundo' },
  { src: samambaia, formato: 'alta', titulo: 'Samambaia', alt: 'Samambaia viçosa junto à parede da casa' },
  { src: samambaiaVaso, formato: 'alta', titulo: 'Samambaia no vaso', alt: 'Samambaia em vaso, com folhas longas, encostada na parede branca' },
  { src: muroPlanta, formato: 'grande', titulo: 'O muro e o ponto riscado', alt: 'Muro da Choupana com o ponto riscado em triângulo, as letras T.U.O e uma palmeira-ponytail em primeiro plano' },
  { src: casinha, formato: 'meia', titulo: 'O fundo do terreiro à noite', alt: 'Pequena construção no fundo do terreiro à noite, com a porta aberta iluminada em vermelho e branco' },
  { src: pontoMuroB, formato: 'meia', titulo: 'O nome da casa na parede', alt: 'Parede da casa com o ponto riscado e o nome Choupana do Caboclo Mata Virgem pintado em azul' },
  { src: salaoAssist, formato: 'meia', titulo: 'O salão e a assistência', alt: 'Salão da Choupana com cadeiras brancas, espadas-de-são-jorge em floreiras e as portas de vidro ao fundo' },
  { src: congaAreia, formato: 'meia', titulo: 'O terreiro de areia', alt: 'Terreiro de areia da Choupana diante do congá, com o altar ao fundo, a cruz iluminada em roxo e espadas-de-são-jorge em primeiro plano' },
  { src: salaoPortas, formato: 'larga', titulo: 'O salão e as portas de vidro', alt: 'Salão da Choupana com cadeiras brancas dispostas ao lado das espadas-de-são-jorge, quadros na parede e as portas de vidro abertas para o quintal' },
  // Gira de 19/12/2026: 3 por linha (formato retrato, 3:4)
  { src: gira01, formato: 'retrato', titulo: 'O salão durante a gira', alt: 'Médium de branco de pé no terreiro de areia, diante do congá, durante a gira de 19 de dezembro' },
  { src: gira02, formato: 'retrato', titulo: 'Abertura da gira', alt: 'Médium de branco falando diante do congá, com a assistência sentada à direita e cadeiras brancas em primeiro plano' },
  { src: gira03, formato: 'retrato', titulo: 'O congá visto da assistência', alt: 'Médium de pé diante do congá, com cadeiras brancas e espadas-de-são-jorge em floreiras em primeiro plano' },
  { src: gira04, formato: 'retrato', titulo: 'Médium no terreiro de areia', alt: 'Médium de branco de perfil no terreiro de areia, com outros médiuns ao fundo, na gira de 19 de dezembro' },
  { src: gira05, formato: 'retrato', titulo: 'O terreiro durante a gira', alt: 'Médium de branco de costas no terreiro de areia, com as cadeiras e as plantas do salão ao fundo' },
  { src: gira06, formato: 'retrato', titulo: 'Médium de perfil no terreiro', alt: 'Médium de branco de perfil no terreiro de areia, com outra médium ao fundo, junto às paredes do salão' },
  { src: gira07, formato: 'retrato', titulo: 'Mãos abertas no terreiro', alt: 'Médium de branco com as mãos abertas, de pé no terreiro de areia, durante a gira' },
  { src: gira08, formato: 'retrato', titulo: 'A bênção diante do congá', alt: 'Médium coloca a mão sobre a cabeça de outra médium, diante do altar com a cruz e as velas' },
  { src: gira09, formato: 'retrato', titulo: 'A bênção diante do altar', alt: 'Duas médiuns de branco diante do altar, com a cruz de madeira, as velas e o painel amarelo ao fundo' },
  { src: gira10, formato: 'retrato', titulo: 'Entrega diante do congá', alt: 'Dois médiuns de branco diante do altar, com as mãos em posição de oração' },
  { src: gira11, formato: 'retrato', titulo: 'Espadas-de-são-jorge e o congá', alt: 'Espadas-de-são-jorge em primeiro plano e o congá com a cruz ao fundo, no salão da Choupana' },
  { src: gira12, formato: 'retrato', titulo: 'Momento de recolhimento', alt: 'Médium de branco sentado em um banco ao lado do altar, no terreiro de areia' },
  { src: gira13, formato: 'retrato', titulo: 'Rumo ao congá', alt: 'Médium de branco de costas caminhando pelo terreiro de areia em direção ao congá' },
  { src: gira14, formato: 'retrato', titulo: 'Médiuns da casa', alt: 'Médiuns de branco sentados em cadeiras brancas no salão, com quadros de guias espirituais na parede' },
  { src: gira15, formato: 'retrato', titulo: 'O altar e a cruz de madeira', alt: 'Médium de branco de pé ao lado do altar, com a cruz de madeira, velas acesas e plantas' },
  { src: gira16, formato: 'retrato', titulo: 'O salão visto do fundo', alt: 'Salão da Choupana visto do fundo, com cadeiras brancas, espadas-de-são-jorge em floreiras e um médium sentado' },
  { src: gira17, formato: 'retrato', titulo: 'O terreiro e o congá', alt: 'Médium de pé no centro do terreiro diante do congá, com outro médium sentado em primeiro plano' },
  { src: gira18, formato: 'retrato', titulo: 'Acendendo a vela', alt: 'Médium de branco acende uma vela junto à cruz de madeira, no altar do congá' },
  { src: gira19, formato: 'retrato', titulo: 'Cuidando do altar', alt: 'Médium de branco arruma o altar, com a cruz de madeira, as velas e o painel amarelo ao fundo' },
  { src: gira20, formato: 'retrato', titulo: 'Médium junto ao altar', alt: 'Médium de branco de pé junto ao altar, com o painel amarelo, a cruz e as velas' },
  { src: gira21, formato: 'retrato', titulo: 'Diante do painel amarelo', alt: 'Médium de branco de pé diante do altar, com o painel amarelo e a cruz de madeira ao fundo' },
  { src: gira22, formato: 'retrato', titulo: 'Gira no salão', alt: 'Médium de branco de pé diante do congá, com o colar de contas no pescoço' },
  { src: gira23, formato: 'retrato', titulo: 'O salão visto da entrada', alt: 'Salão da Choupana visto da entrada, com o piso claro, o terreiro de areia e o congá ao fundo' },
  { src: gira24, formato: 'retrato', titulo: 'Preparando o congá', alt: 'Médium de branco de costas arruma o altar do congá, com a cruz de madeira e plantas' },
  { src: gira25, formato: 'retrato', titulo: 'A defumação no terreiro', alt: 'Médiuns de branco no terreiro de areia, uma delas com o defumador na mão' },
  { src: gira26, formato: 'retrato', titulo: 'Defumação na gira', alt: 'Médium de branco com colar de contas e, ao fundo, uma médium com o defumador' },
  { src: gira27, formato: 'retrato', titulo: 'O defumador', alt: 'Médium prepara o defumador de barro junto a outro médium, no terreiro de areia' },
  { src: gira28, formato: 'retrato', titulo: 'Defumação no congá', alt: 'Médium de branco gira o defumador diante do altar, com a cruz e as velas' },
  { src: gira29, formato: 'retrato', titulo: 'Médiuns na gira', alt: 'Médiuns de branco no terreiro de areia, durante a gira de 19 de dezembro' },
  { src: gira30, formato: 'retrato', titulo: 'Braços erguidos diante do congá', alt: 'Médium de branco com os braços erguidos diante do congá, com a luz azul sobre a cruz' },
  { src: gira31, formato: 'retrato', titulo: 'Saudação ao congá', alt: 'Médium de branco com os braços erguidos diante do altar, com a cruz, as velas e o painel amarelo' },
  { src: gira32, formato: 'retrato', titulo: 'O turíbulo diante da cruz', alt: 'Médium de branco com o turíbulo diante da cruz de madeira, no altar do congá' },
  { src: gira33, formato: 'retrato', titulo: 'Médiuns trabalhando no salão', alt: 'Médium de branco de perfil e outra médium ao fundo preparando o espaço, no terreiro de areia' },
  { src: gira34, formato: 'retrato', titulo: 'Médiuns no terreiro', alt: 'Médiuns de branco no terreiro de areia, diante do disco de barro pendurado na parede' },
  { src: gira35, formato: 'retrato', titulo: 'Médiuns lado a lado', alt: 'Dois médiuns de branco lado a lado no terreiro de areia, com as paredes e as cadeiras do salão ao fundo' },
  { src: gira36, formato: 'retrato', titulo: 'O terreiro visto de dentro', alt: 'Médium de branco de costas no terreiro de areia, com as espadas-de-são-jorge e a porta de vidro ao fundo' },
  { src: gira37, formato: 'retrato', titulo: 'Médium com o charuto', alt: 'Médium de branco com colar de contas, segurando um charuto, no terreiro de areia' },
  { src: gira38, formato: 'retrato', titulo: 'Trabalho no terreiro', alt: 'Dois médiuns de branco no terreiro de areia durante a gira, um deles com um charuto na mão' },
  { src: gira39, formato: 'retrato', titulo: 'Médiuns reunidos no salão', alt: 'Médiuns de branco reunidos no salão da Choupana, ao lado do altar' },
];

// Cartazes verticais: aparecem inteiros (sem corte) na página /cartazes/.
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
  { src: ervasYorima, titulo: 'Ervas de Yorimá', alt: 'Cartaz Ervas de Yorimá: milome, alfavaca, eucalipto, sete sangria, tamarindo, guiné pipiu e trombeta, com o ponto riscado da Choupana' },
  { src: ervasXango, titulo: 'As 7 ervas de Xangô', alt: 'Cartaz As 7 ervas de Xangô: alecrim, mangueira, café, goiaba, lírio branco, limão e abacate, com o ponto riscado da Choupana' },
  { src: ervasOxala, titulo: 'Ervas de Oxalá', alt: 'Cartaz Ervas de Oxalá: jasmim, girassol, louro, mirra, arruda e boldo, com o ponto riscado da Choupana' },
  { src: ervasOxossi, titulo: 'Ervas de Oxóssi', alt: 'Cartaz Ervas de Oxóssi: erva-doce, erva da jurema, guiné, cipó caboclo, alfazema, sabugueiro e parreira do mato, com o ponto riscado da Choupana' },
  { src: ervasYori, titulo: 'Ervas de Yori', alt: 'Cartaz Ervas de Yori: manjericão, melão de são Caetano, capim santo, amora, morangos, pombinha e pitanga, com o ponto riscado da Choupana' },
  { src: ervasOgum, titulo: 'Ervas de Ogum', alt: 'Cartaz Ervas de Ogum: romã, espada de são Jorge, samambaia, jurubeba, abre caminho, macaé e losna, com o ponto riscado da Choupana' },
  { src: ervasYemanja, titulo: 'Ervas de Yemanjá', alt: 'Cartaz de ervas sagradas consagradas a Yemanjá: panacéia, oriri de Oxum, arruda fêmea, rosas brancas, anis estrelado e lágrima de Nossa Senhora, com o ponto riscado da Choupana' },
  { src: ervasExu, titulo: 'Ervas de Exu', alt: 'Cartaz de ervas sagradas para os trabalhos de Exu: comigo ninguém pode, vence tudo, espada de são Jorge, amendoeira, aroeira, erva do fogo e pimenta, com o ponto riscado da Choupana' },
];

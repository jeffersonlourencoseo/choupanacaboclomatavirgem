// /llms.txt gerado na publicação: as datas das giras saem de src/data/giras.ts.
import { site, enderecoLinha } from '../config/site';
import { proximas, hojeISO, diaSemana, horaInicio, horaFim } from '../data/giras';

const dataBR = (iso: string) => iso.split('-').reverse().join('/');
const hora = (h: string) => h.replace(':00', 'h');

const paginas: [string, string, string][] = [
  ['Início', '/', 'apresentação da casa, linhas de trabalho, tour 360°, avaliações e como chegar'],
  ['O Mestre', '/mestre/', `${site.mestre.nome}, ${site.mestre.anosReligiao} anos de religião, conduz a casa desde a fundação (${dataBR(site.fundacao.iso)}); giras, atendimentos e consultas`],
  ['A casa', '/a-casa/', `história, regente, ${site.mestre.nome} e a ${site.vertente}`],
  ['Giras', '/giras/', 'dia, horário, como funciona a gira, linhas e doações'],
  ['Primeira visita', '/primeira-visita/', 'passo a passo para quem vai a um terreiro pela primeira vez'],
  ['Tour 360°', '/tour-virtual/', '12 ambientes da casa em fotos 360°, de dia e à noite'],
  ['Galeria', '/galeria/', 'fotos do congá, do terreiro, da assistência e do salão'],
  ['Cartazes', '/cartazes/', 'cartazes dos ensinamentos da Raiz de Guiné: Orixás, Exu, ervas, grafia e chakras'],
  ['Vídeos', '/videos/', 'pontos cantados (Caboclo Mata Virgem, Oxóssi, Exu Maré, Povo de Carangola, "Aonde bate a cachoeira"), um vídeo sobre a casa e um sobre o ponto cantado segundo Mestre Yapacany (W. W. da Matta e Silva)'],
  ['Blog', '/blog/', 'textos semanais sobre Umbanda, entidades, giras, ervas e notícias da casa (RSS em /rss.xml)'],
  ['Como chegar', '/contato/', 'endereço, mapa, WhatsApp e redes sociais'],
];

export function GET() {
  const hoje = hojeISO();
  const datas = proximas(hoje).slice(0, 6);
  const horario = `${hora(horaInicio)} às ${hora(horaFim)}`;
  const agenda = datas.length
    ? [
        `Próximas giras abertas (lista gerada em ${dataBR(hoje)}):`,
        ...datas.map((d) => `  - ${dataBR(d)} (${diaSemana(d)}), ${horario}`),
        `- Calendário completo: ${site.url}/giras/#calendario`,
      ]
    : [`Datas das próximas giras: ${site.url}/giras/#calendario`];

  const texto = [
    `# ${site.nome}`,
    '',
    `> Templo de ${site.vertente} em ${site.endereco.bairro}, ${site.endereco.cidade} (${site.endereco.uf}). Casa de caridade regida pelo ${site.regente} e conduzida pelo ${site.mestre.nome}, filiada ao ${site.filiacao.nome}. ${site.giras.resumo}, com atendimento ${site.giras.atendimento} de Caboclos, Pretos Velhos, Crianças e Exu.`,
    '',
    '## Dados da casa',
    `- Endereço: ${enderecoLinha.replace(site.endereco.cep, `CEP ${site.endereco.cep}`)}`,
    `- WhatsApp e telefone: ${site.telefone}`,
    `- Giras abertas: ${horario}, ${site.giras.frequencia}`,
    `- ${agenda[0]}`,
    ...agenda.slice(1),
    `- Atendimento: ${site.giras.atendimento}`,
    '- Orientação: vir de roupa clara e respeitar a liturgia da casa',
    '- Acolhimento: entrada, assentos e banheiro acessíveis; fraldário; estacionamento gratuito; casa que acolhe a comunidade LGBTQIA+',
    `- Instagram: ${site.redes.instagram}`,
    `- Facebook: ${site.redes.facebook}`,
    '- Google Maps: https://www.google.com/maps/place/?q=place_id:ChIJT5yXN9ZZmQARae5gYhyhCC4',
    '',
    '## Páginas',
    ...paginas.map(([nome, caminho, resumo]) => `- [${nome}](${site.url}${caminho}): ${resumo}`),
    '',
  ].join('\n');

  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

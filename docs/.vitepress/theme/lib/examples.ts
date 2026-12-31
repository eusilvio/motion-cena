/** The two finished videos: shown on the landing and on the examples page of each locale. */
// only the posters load with the page; each MP4 downloads when the visitor presses play
import googleUrl from "../../../../creatives/exemplos/google-produtos.mp4?url";
import anthropicUrl from "../../../../creatives/exemplos/anthropic-mesma-forma.mp4?url";
import googlePoster from "../../../exemplos/google-produtos.jpg";
import anthropicPoster from "../../../exemplos/anthropic-mesma-forma.jpg";

export interface ExampleVideo {
  src: string;
  poster: string;
  title: string;
  meta: string;
  idea: string;
}

export const exampleVideos = (pt: boolean): ExampleVideo[] => [
  {
    src: googleUrl,
    poster: googlePoster,
    title: pt ? "Google, o pontinho azul" : "Google, the little blue dot",
    meta: pt ? "20 s, vertical" : "20 s, vertical, in Portuguese",
    idea: pt
      ? "O ponto azul do Maps é você. Ele vira cursor, pino, borracha e lacre de envelope, sem corte."
      : "The blue dot in Maps is you. It becomes a cursor, a pin, an eraser and an envelope seal, with no cuts.",
  },
  {
    src: anthropicUrl,
    poster: anthropicPoster,
    title: pt ? "Anthropic, a mesma forma" : "Anthropic, the same shape",
    meta: pt ? "30 s, vertical" : "30 s, vertical, in Portuguese",
    idea: pt
      ? "Uma linha só atravessa folha, rio, neurônio e cidade. Ela quebra, e mãos de um desenho antigo a realinham."
      : "A single line runs through a leaf, a river, a neuron and a city. It breaks, and hands from an old drawing realign it.",
  },
];

export const examplesNote = (pt: boolean) =>
  pt
    ? "Projetos conceituais, não oficiais: sem vínculo com o Google ou a Anthropic. As marcas são dos seus donos."
    : "Unofficial concept projects, not affiliated with Google or Anthropic. Trademarks belong to their owners.";

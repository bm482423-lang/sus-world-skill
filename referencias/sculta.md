# Objetos com o Sculta

Pedido do Bruno (2026-12-26): "quero que uses o sculta para tudo oq é plano principal, por exemplo na imagem do farol so n devias usar nas casas ao fundo". Vale para os vídeos novos; os já agendados ficam como estão.

O [Sculta](https://github.com/wrong-nebula/sculta) (npm `sculta-3d`, versão 0.5.1 fixa em `motor/package.json`) modela objetos 3D na cloud, sem GPU nem Blender. Só modela: a animação e o render continuam no nosso motor.

## O que se faz com o Sculta
| Plano | Como se faz |
|---|---|
| Tudo o que está perto da ação ou se vê de perto: objeto da história, móveis, portas, montras, candeeiros, muros, árvores, veículos, o edifício onde a cena acontece | Sculta |
| Fundo distante: casas ao longe, montes, mar, nuvens, céu | Peças simples de `world.js` |
| Chão liso, luzes, brilhos, fumo, água, letras, papéis escritos | Motor |
| Personagens e o que têm na mão | 2D (`chars.js`), até o Bruno decidir outra coisa |

## Quem escreve os objetos
Um modelo mais barato: **Sonnet**, com a ferramenta Agent (`model: "sonnet"`). Testado a 2026-12-26 com o mesmo farol: ficou ao nível do modelo atual. O Haiku ficou claramente mais simples (caixas, poucos pormenores), por isso não se usa. A história, os cenários montados e o resto do vídeo ficam no modelo da conversa.

- Juntar os objetos em 1 ou 2 pedidos, cada um com 3 a 6 objetos. Cada pedido gasta à volta de 100 mil tokens, por isso não abrir um por objeto.
- Texto do pedido: "Read <pasta>/sculta/BRIEF.md and do that task in <pasta>." mais a lista de objetos com nome, medidas, cores, peças que mexem ou acendem e o que se vê de perto.
- Reutilizar primeiro os `.sculta` que já existem em `motor/sculta/` e em `cenarios-extra/`.
- Se a ferramenta Agent não existir ou o modelo falhar, escrever os objetos na própria conversa. O vídeo não para por isso.

## Pôr no motor
1. `npm i --ignore-scripts` e `bash objetos.sh`: cria os `.glb` (menos de 1 s cada).
2. Em `story.js`: `const GLB=['sculta/faro.glb'];`. São carregados antes de o cenário ser criado.
3. No ficheiro do cenário: `import {sculta} from './sculta.js';` e `const F=sculta(grupo,'sculta/faro.glb',x,y,z,{s:1,r:[0,0,0]});`.
4. Animar com `F.g` (tudo) ou `F.part.nome` (uma peça: porta, tampa). Peça que acende: `{mats:{lamp:meuMaterial}}`.

`sculta.js` dá as cores lisas e o contorno do canal. O contorno normal é 0.026; as peças `thin_` levam 0.011.

## Cuidados
- O buraco na parede é um pouco maior do que a moldura, senão as cores piscam.
- Peça que roda (porta, tampa): modelar à parte, com o eixo de rotação em x=y=0, e colocar no sítio pelo motor.
- Ver sempre stills no motor, e não só a imagem do Sculta: a escala ao lado das personagens só se vê aí.
- Custo medido no farol: quase nada no plano geral, até cerca de 20% por frame nos planos de perto.
- No fim do vídeo, guardar os `.sculta` que sirvam para outros em `motor/sculta/`. Os `.glb` não vão para o repositório.

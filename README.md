# Jogos em JavaScript · Códigos&Projetos

Jogos 2D construídos do zero em JavaScript no canal [@codigosprojetos](https://www.youtube.com/@codigosprojetos). Cada pasta tem o jogo pronto para jogar no navegador e o código-fonte exatamente igual ao mostrado no vídeo.

| # | Jogo | Jogar ao vivo | Código |
|---|---|---|---|
| 1 | Space Impact (Fase 1 + Boss · KAPLAY) | [aactary.github.io/jogos/space-impact](https://aactary.github.io/jogos/space-impact/) | [`space-impact/`](space-impact/) |

## Space Impact (Fase 1 + Boss)

- **1 arquivo de código:** [`space-impact/main.js`](space-impact/main.js) tem **626 linhas** e é idêntico ao código final do vídeo.
- **Zero imagens externas:** a nave, os 3 tipos de inimigos, a cápsula bônus, a caixa de míssil, os corações, as explosões e o Boss (`32×26`) são desenhados como matrizes de texto dentro do próprio JavaScript e transformados em sprites em tempo de execução.
- **Motor:** [KAPLAY](https://kaplayjs.com/) `3001.0.19` (`kaplay.mjs` incluído na pasta, sem precisar instalar nada).
- **Trilha e efeitos originais:** os 12 arquivos `.wav` em `space-impact/sons/` são chiptunes e efeitos sintetizados pelo canal.

### Controles

- **Setas (`↑ ↓ ← →`):** mover a nave pela arena
- **`Espaço`:** disparo contínuo (com cadência controlada)
- **`X`:** disparar míssil especial (causa 8 de dano; recarrega coletando caixas das cápsulas bônus)
- **Clique na tela:** ativa o áudio no navegador (regra de autoplay dos browsers)

### Como rodar localmente

Como o projeto usa módulos ES (`importmap`) e carrega os áudios `.wav`, sirva a pasta por HTTP local (não abra via `file://`):

```bash
cd space-impact
python3 -m http.server 8766
```

Depois abra `http://localhost:8766`.

## Licença

[MIT](LICENSE): use, estude, copie e modifique à vontade, inclusive em projetos comerciais.

<p align="center"><img src="docs/pt/banner.svg" alt="DOCSology: cada música numa página, cada cifra na sua sílaba" width="100%"></p>

<p align="center"><b>Português</b> · <a href="README.en.md">English</a></p>

<p align="center">
<a href="https://github.com/ismaelmatoso/docsology-app/releases/latest"><img alt="versão" src="https://img.shields.io/github/v/release/ismaelmatoso/docsology-app?style=flat-square&label=vers%C3%A3o&color=0C6874"></a>
<a href="https://github.com/ismaelmatoso/docsology-app/releases/latest"><img alt="Windows 10+" src="https://img.shields.io/badge/Windows-10%2B-2B7A8B?style=flat-square"></a>
<a href="https://ismaelmatoso.github.io/docsology-app/"><img alt="Telemóvel e tablet" src="https://img.shields.io/badge/Telem%C3%B3vel%20e%20tablet-no%20navegador-2B7A8B?style=flat-square"></a>
<img alt="funciona sem internet" src="https://img.shields.io/badge/funciona%20sem%20internet-3F6B57?style=flat-square">
<img alt="gratuito, sem anúncios" src="https://img.shields.io/badge/gratuito%2C%20sem%20an%C3%BAncios-3F6B57?style=flat-square">
<a href="LICENSE"><img alt="AGPL-3.0" src="https://img.shields.io/badge/licen%C3%A7a-AGPL--3.0-5B6770?style=flat-square"></a>
<a href="https://ko-fi.com/ismaelmatoso"><img alt="Ko-fi" src="https://img.shields.io/badge/Ko--fi-Apoiar-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white"></a>
</p>

O **DOCSology** é um programa gratuito para repertórios de igreja com cifras. Dás-lhe o documento Word que já tens, com anos de músicas, tons e formatações diferentes, e ele separa as músicas, põe cada cifra sobre a sua sílaba, aponta o que está mal e arruma cada uma numa só página.

Depois mudas o tom com um clique, imprimes um livrinho, levas a letra para a projeção, ensaias em casa e tocas a partir do ecrã. Começa vazio: cada igreja traz as suas músicas.

<p align="center"><a href="https://github.com/ismaelmatoso/docsology-app/releases/latest"><b>Descarregar para Windows</b></a> &nbsp;·&nbsp; <a href="https://ismaelmatoso.github.io/docsology-app/"><b>Abrir no Telemóvel ou Tablet</b></a></p>

<img src="docs/pt/editor.png" alt="O editor: a lista, a página da música e as ferramentas de tom e revisão" width="100%">

## Para Quem É

| | Com o DOCSology… |
|---|---|
| 🎸 **Quem toca** | vê a música no seu tom, com capo ou acordes simples, e os desenhos para guitarra e piano |
| 🎤 **Quem canta** | tem a letra limpa, revista e sempre igual à dos outros, no papel ou no telemóvel |
| 📽️ **Quem projeta** | leva tudo para o Holyrics, OpenLP e outros, já dividido em slides, sem copiar e colar |
| 📚 **Quem organiza** | deixa de lutar com o Word: índices, temas, números e páginas fazem-se sozinhos |

## O Que Faz

<table>
<tr>
<td width="50%" valign="top"><img src="docs/pt/worship.png" alt="Modo Culto" width="100%"><br><b>Modo Culto</b><br><sub>Uma parte de cada vez, o maior possível. Avança com as setas, um pedal ou o dedo.</sub></td>
<td width="50%" valign="top"><img src="docs/pt/study.png" alt="Estudar" width="100%"><br><b>Estudar</b><br><sub>Acordes na guitarra e no piano, e um treino em que a letra avança contigo. Com metrónomo e afinador.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/pt/print.png" alt="Imprimir" width="100%"><br><b>Imprimir</b><br><sub>A4 ou livrinho A5 para dobrar, com cifras ou só com a letra, com índice e índice temático.</sub></td>
<td width="50%" valign="top"><img src="docs/pt/export.png" alt="Exportar" width="100%"><br><b>Exportar</b><br><sub>Holyrics, Word, PDF, ChordPro, OpenLP e mais. As cifras seguem em comentário, só para os músicos.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/pt/hymnals.png" alt="Hinários" width="100%"><br><b>Hinários</b><br><sub>Os hinários que importares ficam à mão, sem internet. Cada hino entra no repertório com um clique.</sub></td>
<td width="50%" valign="top"><img src="docs/pt/phone.png" alt="No Telemóvel" width="46%"><br><b>No Telemóvel</b><br><sub>A mesma música, ajustada ao ecrã de quem está a tocar.</sub></td>
</tr>
<tr>
<td colspan="2" valign="top"><img src="docs/pt/group.png" alt="Repertório em Grupo" width="100%"><br><b>Repertório em Grupo</b><br><sub>O mesmo repertório em todos os aparelhos do grupo de louvor. Convidas com um link ou um código QR, aprovas cada pessoa e decides quem muda músicas e quem só as vê. Fica no Google Drive da igreja, cifrado.</sub></td>
</tr>
</table>

**E também:** corrige ortografia, gramática e maiúsculas reverentes (*Tua*, *Senhor*) em português e inglês · simplifica acordes · guarda comentários para os músicos · muda o tom só de uma parte · tem cores claras, escuras e preto puro.

```mermaid
flowchart LR
  A["Word, PDF, texto,<br/>ChordPro"] --> D(["DOCSology"])
  B["Holyrics, OpenLP,<br/>SongSelect e outros"] --> D
  C["Hinários"] --> D
  D --> E["A4, livrinho A5, PDF"]
  D --> F["Projeção"]
  D --> G["Modo Culto<br/>e telemóvel"]
  D --> H["Ensaio"]
  D <--> I["Grupo de louvor"]
```

## Instalar

**No computador** (Windows 10 ou mais recente, 64 bits)

1. Descarrega o `DOCSology-…-Setup.exe` da [versão mais recente](https://github.com/ismaelmatoso/docsology-app/releases/latest) e abre-o. Não pede direitos de administrador.
2. Se o Windows disser que não conhece o programa, carrega em **Mais informações** e **Executar mesmo assim**: ainda não está assinado.
3. A partir daí atualiza-se sozinho: a versão nova entra da próxima vez que o abrires. Na **Ajuda** podes procurar já ou desligar isto.

**No telemóvel ou tablet**, para tocar e consultar

1. Abre [a página do programa](https://ismaelmatoso.github.io/docsology-app/) e junta-a ao ecrã inicial: **Partilhar**, **Adicionar ao Ecrã Principal** no iPhone ou iPad; **⋮**, **Adicionar ao ecrã principal** no Android.
2. Em **Ficheiro**, abre o teu `.dxgy`; ou abre o link do convite, se a tua igreja tiver um grupo. A partir daí funciona sem internet.

<details>
<summary><b>O antivírus travou o programa?</b></summary>
<br>

Como ainda não está assinado, alguns (o Avast, por exemplo) seguram cada versão nova enquanto a analisam. Espera que acabe, ou junta `%LOCALAPPDATA%\Programs\DOCSology` às exceções. As músicas estão noutro sítio e não são afetadas.

</details>

## Começar

1. Carrega em **Importar** e escolhe o teu documento. No Word, o nome de cada música deve usar o estilo *Título 1*.
2. Percorre **Por Rever**: **Aplicar Tudo** faz as correções certas e as dúvidas esperam por ti.
3. Muda o tom, imprime, exporta ou abre o **Modo Culto**.

Ainda não tens nada para importar? A **Ajuda** tem uma **Visita Guiada** com músicas de exemplo.

<details>
<summary><b>Guia Completo, Função a Função</b></summary>
<br>

1. **Importar** um `.docx` em que o nome de cada música use o estilo *Título 1*, um PDF com texto, uma cifra em texto ou ChordPro (`.txt`, `.cho`), ou músicas de outro programa: Holyrics (`.json`, `.mufl`), OpenLP, OpenSong, EasiSlides, VideoPsalm, Datasoul, SongSelect (`.usr`) ou EasyWorship (`.txt`).
2. Compara o ficheiro com *Na App*, escolhe as músicas e importa. Para juntar uma copiada de um site, usa **Colar Letra ou Cifra**.
3. Percorre **Por Rever**. **Aplicar Tudo** faz as correções certas; as dúvidas esperam por ti. Se um refrão estiver escrito várias vezes sem nome, a app pergunta se é o refrão. A ortografia e a gramática são verificadas sem internet, em português de Portugal ou do Brasil e em inglês britânico ou americano; **Está Bem Escrita** ensina-lhe uma palavra.
4. Arrasta as cifras, ou clica numa e usa as setas. Clica em qualquer dado no topo da página, ou no nome de uma secção, para o editar; aí também mudas o tipo da parte, a fundes com as vizinhas ou a divides, e deixas comentários para os músicos, que nunca são projetados. Para repetir uma parte noutro sítio, basta o nome dela. A barra por baixo da página passa à música anterior ou seguinte e muda o tamanho (também com Ctrl e a roda do rato); arrasta uma zona vazia para a mover.
5. **Hinários** guarda os hinários que importares (ficheiros OpenLyrics ou um banco de hinos `.zip`). Cada hino aparece uma vez, com as versões dos outros livros ao lado, e entra no repertório com um clique.
6. **Imprimir** faz o repertório, uma música ou um tema: A4 com cifras, ou um livrinho A5 com cifras ou só com a letra, com índice e índice temático. **Guardar PDF** dá as mesmas páginas num ficheiro.
   - O livrinho sai em folhas A4, dos dois lados, viradas pela margem curta; depois é só dobrar o monte ao meio.
   - Em A5, uma música comprida pode ocupar duas páginas lado a lado. Se começasse à direita, a app avisa e propõe outro número.
7. **Exportar** cria uma cópia DOCSology para segurança ou partilha, um documento Word com uma música por página, um ficheiro ChordPro, ficheiros para o OpenLP, OpenSong, EasiSlides, VideoPsalm, Datasoul ou em texto, ou um ficheiro para o **Holyrics**: duas linhas por slide, ou as que escolheres, sem nunca misturar secções, com as cifras em comentário por cima de cada linha. Depois de guardar, aparecem os passos a seguir no Holyrics.
8. **Estudar** mostra os acordes da música na guitarra, no piano ou em ambos, numa folha para imprimir ou apresentar. O **Treino** toca contigo: a letra avança sílaba a sílaba à velocidade que escolheres, linha a linha se quiseres, e **Marcar o Ritmo** ensina-lhe quanto dura cada acorde. Há **metrónomo** e **afinador** para voz, guitarra e piano. O repertório só muda se carregares em **Guardar na Música**. Os nomes podem ser C D E ou Dó Ré Mi.
9. **Selecionar**, por baixo da lista, marca músicas para lhes dar temas, imprimir, exportar ou apagar.
10. **Ficheiro** abre repertórios e diz onde está guardado o teu: só dentro do programa, ou num ficheiro `.dxgy` teu (no OneDrive, numa pen), que passa a receber cada alteração sozinho. Tem também os recentes e as cópias de segurança.
    - Se o ficheiro faltar, continuas a trabalhar e ele é atualizado quando voltar. Se outro computador também o tiver alterado, a app pergunta com que versão ficas e guarda a outra.
    - **Partilhar com um Grupo** põe o mesmo repertório em todos os aparelhos. Quem o cria entra com a conta Google da igreja e envia um convite com prazo. Quem o recebe escreve o seu nome e devolve um pedido; só entra depois de aceite. O **Utilizador** vê, treina e imprime, sem conta Google. O **Gestor** muda músicas e convida utilizadores. O **Admin** faz tudo. No telemóvel vê-se e treina-se; as músicas mudam-se no computador.
    - Nada fica preso a uma pessoa: **Passar o Controlo** dá o grupo a um novo responsável e **Mudar de Conta Google** leva o ficheiro para outra conta, sem ninguém ter de entrar de novo no grupo.
    - **Trocar de Perfil** guarda vários perfis no mesmo aparelho. Se o computador se perder, **Recuperar com a Conta Google** devolve o lugar a responsáveis, admins e gestores.
    - Se duas pessoas mudarem a mesma música, a app mostra as duas versões e tu escolhes.
11. **Importar** também aceita o `.dxgy` de outra igreja: as músicas que já tens aparecem marcadas, lado a lado com as tuas.
12. **Modo Culto**, por baixo da página, mostra a música para tocar a partir do ecrã: uma parte de cada vez, o maior possível, ou a música inteira. Avanças com as setas, um pedal ou o dedo; o metrónomo e o afinador também lá estão.
13. **Anular** e **Refazer** andam para trás e para a frente.
14. **Cores e Letra** muda as cores, o tipo de letra (qualquer um instalado no computador) e a moldura à volta dos refrões e pontes. Os dois últimos botões do topo mudam o aspeto e o idioma.

</details>

## As Tuas Músicas São Tuas

* **Ficam contigo.** O repertório está no teu computador, dentro do programa ou num ficheiro `.dxgy` onde quiseres. No Windows, dois cliques abrem-no.
* **Guardam-se sozinhas.** Há uma cópia de segurança por dia e outra sempre que apagas músicas: ficam as dez mais recentes, e uma por dia durante trinta dias.
* **Sem internet, tudo funciona.** Só é usada quando carregas em **Procurar Vídeo**, **Ver Vídeo**, **Procurar Online** ou **Confirmar Online**, e para perguntar ao GitHub, ao abrir, se há uma versão mais recente. Num grupo, também para sincronizar; sem rede, segue mais tarde.
* **Nada sai daqui sem tu quereres.** As músicas só saem do computador se as partilhares, e aí seguem cifradas para o Google Drive de quem criou o grupo. Vê a [política de privacidade](https://ismaelmatoso.github.io/docsology-app/privacy.html) e os [termos](https://ismaelmatoso.github.io/docsology-app/terms.html).

Encontraste um erro ou falta-te alguma coisa? [Escreve aqui](https://github.com/ismaelmatoso/docsology-app/issues). O que mudou em cada versão está em [CHANGELOG.pt.md](CHANGELOG.pt.md).

## Licença

[AGPL-3.0](LICENSE): livre para usar, estudar e partilhar; as versões modificadas têm de continuar abertas. Os tipos de letra, dicionários e bibliotecas mantêm as suas licenças, em [licenses](licenses). As músicas das imagens foram escritas para este projeto.

## Apoiar o Projeto

O DOCSology é gratuito e não tem anúncios. Se poupar horas de Word ao teu grupo de louvor, podes ajudar com um café. É opcional: tudo funciona igual sem isso.

<p align="center"><a href="https://ko-fi.com/ismaelmatoso"><b>☕ ko-fi.com/ismaelmatoso</b></a></p>

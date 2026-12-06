/* Tank You · base de espécies da ficha-resumo (v1 · 06/12/2026)
   Valores do consenso do hobby (LiveAquaria, Reef2Reef, ReefBuilders, fóruns BR). Status "a revisar" até o dono conferir.
   Chave: nome científico em minúsculas, sem o parêntese (como em SPECIES no index.html). Vale também só o gênero.
   Escalas (índices): care 0 iniciante·1 moderado·2 avançado | light/flow [de,até] 0 baixa·1 média·2 alta | growth 0 lento·1 moderado·2 rápido
   coral temper 0 pacífico·1 semi-agressivo·2 agressivo | peixe temper 0 pacífico·1 semi·2 territorial·3 agressivo
   jump 0 não·1 às vezes·2 muito | origin 0 cativeiro·1 ambos·2 natureza | reef 0 sim·1 com cautela·2 não | anêmona aggr/moves 0 baixa·1 média·2 alta
   food: [ração, congelado, vivo, artêmia, alga, só microvida] (1 = come)
   pos: alt [0 topo,1 meio,2 fundo], base rocha|areia|coluna|sump, cave rocha|areia, needs [texto], note
   tags de compatibilidade: euph (Euphyllia), sweeper (tentáculos varredores), chem (guerra química), encroach (cresce por cima),
     host (palhaço: gêneros de hospedeiro), cave (disputa toca), pods (come microvida), hermit, snail, shrimp, shrimpAggr, knocks (derruba mudas), cleaner */
(function(){
const EUPH={t:"coral",care:1,light:[1,1],par:[80,200],flow:[1,1],growth:1,temper:2,tnote:"tentáculos varredores à noite",dist:15,minL:110,adult:30,tags:["euph","sweeper"],
  pos:{alt:[1,2],base:"rocha",needs:["Rocha","Espaço em volta: 15 cm"],note:"Mais alto só se a luz for moderada; o PAR manda."},
  tip:"Deixe espaço em volta: os tentáculos varredores crescem à noite e queimam o que estiver perto. Entre Euphyllias costuma haver trégua."};
const ACAN={t:"coral",care:1,light:[0,1],par:[50,150],flow:[0,1],growth:0,temper:1,tnote:"tentáculos de alimentação à noite",dist:10,minL:110,adult:25,tags:[],
  pos:{alt:[2],base:"rocha",needs:["Rocha baixa","Alimentar à noite"],note:"Fundo ou meio-baixo, com fluxo indireto."},
  tip:"Responde muito bem a alimentação alvo à noite (mysis, pellets de coral). Crescimento lento: paciência."};
const ZOA={t:"coral",care:0,light:[1,1],par:[100,250],flow:[1,1],growth:2,temper:0,tnote:"pode cobrir vizinhos baixos",dist:5,minL:40,adult:0,tags:[],
  pos:{alt:[1,2],base:"rocha",needs:["Rocha"],note:"Do fundo ao meio; cores melhores com luz média."},
  tip:"Use luvas e óculos ao manusear e ao fragar: zoantídeos podem ter palitoxina. Dip ajuda contra nudibrânquios e aranhas."};
const MUSH={t:"coral",care:0,light:[0,1],par:[30,120],flow:[0,0],growth:1,temper:1,tnote:"espalha e encosta nos vizinhos",dist:10,minL:40,adult:8,tags:[],
  pos:{alt:[2],base:"rocha",needs:["Rocha","Pouco fluxo"],note:"Fundo, longe do fluxo direto."},
  tip:"Prefere luz baixa e pouco fluxo: muita luz faz encolher. Solta discos novos que grudam em rochas vizinhas."};
const SPS={t:"coral",care:1,light:[1,2],par:[150,350],flow:[1,2],growth:2,temper:0,tnote:"perde para quem tem varredor",dist:10,minL:110,adult:30,tags:[],
  pos:{alt:[0,1],base:"rocha",needs:["Rocha","Perto da luz","Fluxo forte e variado"],note:"Topo ou meio-alto."},
  tip:"Exige parâmetros estáveis (KH, Ca, Mg) e fluxo forte. Mudanças bruscas de luz descoram: aclimate aos poucos."};
const fishP=(o)=>Object.assign({t:"fish",care:0,temper:0,jump:1,minL:110,adult:8,food:[1,1,1,1,0,0],origin:2,reef:0,tags:[],pos:{alt:[1],base:"coluna",needs:[]}},o);
const D={
 // ---------- corais LPS ----------
 "euphyllia":EUPH,
 "euphyllia glabrescens":Object.assign({},EUPH,{tip:"Torch é o mais agressivo das Euphyllias: varredores de até ~15 cm à noite. Pode ser hospedeiro de palhaço."}),
 "euphyllia ancora":EUPH, "euphyllia divisa":EUPH, "euphyllia paradivisa":EUPH, "euphyllia yaeyamaensis":EUPH, "euphyllia sp.":EUPH,
 "duncanopsammia":{t:"coral",care:0,light:[0,1],par:[50,150],flow:[0,1],growth:1,temper:0,tnote:"varredores curtos e raros",dist:5,minL:75,adult:20,tags:[],
   pos:{alt:[1,2],base:"rocha",needs:["Rocha"],note:"Meio ou fundo; abre mais com fluxo moderado."},tip:"Fácil e rápido para um LPS. Aceita alimentação alvo e cresce em novas cabeças."},
 "acanthastrea":ACAN, "acanthastrea echinata":ACAN, "micromussa":ACAN, "micromussa amakusensis":ACAN, "micromussa multipunctata":ACAN,
 "homophyllia":ACAN, "homophyllia bowerbanki":Object.assign({},ACAN,{adult:20}), "homophyllia australis":ACAN,
 "blastomussa":{t:"coral",care:0,light:[0,1],par:[50,150],flow:[0,1],growth:1,temper:0,tnote:"sem varredores",dist:5,minL:75,adult:20,tags:[],
   pos:{alt:[2],base:"rocha",needs:["Rocha baixa","Sombra parcial"],note:"Fundo; luz forte encolhe os pólipos."},tip:"Um dos LPS mais fáceis. Prefere luz baixa e fluxo suave; com luz forte fica fechado."},
 "dipsastraea / favia":{t:"coral",care:0,light:[1,1],par:[80,200],flow:[1,1],growth:0,temper:2,tnote:"varredores longos à noite",dist:15,minL:110,adult:30,tags:["sweeper"],
   pos:{alt:[1,2],base:"rocha",needs:["Rocha","Espaço em volta: 15 cm"],note:"Meio ou fundo."},tip:"Parece inofensiva de dia, mas solta varredores longos à noite. Dê espaço."},
 "favites":{t:"coral",care:0,light:[1,1],par:[80,200],flow:[1,1],growth:0,temper:2,tnote:"varredores longos à noite",dist:15,minL:110,adult:30,tags:["sweeper"],
   pos:{alt:[1,2],base:"rocha",needs:["Rocha","Espaço em volta: 15 cm"],note:"Meio ou fundo."},tip:"Como a Favia: varredores à noite. Resistente e boa para quem está começando com LPS."},
 "goniopora":{t:"coral",care:2,light:[1,1],par:[100,250],flow:[1,1],growth:1,temper:1,tnote:"pólipos longos; sensível ao contato",dist:10,minL:200,adult:30,tags:[],
   pos:{alt:[1,2],base:"rocha",needs:["Aquário maduro","Espaço para os pólipos"],note:"Meio ou fundo; algumas espécies vivem na areia."},tip:"Exigente: precisa de aquário maduro, estável e com alimento fino. Pólipos longos encostam nos vizinhos."},
 "alveopora":{t:"coral",care:2,light:[1,1],par:[100,200],flow:[1,1],growth:1,temper:1,tnote:"pólipos longos",dist:10,minL:200,adult:25,tags:[],
   pos:{alt:[1],base:"rocha",needs:["Aquário maduro"],note:"Meio do aquário."},tip:"Parente da Goniopora, um pouco mais resistente. Gosta de parâmetros estáveis e fluxo moderado."},
 "lobophyllia":{t:"coral",care:0,light:[0,1],par:[50,150],flow:[0,1],growth:0,temper:1,tnote:"tentáculos de alimentação à noite",dist:10,minL:150,adult:40,tags:[],
   pos:{alt:[2],base:"rocha",needs:["Rocha baixa ou areia"],note:"Fundo."},tip:"Resistente e carnudo. Alimentar à noite acelera o crescimento."},
 "fungia":{t:"coral",care:0,light:[1,1],par:[50,150],flow:[0,1],growth:1,temper:1,tnote:"tentáculos varredores curtos",dist:10,minL:110,adult:25,tags:[],
   pos:{alt:[2],base:"areia",needs:["Areia","Não colar na rocha"],note:"Solto na areia; pode se mover sozinho."},tip:"Coral de areia: não cole na rocha. Ele infla e se desloca; deixe espaço livre em volta."},
 "heliofungia":{t:"coral",care:2,light:[1,1],par:[80,200],flow:[0,0],growth:0,temper:1,tnote:"tentáculos longos",dist:15,minL:150,adult:30,tags:[],
   pos:{alt:[2],base:"areia",needs:["Areia","Fluxo baixo"],note:"Solto na areia."},tip:"Delicado: tentáculos longos rasgam com fluxo forte."},
 "caulastrea":{t:"coral",care:0,light:[1,1],par:[80,200],flow:[1,1],growth:1,temper:0,tnote:"sem varredores",dist:5,minL:75,adult:30,tags:[],
   pos:{alt:[1,2],base:"rocha",needs:["Rocha"],note:"Meio ou fundo."},tip:"Fácil e pacífico. Cresce em novas cabeças; aceita alimentação alvo."},
 "trachyphyllia":{t:"coral",care:0,light:[0,1],par:[50,150],flow:[0,0],growth:0,temper:1,tnote:"tentáculos de alimentação",dist:10,minL:110,adult:25,tags:[],
   pos:{alt:[2],base:"areia",needs:["Areia"],note:"Na areia, como na natureza."},tip:"Fica na areia, com fluxo baixo. Alimentar à noite."},
 // ---------- NPS ----------
 "tubastraea":{t:"coral",care:2,light:[0,0],par:[0,50],flow:[1,2],growth:0,temper:0,tnote:"pacífico",dist:5,minL:110,adult:15,tags:[],
   pos:{alt:[1,2],base:"rocha",needs:["Sombra / caverna","Alimentar todo dia"],note:"Em sombra, de cabeça para baixo ou em fendas."},tip:"Não fotossintetiza: precisa de alimento diário (mysis, artêmia, pellets). Sem isso, definha."},
 // ---------- softs ----------
 "clavularia":{t:"coral",care:0,light:[0,1],par:[50,150],flow:[1,1],growth:2,temper:1,tnote:"espalha por cima de tudo",dist:10,minL:40,adult:0,tags:["encroach"],
   pos:{alt:[1,2],base:"rocha",needs:["Rocha isolada"],note:"Ideal numa rocha só dele."},tip:"Cresce rápido sobre a rocha e sobre vizinhos. Deixe isolado, ou numa rocha separada."},
 "briareum":{t:"coral",care:0,light:[1,2],par:[100,300],flow:[1,2],growth:2,temper:1,tnote:"cobre a rocha e os vizinhos",dist:15,minL:40,adult:0,tags:["encroach"],
   pos:{alt:[1,2],base:"rocha",needs:["Rocha isolada"],note:"Numa rocha separada, de preferência."},tip:"GSP é praticamente invasivo: cobre rocha, vidro e corais. Mantenha numa rocha isolada."},
 "pachyclavularia":{t:"coral",care:0,light:[1,2],par:[100,300],flow:[1,2],growth:2,temper:1,tnote:"cobre a rocha e os vizinhos",dist:15,minL:40,adult:0,tags:["encroach"],
   pos:{alt:[1,2],base:"rocha",needs:["Rocha isolada"]},tip:"Igual ao GSP: espalha muito. Rocha isolada."},
 "sarcophyton":{t:"coral",care:0,light:[1,2],par:[80,250],flow:[1,2],growth:2,temper:1,tnote:"terpenos (guerra química)",dist:15,minL:150,adult:60,tags:["chem"],
   pos:{alt:[1,2],base:"rocha",needs:["Rocha","Carvão ativado"],note:"Meio; fica grande, planeje espaço."},tip:"Libera terpenos que irritam LPS e SPS. Use carvão ativado e faça TPAs. Troca de 'pele' de vez em quando é normal."},
 "sarcophyton glaucum":null, "sarcophyton elegans":null,
 "sinularia":{t:"coral",care:0,light:[1,2],par:[80,250],flow:[1,2],growth:2,temper:1,tnote:"terpenos (guerra química)",dist:15,minL:150,adult:40,tags:["chem"],
   pos:{alt:[1,2],base:"rocha",needs:["Rocha","Carvão ativado"]},tip:"Soft de couro: guerra química contra LPS e SPS. Carvão ativado ajuda."},
 "lobophytum":{t:"coral",care:0,light:[1,2],par:[80,250],flow:[1,2],growth:1,temper:1,tnote:"terpenos (guerra química)",dist:15,minL:150,adult:40,tags:["chem"],
   pos:{alt:[1,2],base:"rocha",needs:["Rocha","Carvão ativado"]},tip:"Couro: química contra corais duros."},
 "xenia":{t:"coral",care:0,light:[1,1],par:[80,200],flow:[0,1],growth:2,temper:1,tnote:"espalha rápido",dist:15,minL:40,adult:0,tags:["encroach"],
   pos:{alt:[1,2],base:"rocha",needs:["Rocha isolada"],note:"Pode virar praga: rocha separada."},tip:"Pulsante e bonita, mas pode tomar o aquário. Retire o excesso com frequência."},
 "heteroxenia":null,
 // ---------- cogumelos ----------
 "discosoma":MUSH, "discosoma neglecta":MUSH, "actinodiscus":MUSH,
 "rhodactis":Object.assign({},MUSH,{tip:"Mais agressivo que o Discosoma: pode queimar vizinhos e até capturar peixes muito pequenos."}),
 "rhodactis inchoata":null,
 "ricordea yuma":{t:"coral",care:1,light:[0,1],par:[50,150],flow:[0,1],growth:0,temper:0,tnote:"pacífico",dist:5,minL:75,adult:6,tags:[],
   pos:{alt:[2],base:"rocha",needs:["Rocha baixa"],note:"Fundo, luz baixa a média."},tip:"Mais exigente que a florida e cresce devagar. Aceita alimentação alvo."},
 "ricordea florida":{t:"coral",care:0,light:[0,1],par:[50,150],flow:[0,1],growth:1,temper:0,tnote:"pacífico",dist:5,minL:40,adult:6,tags:[],
   pos:{alt:[2],base:"rocha",needs:["Rocha baixa"]},tip:"Fácil e colorida. Luz baixa a média."},
 // ---------- zoantídeos ----------
 "zoanthus":ZOA,
 "palythoa":Object.assign({},ZOA,{par:[80,250],tip:"Palythoa tem mais palitoxina que Zoanthus: luvas e óculos sempre. Cresce rápido e é bem resistente."}),
 "protopalythoa":null,
 // ---------- SPS ----------
 "montipora":SPS, "montipora digitata":Object.assign({},SPS,{adult:40,tip:"Uma das SPS mais fáceis. Ramifica rápido; boa para começar em SPS."}),
 "montipora danae":Object.assign({},SPS,{growth:1,tip:"Incrustante. Cores dependem de luz forte e parâmetros estáveis."}),
 "montipora capricornis":Object.assign({},SPS,{tip:"Em placas: pode sombrear quem está embaixo."}),
 "seriatopora":SPS, "seriatopora caliendrum":Object.assign({},SPS,{tip:"Birdsnest mais tolerante que a hystrix. Ramos quebram fácil."}),
 "seriatopora hystrix":Object.assign({},SPS,{care:2,par:[200,400],tip:"Exigente: sensível a variações de KH e nutrientes muito baixos. Ramos finos quebram fácil."}),
 "stylophora":SPS, "stylophora pistillata":null,
 "pocillopora":SPS, "acropora":Object.assign({},SPS,{care:2,par:[250,450],flow:[2,2],tip:"A mais exigente: parâmetros estáveis, luz forte e fluxo forte."}),
 // ---------- anêmonas ----------
 "entacmaea quadricolor":{t:"anem",care:1,light:[1,2],par:[150,300],flow:[1,1],aggr:1,moves:1,dist:20,minL:110,adult:30,host:["amphiprion","premnas"],tags:["moves"],
   pos:{alt:[1,2],base:"rocha",needs:["Fenda na rocha","Proteger bombas"],note:"O pé vai numa fenda; ela escolhe o lugar."},tip:"Anda até achar o lugar: proteja bombas e entradas. Queima corais em que encosta. Hospeda palhaços."},
 // ---------- peixes ----------
 "amphiprion":fishP({temper:1,tnote:"casal defende o hospedeiro",jump:0,minL:75,adult:9,food:[1,1,1,1,1,0],origin:0,host:["euphyllia","entacmaea","heteractis","stichodactyla","sarcophyton"],
   pos:{alt:[1,2],base:"coluna",needs:["Perto do hospedeiro"],note:"Fica perto de uma anêmona ou coral que adotar."},tip:"Quase todos à venda são de cativeiro. Pode adotar torch, hammer, BTA ou até um couro como hospedeiro."}),
 "amphiprion ocellaris":fishP({temper:0,tnote:"casal defende o hospedeiro",jump:0,minL:75,adult:9,food:[1,1,1,1,1,0],origin:0,host:["euphyllia","entacmaea","heteractis","stichodactyla","sarcophyton"],
   pos:{alt:[1,2],base:"coluna",needs:["Perto do hospedeiro"],note:"Fica perto de uma anêmona ou coral que adotar."},tip:"Quase todos à venda são de cativeiro. Pode adotar torch, hammer, BTA ou até um couro como hospedeiro."}),
 "ctenochaetus tominiensis":fishP({care:1,temper:1,tnote:"estranha outros cirurgiões",jump:0,minL:270,adult:15,food:[1,1,0,1,1,0],origin:2,tags:["tang"],
   pos:{alt:[1,2],base:"coluna",needs:["Espaço para nadar","Rocha com algas"],note:"Nada pelo aquário todo raspando a rocha."},tip:"Come algas e detritos da rocha. Precisa de espaço para nadar: 270 L ou mais."}),
 "ctenochaetus":null,
 "chrysiptera springeri":fishP({temper:1,tnote:"defende um pedaço da rocha",jump:1,minL:110,adult:6,food:[1,1,0,1,0,0],origin:1,tags:["damsel"],
   pos:{alt:[1,2],base:"rocha",needs:["Rocha com esconderijos"]},tip:"Uma das donzelas mais tranquilas, mas ainda defende território. Coloque por último."}),
 "synchiropus splendidus":fishP({care:2,temper:0,tnote:"machos brigam entre si",jump:0,minL:150,adult:7,food:[0,0,0,0,0,1],origin:1,tags:["pods"],
   pos:{alt:[2],base:"rocha",needs:["Aquário maduro","Copépodes na rocha"],note:"Fundo, catando microvida na rocha."},tip:"Come praticamente só copépodes. Precisa de aquário maduro (6+ meses), refúgio ou reposição de copépodes. Os de cativeiro às vezes aceitam congelado."}),
 "nemateleotris magnifica":fishP({temper:0,tnote:"briga com a mesma espécie",jump:2,minL:110,adult:8,food:[1,1,1,1,0,0],origin:2,tags:["cave"],
   pos:{alt:[1,2],base:"rocha",cave:"rocha",needs:["Toca na rocha","Tampa"],note:"Paira perto da toca e entra ao se assustar."},tip:"Use tampa ou tela: é um dos peixes que mais saltam."}),
 "nemateleotris":null,
 "cryptocentrus cinctus":fishP({temper:2,tnote:"defende a toca",jump:2,minL:110,adult:8,food:[1,1,1,1,0,0],origin:1,tags:["cave"],
   pos:{alt:[2],base:"areia",cave:"areia",needs:["Toca","Areia ≥ 5 cm","Tampa"],note:"Fica na porta da toca; pode formar par com camarão-pistola."},tip:"Precisa de areia funda para cavar a toca. Salta: tampa. Pode remexer a areia em cima de corais do fundo."}),
 "doryrhamphus excisus":fishP({care:2,temper:0,tnote:"tímido",jump:0,minL:110,adult:7,food:[0,1,1,1,0,0],origin:2,tags:["slow","cleaner"],
   pos:{alt:[2],base:"rocha",needs:["Fendas na rocha","Comida pequena"],note:"Fundo, entre fendas."},tip:"Come devagar e pequeno (mysis, copépodes). Perde comida para peixes rápidos."}),
 "gramma loreto":fishP({temper:2,tnote:"defende a toca",jump:2,minL:110,adult:8,food:[1,1,1,1,0,0],origin:1,tags:["cave"],
   pos:{alt:[1,2],base:"rocha",cave:"rocha",needs:["Fenda ou toca","Tampa"],note:"Na entrada de uma fenda, às vezes de cabeça para baixo."},tip:"Defende a toca de peixes parecidos. Salta: tampa."}),
 "meiacanthus oualanensis":fishP({temper:0,tnote:"presa venenosa: ninguém o ataca",jump:1,minL:110,adult:10,food:[1,1,1,1,0,0],origin:1,
   pos:{alt:[0,1],base:"coluna",needs:["Espaço aberto"],note:"Nada na coluna d'água."},tip:"Pacífico e resistente. Há exemplares de cativeiro."}),
 // ---------- invertebrados ----------
 "zebrasoma flavescens":fishP({temper:1,tnote:"briga com outros cirurgiões",jump:0,minL:280,adult:20,food:[1,1,0,1,1,0],origin:1,tags:["tang"],
   pos:{alt:[1],base:"coluna",needs:["Espaço para nadar","Alga (nori)"],note:"Nada pelo aquário todo."},tip:"Precisa de espaço (280 L ou mais) e de alga na dieta. Já existem exemplares criados em cativeiro."}),
 "zebrasoma":null,
 "tridacna maxima":{t:"inv",care:2,reef:0,role:"Fotossintetizante (luz forte)",minL:110,adult:30,food:[0,0,0,0,0,1],risks:["Precisa de PAR alto","Caramujos parasitas (piramidelídeos)"],tags:[],
   pos:{alt:[0,1],base:"rocha",needs:["Rocha firme","Luz forte"],note:"Topo ou meio, presa na rocha."},tip:"Exige luz forte e parâmetros estáveis. Confira com lanterna à noite se não há caramujos parasitas na concha."},
 "tridacna":null,
 "stenopus scutellatus":{t:"inv",care:0,reef:1,role:"Limpador ocasional",minL:75,adult:5,food:[1,1,0,1,0,0],risks:["Briga com outros camarões"],tags:["shrimp","shrimpAggr"],
   pos:{alt:[2],base:"rocha",needs:["Fendas na rocha"],note:"Fundo, de cabeça para baixo em fendas."},tip:"Agressivo com outros camarões, principalmente Stenopus e Lysmata pequenos."},
 "lysmata wurdemanni":{t:"inv",care:0,reef:1,role:"Come aiptasia",minL:40,adult:5,food:[1,1,0,1,0,0],risks:["Com fome pode beliscar zoas"],tags:["shrimp"],
   pos:{alt:[2],base:"rocha",needs:["Rocha"]},tip:"Ótimo contra aiptasia. Bem alimentado, raramente mexe em corais."},
 "strombus":{t:"inv",care:0,reef:0,role:"Algas e cianobactéria na areia",minL:75,adult:8,food:[0,0,0,0,1,0],risks:["Precisa de areia"],tags:["snail"],
   pos:{alt:[2],base:"areia",needs:["Areia"],note:"Revira a superfície da areia."},tip:"Mantém a areia limpa. Vira de costas às vezes: se não desvirar, ajude."},
 "clibanarius":{t:"inv",care:0,reef:1,role:"Algas e restos de comida",minL:40,adult:3,food:[1,1,0,0,1,0],risks:["Mata caramujos pela concha","Ofereça conchas vazias"],tags:["hermit"],
   pos:{alt:[2],base:"rocha",needs:["Conchas vazias"]},tip:"Deixe conchas vazias maiores para ele trocar, senão ataca caramujos."},
 "paguristes cadenati":{t:"inv",care:0,reef:0,role:"Algas e restos de comida",minL:40,adult:3,food:[1,1,0,0,1,0],risks:["Pode matar caramujos pela concha"],tags:["hermit"],
   pos:{alt:[2],base:"rocha",needs:["Conchas vazias"]},tip:"Um dos ermitões mais tranquilos, mas ofereça conchas vazias."},
 "archaster typicus":{t:"inv",care:1,reef:0,role:"Revira e limpa a areia",minL:200,adult:15,food:[1,0,0,0,0,0],risks:["Passa fome em pouca areia"],tags:[],
   pos:{alt:[2],base:"areia",needs:["Areia ampla","Aquário maduro"],note:"Vive enterrada na areia."},tip:"Precisa de bastante área de areia madura para comer. Em aquário pequeno, definha devagar."},
 "ofiuro":{t:"inv",care:0,reef:0,role:"Restos de comida",minL:75,adult:30,food:[1,1,0,0,0,0],risks:["O ofiúro verde (Ophiarachna) é predador"],tags:[],
   pos:{alt:[2],base:"rocha",needs:["Fendas na rocha"],note:"Escondido de dia; braços aparecem na hora da comida."},tip:"Ótimo faxineiro. Só o ofiúro verde caça peixes pequenos."},
 "sabellastarte spectabilis":{t:"inv",care:1,reef:0,role:"Filtrador",minL:40,adult:10,food:[0,0,0,0,0,1],risks:["Precisa de alimento em suspensão"],tags:[],
   pos:{alt:[2],base:"rocha",needs:["Fenda para o tubo"],note:"O tubo fica preso numa fenda ou na areia."},tip:"Filtra plâncton: alimente com fitoplâncton ou alimento fino. Pode soltar a coroa se estressado."},
 "mespilia globulus":{t:"inv",care:1,reef:1,role:"Come algas e coralina",minL:75,adult:5,food:[0,0,0,0,1,0],risks:["Pode carregar mudas soltas"],tags:["knocks"],
   pos:{alt:[2],base:"rocha",needs:["Rocha com algas"]},tip:"Ótimo contra algas, mas carrega pedrinhas e mudas soltas nas costas. Cole bem as mudas."},
 "holothuria grisea":{t:"inv",care:1,reef:0,role:"Limpa a areia",minL:200,adult:25,food:[1,0,0,0,0,0],risks:["Toxina se morrer ou for sugado pela bomba"],tags:[],
   pos:{alt:[2],base:"areia",needs:["Areia ampla","Proteger bombas"]},tip:"Se for sugado por uma bomba ou morrer, solta toxina: proteja as entradas."},
};
// apelidos: espécie -> outra chave
const A={"sarcophyton glaucum":"sarcophyton","sarcophyton elegans":"sarcophyton","heteroxenia":"xenia","rhodactis inchoata":"rhodactis","protopalythoa":"palythoa",
  "stylophora pistillata":"stylophora","ctenochaetus":"ctenochaetus tominiensis","nemateleotris":"nemateleotris magnifica","clibanarius sp.":"clibanarius","ofiuro":"ofiuro","zebrasoma":"zebrasoma flavescens","tridacna":"tridacna maxima"};
for(const k in D) if(D[k]===null) D[k]=D[A[k]];
window.SPINFO={data:D, alias:A, byGroup:{zoa:"zoanthus",mush:"discosoma"}, byName:{torch:"euphyllia glabrescens",hammer:"euphyllia ancora",frogspawn:"euphyllia divisa",frammer:"euphyllia sp.",zoanthus:"zoanthus",palythoa:"palythoa",mush:"discosoma",mushroom:"discosoma"}, ver:1, status:"a revisar"};
})();

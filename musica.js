/* Aba "América Latina" do Hablemos: seção Música de cada país.
   Cada texto vem em espanhol (es) e português (pt), como no paises.js.
   Formatos:
   generos: [nome, busca, es, pt]   "busca" é o que vai na busca do Spotify e do YouTube
   artistas: [nome, gênero, es, pt]
   Só gêneros e artistas reais e conhecidos. Nenhuma letra de música: só informações sobre eles.
   Os botões abrem a BUSCA pelo nome (nunca um link direto de música):
   https://open.spotify.com/search/<busca>  e  https://www.youtube.com/results?search_query=<busca> */
const MUSICA={
argentina:{
generos:[
["Tango","tango argentino","Nació a fines del siglo XIX en los barrios de Buenos Aires y Montevideo. Su instrumento típico es el bandoneón.","Nasceu no fim do século XIX nos bairros de Buenos Aires e Montevidéu. Seu instrumento típico é o bandoneón."],
["Folclore","folclore argentino","Música del interior del país, como la zamba y la chacarera, con guitarra y bombo legüero.","Música do interior do país, como a zamba e a chacarera, com violão e bombo legüero."],
["Rock nacional","rock nacional argentino","Rock cantado en español que empezó a fines de los años 60 y se volvió uno de los más importantes de América Latina.","Rock cantado em espanhol que começou no fim dos anos 60 e virou um dos mais importantes da América Latina."],
["Cuarteto","cuarteto cordobés","Música alegre para bailar, nacida en Córdoba en los años 40.","Música alegre para dançar, nascida em Córdoba nos anos 40."]],
artistas:[
["Carlos Gardel","Tango","Es la voz más famosa de la historia del tango. Murió en 1935, en un accidente de avión en Medellín.","É a voz mais famosa da história do tango. Morreu em 1935, num acidente de avião em Medellín."],
["Mercedes Sosa","Folclore","La llamaban «La Negra». Fue una de las grandes voces de la música latinoamericana.","Era chamada de «La Negra». Foi uma das grandes vozes da música latino-americana."],
["Soda Stereo","Rock nacional","Banda de Buenos Aires liderada por Gustavo Cerati. Es una de las más influyentes del rock en español.","Banda de Buenos Aires liderada por Gustavo Cerati. É uma das mais influentes do rock em espanhol."]]},

mexico:{
generos:[
["Mariachi","mariachi","Nació en el occidente de México, sobre todo en Jalisco, con violines, trompetas y guitarrón. La UNESCO lo declaró patrimonio de la humanidad en 2011.","Nasceu no oeste do México, principalmente em Jalisco, com violinos, trompetes e guitarrón. A UNESCO o declarou patrimônio da humanidade em 2011."],
["Ranchera","música ranchera","Canciones sobre el amor, el campo y la tierra, cantadas con mucha emoción y acompañadas por mariachi.","Canções sobre o amor, o campo e a terra, cantadas com muita emoção e acompanhadas por mariachi."],
["Son jarocho","son jarocho","Música de Veracruz con arpa y jarana, una guitarra pequeña. «La Bamba» es un son jarocho.","Música de Veracruz com harpa e jarana, um violão pequeno. «La Bamba» é um son jarocho."],
["Norteño","música norteña","Música del norte de México con acordeón y bajo sexto, muy popular en los dos lados de la frontera.","Música do norte do México com acordeão e bajo sexto, muito popular dos dois lados da fronteira."]],
artistas:[
["Vicente Fernández","Ranchera","Lo llamaban «Chente». Fue uno de los grandes cantantes de música ranchera.","Era chamado de «Chente». Foi um dos grandes cantores de música ranchera."],
["Juan Gabriel","Balada","Cantante y compositor, escribió algunas de las canciones más queridas de México.","Cantor e compositor, escreveu algumas das canções mais queridas do México."],
["Luis Miguel","Pop y bolero","Lo llaman «El Sol de México». Sus discos de boleros fueron un gran éxito en toda América Latina.","É chamado de «El Sol de México». Seus discos de boleros fizeram muito sucesso em toda a América Latina."]]},

colombia:{
generos:[
["Cumbia","cumbia colombiana","Nació en la costa del Caribe y mezcla raíces africanas, indígenas y europeas, con gaitas y tambores.","Nasceu na costa do Caribe e mistura raízes africanas, indígenas e europeias, com gaitas e tambores."],
["Vallenato","vallenato","Música del norte del país con acordeón, caja y guacharaca. La UNESCO lo declaró patrimonio cultural en 2015.","Música do norte do país com acordeão, caixa e guacharaca. A UNESCO o declarou patrimônio cultural em 2015."],
["Salsa","salsa caleña","Muy popular en Cali, que se llama a sí misma «la capital mundial de la salsa».","Muito popular em Cali, que se chama de «a capital mundial da salsa»."],
["Reguetón","reguetón colombiano","Medellín se convirtió en una de las capitales del reguetón en el siglo XXI.","Medellín virou uma das capitais do reggaeton no século XXI."]],
artistas:[
["Shakira","Pop","Nació en Barranquilla y es una de las cantantes latinas más famosas del mundo.","Nasceu em Barranquilla e é uma das cantoras latinas mais famosas do mundo."],
["Carlos Vives","Vallenato","Llevó el vallenato al pop y lo hizo famoso fuera de Colombia.","Levou o vallenato para o pop e o tornou famoso fora da Colômbia."],
["Joe Arroyo","Salsa","Cantante de Cartagena, una de las grandes voces de la salsa y la música del Caribe.","Cantor de Cartagena, uma das grandes vozes da salsa e da música do Caribe."]]},

peru:{
generos:[
["Música criolla","música criolla peruana","Música de la costa, sobre todo de Lima. El vals criollo se toca con guitarra y cajón.","Música do litoral, principalmente de Lima. A valsa crioula é tocada com violão e cajón."],
["Huayno","huayno","Música de los Andes con raíces quechuas, con charango, quena y arpa.","Música dos Andes com raízes quéchuas, com charango, quena e harpa."],
["Música afroperuana","música afroperuana festejo","Ritmos como el festejo y el landó, de las comunidades afroperuanas. El cajón es su instrumento más famoso.","Ritmos como o festejo e o landó, das comunidades afro-peruanas. O cajón é seu instrumento mais famoso."],
["Cumbia peruana","cumbia peruana","Cumbia con guitarras eléctricas y sonidos andinos y amazónicos. También se llama chicha.","Cumbia com guitarras elétricas e sons andinos e amazônicos. Também é chamada de chicha."]],
artistas:[
["Chabuca Granda","Música criolla","Compositora de valses criollos. Su canción «La flor de la canela» es un símbolo de Lima.","Compositora de valsas crioulas. Sua canção «La flor de la canela» é um símbolo de Lima."],
["Susana Baca","Música afroperuana","Cantante que llevó la música afroperuana al mundo. Fue ministra de Cultura en 2011.","Cantora que levou a música afro-peruana para o mundo. Foi ministra da Cultura em 2011."],
["Eva Ayllón","Música criolla","Una de las voces más queridas de la música criolla y afroperuana.","Uma das vozes mais queridas da música crioula e afro-peruana."]]},

chile:{
generos:[
["Cueca","cueca chilena","Es el baile nacional de Chile. Las parejas bailan con un pañuelo en la mano.","É a dança nacional do Chile. Os casais dançam com um lenço na mão."],
["Nueva canción chilena","nueva canción chilena","Movimiento de los años 60 y 70 con canciones de raíz folclórica sobre la vida y los problemas sociales.","Movimento dos anos 60 e 70 com canções de raiz folclórica sobre a vida e os problemas sociais."],
["Cumbia chilena","cumbia chilena","La cumbia llegó a Chile y se volvió la música de todas las fiestas.","A cumbia chegou ao Chile e virou a música de todas as festas."]],
artistas:[
["Violeta Parra","Folclore","Cantante, compositora y artista. Recorrió Chile recopilando canciones populares. Escribió «Gracias a la vida».","Cantora, compositora e artista. Percorreu o Chile reunindo canções populares. Escreveu «Gracias a la vida»."],
["Víctor Jara","Nueva canción chilena","Cantautor y director de teatro, una de las voces de la nueva canción. Fue asesinado en 1973, después del golpe militar.","Cantor, compositor e diretor de teatro, uma das vozes da nova canção. Foi assassinado em 1973, depois do golpe militar."],
["Los Prisioneros","Rock","Banda de Santiago de los años 80, una de las más importantes del rock chileno.","Banda de Santiago dos anos 80, uma das mais importantes do rock chileno."]]},

uruguai:{
generos:[
["Candombe","candombe uruguayo","Ritmo afrouruguayo de tambores que se toca por las calles de Montevideo. La UNESCO lo declaró patrimonio de la humanidad en 2009.","Ritmo afro-uruguaio de tambores tocado pelas ruas de Montevidéu. A UNESCO o declarou patrimônio da humanidade em 2009."],
["Murga","murga uruguaya","Coro de carnaval con bombo, platillos y redoblante, que canta sobre lo que pasó en el año con mucho humor.","Coro de carnaval com bumbo, pratos e caixa, que canta com muito humor sobre o que aconteceu no ano."],
["Tango","tango uruguayo","Uruguay también es tierra de tango. «La cumparsita», el tango más famoso, la compuso un uruguayo.","O Uruguai também é terra de tango. «La cumparsita», o tango mais famoso, foi composto por um uruguaio."]],
artistas:[
["Jorge Drexler","Canción de autor","Cantautor de Montevideo. Ganó el Óscar en 2005 con «Al otro lado del río».","Cantor e compositor de Montevidéu. Ganhou o Oscar em 2005 com «Al otro lado del río»."],
["Rubén Rada","Candombe","Lo llaman «El Negro Rada». Es uno de los grandes músicos del candombe.","É chamado de «El Negro Rada». É um dos grandes músicos do candombe."],
["Alfredo Zitarrosa","Milonga","Cantor de voz grave, famoso por sus milongas y canciones populares.","Cantor de voz grave, famoso por suas milongas e canções populares."]]},

cuba:{
generos:[
["Son cubano","son cubano","Nació en el oriente de Cuba con el tres, el bongó y las maracas. Es una de las bases de la salsa.","Nasceu no leste de Cuba com o tres, o bongô e as maracas. É uma das bases da salsa."],
["Bolero","bolero cubano","Canción romántica y lenta que nació en Cuba a fines del siglo XIX y se hizo famosa en toda América Latina.","Canção romântica e lenta que nasceu em Cuba no fim do século XIX e ficou famosa em toda a América Latina."],
["Rumba","rumba cubana","Música y baile afrocubanos con tambores y canto. La UNESCO la declaró patrimonio de la humanidad en 2016.","Música e dança afro-cubanas com tambores e canto. A UNESCO a declarou patrimônio da humanidade em 2016."],
["Danzón","danzón cubano","Baile de salón elegante que nació en Matanzas en el siglo XIX.","Dança de salão elegante que nasceu em Matanzas no século XIX."]],
artistas:[
["Celia Cruz","Salsa","La llamaban «La Reina de la Salsa». Era famosa por su grito «¡Azúcar!».","Era chamada de «La Reina de la Salsa». Ficou famosa pelo grito «¡Azúcar!»."],
["Buena Vista Social Club","Son cubano","Grupo de grandes músicos de son que se hizo famoso en el mundo con un disco de 1997.","Grupo de grandes músicos de son que ficou famoso no mundo com um disco de 1997."],
["Benny Moré","Son y mambo","Lo llamaban «El Bárbaro del Ritmo». Fue uno de los cantantes cubanos más populares.","Era chamado de «El Bárbaro del Ritmo». Foi um dos cantores cubanos mais populares."]]},

paraguai:{
generos:[
["Polca paraguaya","polca paraguaya","Música alegre para bailar. No se parece a la polca europea: tiene un ritmo propio y se toca con arpa y guitarra.","Música alegre para dançar. Não se parece com a polca europeia: tem ritmo próprio e é tocada com harpa e violão."],
["Guarania","guarania","Música lenta y melancólica creada por José Asunción Flores en los años 20.","Música lenta e melancólica criada por José Asunción Flores nos anos 20."],
["Arpa paraguaya","arpa paraguaya","El arpa es el instrumento más típico de Paraguay. Se toca con las uñas y tiene un sonido brillante.","A harpa é o instrumento mais típico do Paraguai. É tocada com as unhas e tem um som brilhante."]],
artistas:[
["José Asunción Flores","Guarania","Músico y compositor que creó la guarania. Su obra más famosa es «India».","Músico e compositor que criou a guarânia. Sua obra mais famosa é «India»."],
["Félix Pérez Cardozo","Arpa paraguaya","Gran arpista. Su obra «Tren lechero» imita con el arpa el sonido de un tren.","Grande harpista. Sua obra «Tren lechero» imita com a harpa o som de um trem."],
["Luis Alberto del Paraná","Polca y guarania","Cantante que llevó la música paraguaya a Europa en los años 50 y 60.","Cantor que levou a música paraguaia para a Europa nos anos 50 e 60."]]},

bolivia:{
generos:[
["Morenada","morenada boliviana","Baile del Carnaval de Oruro, con trajes pesados y matracas. El carnaval es patrimonio de la humanidad.","Dança do Carnaval de Oruro, com fantasias pesadas e matracas. O carnaval é patrimônio da humanidade."],
["Caporales","caporales bolivia","Baile muy enérgico, con saltos y botas con cascabeles, creado en La Paz en los años 60.","Dança muito enérgica, com saltos e botas com guizos, criada em La Paz nos anos 60."],
["Música andina","música andina boliviana","Música del altiplano con charango, quena y zampoña.","Música do altiplano com charango, quena e zampoña."],
["Saya afroboliviana","saya afroboliviana","Música de las comunidades afrobolivianas de los Yungas, con tambores y canto.","Música das comunidades afro-bolivianas dos Yungas, com tambores e canto."]],
artistas:[
["Los Kjarkas","Música andina","Grupo de Cochabamba fundado en 1965, uno de los más famosos de la música andina.","Grupo de Cochabamba fundado em 1965, um dos mais famosos da música andina."],
["Luzmila Carpio","Música andina","Cantante que canta en quechua, famosa por su voz muy aguda.","Cantora que canta em quéchua, famosa pela voz muito aguda."],
["Ernesto Cavour","Música andina","Gran maestro del charango. También inventó instrumentos nuevos.","Grande mestre do charango. Também inventou instrumentos novos."]]},

equador:{
generos:[
["Pasillo","pasillo ecuatoriano","Canción lenta y romántica, la más típica de Ecuador. La UNESCO la declaró patrimonio de la humanidad en 2021.","Canção lenta e romântica, a mais típica do Equador. A UNESCO a declarou patrimônio da humanidade em 2021."],
["Sanjuanito","sanjuanito","Música alegre de los Andes para bailar en las fiestas.","Música alegre dos Andes para dançar nas festas."],
["Marimba esmeraldeña","marimba esmeraldeña","Música afroecuatoriana de Esmeraldas, con marimba, tambores y canto.","Música afro-equatoriana de Esmeraldas, com marimba, tambores e canto."],
["Bomba del Chota","bomba del chota","Música afroecuatoriana del valle del Chota, con guitarra y el tambor llamado bomba.","Música afro-equatoriana do vale do Chota, com violão e o tambor chamado bomba."]],
artistas:[
["Julio Jaramillo","Pasillo y bolero","Lo llamaban «El Ruiseñor de América». Fue el cantante más famoso de Ecuador.","Era chamado de «El Ruiseñor de América». Foi o cantor mais famoso do Equador."],
["Carlota Jaramillo","Pasillo","La llamaban «La Reina del Pasillo».","Era chamada de «La Reina del Pasillo»."],
["Juan Fernando Velasco","Pop","Cantautor de Quito que mezcla el pop con la música tradicional ecuatoriana.","Cantor e compositor de Quito que mistura o pop com a música tradicional equatoriana."]]},

venezuela:{
generos:[
["Joropo","joropo venezolano","Música y baile de los llanos con arpa, cuatro y maracas. Es el baile nacional.","Música e dança das planícies com harpa, cuatro e maracas. É a dança nacional."],
["Gaita zuliana","gaita zuliana","Música de Maracaibo que se escucha sobre todo en Navidad, con furro y charrasca.","Música de Maracaibo ouvida principalmente no Natal, com furro e charrasca."],
["Calipso de El Callao","calipso de el callao","Calipso con influencia del Caribe que se toca en el carnaval de El Callao. Es patrimonio de la humanidad desde 2016.","Calipso com influência do Caribe tocado no carnaval de El Callao. É patrimônio da humanidade desde 2016."]],
artistas:[
["Simón Díaz","Música llanera","Lo llamaban «Tío Simón». Su canción «Caballo viejo» la cantaron artistas de todo el mundo.","Era chamado de «Tío Simón». Sua canção «Caballo viejo» foi gravada por artistas do mundo todo."],
["Oscar D'León","Salsa","Lo llaman «El Sonero del Mundo». Es una de las grandes estrellas de la salsa.","É chamado de «El Sonero del Mundo». É uma das grandes estrelas da salsa."],
["Gustavo Dudamel","Música clásica","Director de orquesta que empezó en El Sistema, el programa venezolano de orquestas juveniles.","Regente de orquestra que começou no El Sistema, o programa venezuelano de orquestras jovens."]]},

dominicana:{
generos:[
["Merengue","merengue dominicano","El ritmo nacional, con acordeón, tambora y güira. La UNESCO lo declaró patrimonio de la humanidad en 2016.","O ritmo nacional, com acordeão, tambora e güira. A UNESCO o declarou patrimônio da humanidade em 2016."],
["Bachata","bachata","Música romántica con guitarra que nació en los barrios populares. Es patrimonio de la humanidad desde 2019.","Música romântica com violão que nasceu nos bairros populares. É patrimônio da humanidade desde 2019."],
["Dembow","dembow dominicano","Música urbana muy rápida que se hizo popular en los años 2000.","Música urbana muito rápida que ficou popular nos anos 2000."]],
artistas:[
["Juan Luis Guerra","Merengue y bachata","Cantautor que llevó el merengue y la bachata a todo el mundo con su grupo 4.40.","Cantor e compositor que levou o merengue e a bachata para o mundo todo com o grupo 4.40."],
["Johnny Ventura","Merengue","Lo llamaban «El Caballo Mayor». Fue uno de los grandes del merengue.","Era chamado de «El Caballo Mayor». Foi um dos grandes do merengue."],
["Romeo Santos","Bachata","Fue la voz del grupo Aventura y es uno de los cantantes de bachata más famosos.","Foi a voz do grupo Aventura e é um dos cantores de bachata mais famosos."]]},

costarica:{
generos:[
["Punto guanacasteco","punto guanacasteco","Música y baile de Guanacaste. Es el baile nacional de Costa Rica.","Música e dança de Guanacaste. É a dança nacional da Costa Rica."],
["Calipso limonense","calipso limonense","Música afrocaribeña de la provincia de Limón, cantada muchas veces en inglés criollo.","Música afro-caribenha da província de Limón, muitas vezes cantada em inglês crioulo."],
["Marimba","marimba costa rica","La marimba acompaña las fiestas y los bailes tradicionales, sobre todo en Guanacaste.","A marimba acompanha as festas e as danças tradicionais, principalmente em Guanacaste."]],
artistas:[
["Walter Ferguson","Calipso limonense","Lo llamaban «el rey del calipso». Vivió en Cahuita, en la costa del Caribe.","Era chamado de «o rei do calipso». Morava em Cahuita, na costa do Caribe."],
["Editus","Música instrumental","Grupo instrumental que ganó premios Grammy junto con Rubén Blades.","Grupo instrumental que ganhou prêmios Grammy junto com Rubén Blades."],
["Debi Nova","Pop","Cantante y compositora de pop que fue nominada al Grammy Latino.","Cantora e compositora de pop que foi indicada ao Grammy Latino."]]},

panama:{
generos:[
["Tamborito","tamborito panameño","El baile nacional, con tambores, palmas y coro de mujeres.","A dança nacional, com tambores, palmas e coro de mulheres."],
["Música típica","música típica panameña","Música de acordeón para bailar en las fiestas del interior. También se llama pindín.","Música de acordeão para dançar nas festas do interior. Também é chamada de pindín."],
["Reggae en español","reggae en español panamá","En Panamá se empezó a cantar reggae en español en los años 80, una de las raíces del reguetón.","No Panamá começaram a cantar reggae em espanhol nos anos 80, uma das raízes do reggaeton."]],
artistas:[
["Rubén Blades","Salsa","Cantante y compositor de salsa con canciones que cuentan historias de la ciudad. También fue ministro de Turismo.","Cantor e compositor de salsa com canções que contam histórias da cidade. Também foi ministro do Turismo."],
["El General","Reggae en español","Uno de los pioneros del reggae en español en los años 90.","Um dos pioneiros do reggae em espanhol nos anos 90."],
["Sech","Reguetón","Cantante de música urbana de la Ciudad de Panamá, conocido en toda América Latina.","Cantor de música urbana da Cidade do Panamá, conhecido em toda a América Latina."]]},

guatemala:{
generos:[
["Marimba","marimba guatemalteca","La marimba es el instrumento nacional de Guatemala. La tocan varios músicos a la vez.","A marimba é o instrumento nacional da Guatemala. Vários músicos tocam juntos ao mesmo tempo."],
["Son guatemalteco","son guatemalteco","Música tradicional para bailar, tocada con marimba.","Música tradicional para dançar, tocada com marimba."],
["Punta garífuna","punta garifuna","Música y baile del pueblo garífuna de la costa del Caribe, en Livingston, con tambores y canto.","Música e dança do povo garífuna da costa do Caribe, em Livingston, com tambores e canto."]],
artistas:[
["Ricardo Arjona","Pop","Cantautor muy famoso en toda América Latina por sus canciones que cuentan historias.","Cantor e compositor muito famoso em toda a América Latina pelas canções que contam histórias."],
["Gaby Moreno","Canción de autor","Cantante y compositora que ganó el Grammy Latino a mejor artista nuevo en 2013.","Cantora e compositora que ganhou o Grammy Latino de melhor artista novo em 2013."],
["Alux Nahual","Rock","Banda de rock guatemalteca de fines de los años 70, muy conocida en Centroamérica.","Banda de rock guatemalteca do fim dos anos 70, muito conhecida na América Central."]]},

honduras:{
generos:[
["Punta","punta hondureña","Música y baile garífunas con tambores, muy rápidos y alegres. Es la música de las fiestas en la costa norte.","Música e dança garífunas com tambores, muito rápidas e alegres. É a música das festas no litoral norte."],
["Paranda","paranda garífuna","Música garífuna más tranquila, con guitarra y percusión.","Música garífuna mais tranquila, com violão e percussão."],
["Canción de autor","cantautores hondureños","Canciones sobre la vida, la naturaleza y la gente de Honduras.","Canções sobre a vida, a natureza e o povo de Honduras."]],
artistas:[
["Aurelio Martínez","Paranda","Músico garífuna que lleva la paranda y la cultura garífuna a escenarios de todo el mundo.","Músico garífuna que leva a paranda e a cultura garífuna a palcos do mundo todo."],
["Banda Blanca","Punta","Grupo hondureño que hizo famosa la punta en todo el mundo con «Sopa de caracol», a comienzos de los años 90.","Grupo hondurenho que tornou a punta famosa no mundo todo com «Sopa de caracol», no começo dos anos 90."],
["Guillermo Anderson","Canción de autor","Cantautor de La Ceiba. Sus canciones hablan de Honduras y de su gente.","Cantor e compositor de La Ceiba. Suas canções falam de Honduras e de seu povo."]]},

elsalvador:{
generos:[
["Xuc","xuc el salvador","Ritmo salvadoreño creado por Paquito Palaviccini en los años 40.","Ritmo salvadorenho criado por Paquito Palaviccini nos anos 40."],
["Cumbia salvadoreña","cumbia salvadoreña","La cumbia es la música de las fiestas en El Salvador, con orquestas muy populares.","A cumbia é a música das festas em El Salvador, com orquestras muito populares."],
["Chanchona","música de chanchona","Música del oriente del país, tocada por grupos con violines, guitarra y contrabajo.","Música do leste do país, tocada por grupos com violinos, violão e contrabaixo."]],
artistas:[
["Los Hermanos Flores","Cumbia","Una de las orquestas de cumbia más famosas de El Salvador, que anima fiestas desde hace décadas.","Uma das orquestras de cumbia mais famosas de El Salvador, que anima festas há décadas."],
["Álvaro Torres","Balada","Cantante y compositor de baladas románticas, conocido en toda América Latina.","Cantor e compositor de baladas românticas, conhecido em toda a América Latina."],
["Paquito Palaviccini","Xuc","Músico y director de orquesta que creó el xuc.","Músico e regente de orquestra que criou o xuc."]]},

nicaragua:{
generos:[
["Son nica","son nica","Música tradicional nicaragüense, muchas veces tocada con marimba.","Música tradicional nicaraguense, muitas vezes tocada com marimba."],
["Palo de mayo","palo de mayo nicaragua","Música y fiesta de la costa del Caribe, en Bluefields, que se celebra en mayo.","Música e festa da costa do Caribe, em Bluefields, comemorada em maio."],
["Marimba de arco","marimba de arco nicaragua","Marimba típica de Masaya que acompaña los bailes folclóricos.","Marimba típica de Masaya que acompanha as danças folclóricas."]],
artistas:[
["Carlos Mejía Godoy","Canción de autor","Cantautor de canciones populares nicaragüenses. Compuso la «Misa campesina nicaragüense».","Cantor e compositor de canções populares nicaraguenses. Compôs a «Misa campesina nicaragüense»."],
["Camilo Zapata","Son nica","Lo llaman el padre del son nica.","É chamado de pai do son nica."],
["Luis Enrique","Salsa","Lo llaman «El Príncipe de la Salsa». Nació en Nicaragua.","É chamado de «El Príncipe de la Salsa». Nasceu na Nicarágua."]]}
};

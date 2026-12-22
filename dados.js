// título | página na Wikipédia | ano | tipo | fase | posição na história | universo
const DADOS=`Homem de Ferro|Iron Man (2008 film)|2008|F|1|4|mcu
O Incrível Hulk|The Incredible Hulk (film)|2008|F|1|6|mcu
Homem de Ferro 2|Iron Man 2|2010|F|1|5|mcu
Thor|Thor (film)|2011|F|1|7|mcu
Capitão América: O Primeiro Vingador|Captain America: The First Avenger|2011|F|1|2|mcu
Os Vingadores|The Avengers (2012 film)|2012|F|1|8|mcu
Homem de Ferro 3|Iron Man 3|2013|F|2|10|mcu
Thor: O Mundo Sombrio|Thor: The Dark World|2013|F|2|9|mcu
Capitão América: O Soldado Invernal|Captain America: The Winter Soldier|2014|F|2|11|mcu
Guardiões da Galáxia|Guardians of the Galaxy (film)|2014|F|2|12|mcu
Vingadores: Era de Ultron|Avengers: Age of Ultron|2015|F|2|14|mcu
Homem-Formiga|Ant-Man (film)|2015|F|2|15|mcu
Capitão América: Guerra Civil|Captain America: Civil War|2016|F|3|16|mcu
Doutor Estranho|Doctor Strange (2016 film)|2016|F|3|20|mcu
Guardiões da Galáxia Vol. 2|Guardians of the Galaxy Vol. 2|2017|F|3|13|mcu
Homem-Aranha: De Volta ao Lar|Spider-Man: Homecoming|2017|F|3|19|mcu
Thor: Ragnarok|Thor: Ragnarok|2017|F|3|21|mcu
Pantera Negra|Black Panther (film)|2018|F|3|18|mcu
Vingadores: Guerra Infinita|Avengers: Infinity War|2018|F|3|23|mcu
Homem-Formiga e a Vespa|Ant-Man and the Wasp|2018|F|3|22|mcu
Capitã Marvel|Captain Marvel (film)|2019|F|3|3|mcu
Vingadores: Ultimato|Avengers: Endgame|2019|F|3|24|mcu
Homem-Aranha: Longe de Casa|Spider-Man: Far From Home|2019|F|3|31|mcu
WandaVision|WandaVision|2021|S|4|27|mcu
Falcão e o Soldado Invernal|The Falcon and the Winter Soldier|2021|S|4|28|mcu
Loki (1ª temporada)|Loki season 1|2021|S|4|25|mcu
Viúva Negra|Black Widow (2021 film)|2021|F|4|17|mcu
What If...? (1ª temporada)|What If...? season 1|2021|S|4|26|mcu
Shang-Chi e a Lenda dos Dez Anéis|Shang-Chi and the Legend of the Ten Rings|2021|F|4|29|mcu
Eternos|Eternals (film)|2021|F|4|30|mcu
Gavião Arqueiro|Hawkeye (miniseries)|2021|S|4|34|mcu
Homem-Aranha: Sem Volta para Casa|Spider-Man: No Way Home|2021|F|4|32|mcu
Cavaleiro da Lua|Moon Knight (miniseries)|2022|S|4|35|mcu
Doutor Estranho no Multiverso da Loucura|Doctor Strange in the Multiverse of Madness|2022|F|4|33|mcu
Ms. Marvel|Ms. Marvel (miniseries)|2022|S|4|39|mcu
Thor: Amor e Trovão|Thor: Love and Thunder|2022|F|4|40|mcu
Eu Sou Groot|I Am Groot|2022|S|4|13.5|mcu
Mulher-Hulk|She-Hulk: Attorney at Law|2022|S|4|38|mcu
Lobisomem na Noite|Werewolf by Night (TV special)|2022|E|4|41|mcu
Pantera Negra: Wakanda para Sempre|Black Panther: Wakanda Forever|2022|F|4|36|mcu
Guardiões da Galáxia: Especial de Festas|The Guardians of the Galaxy Holiday Special|2022|E|4|42|mcu
Homem-Formiga e a Vespa: Quantumania|Ant-Man and the Wasp: Quantumania|2023|F|5|43|mcu
Guardiões da Galáxia Vol. 3|Guardians of the Galaxy Vol. 3|2023|F|5|44|mcu
Invasão Secreta|Secret Invasion (miniseries)|2023|S|5|45|mcu
Loki (2ª temporada)|Loki season 2|2023|S|5|25.1|mcu
As Marvels|The Marvels|2023|F|5|46|mcu
What If...? (2ª temporada)|What If...? season 2|2023|S|5|26.1|mcu
Echo|Echo (miniseries)|2024|S|5|37|mcu
Deadpool & Wolverine|Deadpool & Wolverine|2024|F|5|48|mcu
Agatha Desde Sempre|Agatha All Along (miniseries)|2024|S|5|47|mcu
What If...? (3ª temporada)|What If...? season 3|2024|S|5|26.2|mcu
Capitão América: Admirável Mundo Novo|Captain America: Brave New World|2025|F|5|50|mcu
Demolidor: Renascido (1ª temporada)|Daredevil: Born Again season 1|2025|S|5|49|mcu
Thunderbolts*|Thunderbolts*|2025|F|5|51|mcu
Coração de Ferro|Ironheart (miniseries)|2025|S|5|36.5|mcu
Quarteto Fantástico: Primeiros Passos|The Fantastic Four: First Steps|2025|F|6|55|mcu
Olhos de Wakanda|Eyes of Wakanda|2025|S|6|1|mcu
Marvel Zombies|Marvel Zombies (miniseries)|2025|S|6|26.5|mcu
Magnum (Wonder Man)|Wonder Man (miniseries)|2026|S|6|50.5|mcu
Demolidor: Renascido (2ª temporada)|Daredevil: Born Again season 2|2026|S|6|52|mcu
Justiceiro: Uma Última Morte|The Punisher: One Last Kill|2026|E|6|52.5|mcu
Homem-Aranha: Um Novo Dia|Spider-Man: Brand New Day|2026|F|6|53|mcu
VisionQuest|VisionQuest|2026|S|6|54|mcu
Vingadores: Doutor Destino|Avengers: Doomsday|2026|F|6|56|mcu
X-Men: O Filme|X-Men (film)|2000|F||6|xmen
X-Men 2|X2 (film)|2003|F||7|xmen
X-Men: O Confronto Final|X-Men: The Last Stand|2006|F||8|xmen
X-Men Origens: Wolverine|X-Men Origins: Wolverine|2009|F||3|xmen
X-Men: Primeira Classe|X-Men: First Class|2011|F||1|xmen
Wolverine: Imortal|The Wolverine (film)|2013|F||9|xmen
X-Men: Dias de um Futuro Esquecido|X-Men: Days of Future Past|2014|F||2|xmen
Deadpool|Deadpool (film)|2016|F||10|xmen
X-Men: Apocalipse|X-Men: Apocalypse|2016|F||4|xmen
Logan|Logan (film)|2017|F||13|xmen
Deadpool 2|Deadpool 2|2018|F||11|xmen
X-Men: Fênix Negra|Dark Phoenix (film)|2019|F||5|xmen
Os Novos Mutantes|The New Mutants (film)|2020|F||12|xmen
Homem-Aranha|Spider-Man (2002 film)|2002|F||2002|aranha
Homem-Aranha 2|Spider-Man 2|2004|F||2004|aranha
Homem-Aranha 3|Spider-Man 3|2007|F||2007|aranha
O Espetacular Homem-Aranha|The Amazing Spider-Man (2012 film)|2012|F||2012|aranha
O Espetacular Homem-Aranha 2|The Amazing Spider-Man 2|2014|F||2014|aranha
Venom|Venom (2018 film)|2018|F||2018|aranha
Homem-Aranha no Aranhaverso|Spider-Man: Into the Spider-Verse|2018|F||2018|aranha
Venom: Tempo de Carnificina|Venom: Let There Be Carnage|2021|F||2021|aranha
Morbius|Morbius (film)|2022|F||2022|aranha
Homem-Aranha: Através do Aranhaverso|Spider-Man: Across the Spider-Verse|2023|F||2023|aranha
Madame Teia|Madame Web (film)|2024|F||2024|aranha
Venom: A Última Rodada|Venom: The Last Dance|2024|F||2024|aranha
Kraven, o Caçador|Kraven the Hunter (film)|2024|F||2024|aranha
Howard, o Super-Herói|Howard the Duck (film)|1986|F||1986|outros
O Justiceiro (1989)|The Punisher (1989 film)|1989|F||1989|outros
Capitão América (1990)|Captain America (1990 film)|1990|F||1990|outros
Blade: O Caçador de Vampiros|Blade (1998 film)|1998|F||1998|outros
Blade II|Blade II|2002|F||2002|outros
Demolidor: O Homem sem Medo|Daredevil (film)|2003|F||2003|outros
Hulk|Hulk (film)|2003|F||2003|outros
O Justiceiro (2004)|The Punisher (2004 film)|2004|F||2004|outros
Blade: Trinity|Blade: Trinity|2004|F||2004|outros
Elektra|Elektra (2005 film)|2005|F||2005|outros
Man-Thing: A Natureza do Medo|Man-Thing (film)|2005|F||2005|outros
Quarteto Fantástico (2005)|Fantastic Four (2005 film)|2005|F||2005|outros
Motoqueiro Fantasma|Ghost Rider (2007 film)|2007|F||2007|outros
Quarteto Fantástico e o Surfista Prateado|Fantastic Four: Rise of the Silver Surfer|2007|F||2007|outros
O Justiceiro: Em Zona de Guerra|Punisher: War Zone|2008|F||2008|outros
Motoqueiro Fantasma: Espírito de Vingança|Ghost Rider: Spirit of Vengeance|2011|F||2011|outros
Quarteto Fantástico (2015)|Fantastic Four (2015 film)|2015|F||2015|outros
Doutor Estranho (1978)|Dr. Strange (1978 film)|1978|F||1978|outros
Capitão América (1979)|Captain America (1979 film)|1979|F||1979|outros
Geração X|Generation X (film)|1996|F||1996|outros
Nick Fury: Agente da S.H.I.E.L.D.|Nick Fury: Agent of S.H.I.E.L.D. (film)|1998|F||1998|outros
Os Supremos: O Filme|Ultimate Avengers|2006|F||2006|anim
Os Supremos 2|Ultimate Avengers 2|2006|F||2006|anim
O Invencível Homem de Ferro|The Invincible Iron Man|2007|F||2007|anim
Doutor Estranho: O Mago Supremo|Doctor Strange: The Sorcerer Supreme|2007|F||2007|anim
Hulk vs.|Hulk Vs|2009|F||2009|anim
Planeta Hulk|Planet Hulk (film)|2010|F||2010|anim
Agentes da S.H.I.E.L.D.|Agents of S.H.I.E.L.D.|2013|S||2013|tv
Agente Carter|Agent Carter (TV series)|2015|S||2015|tv
Demolidor|Daredevil (TV series)|2015|S||2015|tv
Jessica Jones|Jessica Jones (TV series)|2015|S||2015|tv
Luke Cage|Luke Cage (TV series)|2016|S||2016|tv
Punho de Ferro|Iron Fist (TV series)|2017|S||2017|tv
Os Defensores|The Defenders (miniseries)|2017|S||2017|tv
O Justiceiro|The Punisher (TV series)|2017|S||2017|tv
Legion|Legion (TV series)|2017|S||2017|tv
Inumanos|Inhumans (TV series)|2017|S||2017|tv
The Gifted|The Gifted (American TV series)|2017|S||2017|tv
Fugitivos|Runaways (TV series)|2017|S||2017|tv
Manto e Adaga|Cloak & Dagger (TV series)|2018|S||2018|tv
Helstrom|Helstrom (TV series)|2020|S||2020|tv
Spider-Noir|Spider-Noir (TV series)|2026|S||2026|tv
X-Men: A Série Animada|X-Men: The Animated Series|1992|S||1992|anim
Homem-Aranha: A Série Animada|Spider-Man (1994 TV series)|1994|S||1994|anim
O Espetacular Homem-Aranha (animação)|The Spectacular Spider-Man (TV series)|2008|S||2008|anim
Os Vingadores: Os Super-Heróis Mais Poderosos da Terra|The Avengers: Earth's Mightiest Heroes|2010|S||2010|anim
M.O.D.O.K.|M.O.D.O.K. (TV series)|2021|S||2021|anim
Hit-Monkey|Hit-Monkey (TV series)|2021|S||2021|anim
X-Men '97|X-Men '97|2024|S||2024|anim
Seu Amigão da Vizinhança: Homem-Aranha|Your Friendly Neighborhood Spider-Man|2025|S||2025|anim`;

// Assinatura no Brasil (dezembro/2026). Catálogos mudam: confira no link de cada cartão.
const PLATAFORMAS={
"HBO Max":["Spider-Man (2002 film)","Spider-Man 2","Spider-Man 3","The Amazing Spider-Man (2012 film)","The Amazing Spider-Man 2","Spider-Man: Homecoming","Spider-Man: Brand New Day","Venom (2018 film)"],
"Netflix":["Spider-Man: Far From Home","Spider-Man: Into the Spider-Verse"],
"Prime Video":["Venom: The Last Dance","Spider-Noir (TV series)"],
"Nos cinemas":["Avengers: Doomsday"]
};
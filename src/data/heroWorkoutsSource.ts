/**
 * Hero workouts as displayed to the user (movement text is UI content, hence pt-BR).
 *
 * One workout per line: Name | format | movements separated by ";" | optional notes
 *
 * Formats:
 *   FT            for time
 *   R5            5 rounds for time
 *   L21-15-9      rep scheme for time
 *   A20           20 min AMRAP (score: rounds + reps)
 *   C23           23 min clock (score: total reps)
 *   I300/60/5     5 intervals of 300 s with 60 s rest (score: total reps)
 *
 * Movements: a line ending in ":" opens a block; lines starting with ">" belong to it.
 * Loads: {135} pounds · {115/75} men/women · {k1.5} kettlebell in pood · {i24} inches
 * Notes: @v optional 20 lb vest · @V required 20 lb vest · @p partner or team workout
 */
export const HERO_WORKOUTS_SOURCE = `
Abbate | FT | Corrida 1 milha; 21 clean & jerks {155}; Corrida 800 m; 21 clean & jerks {155}; Corrida 1 milha
Adambrown | R2 | 24 deadlifts {295}; 24 box jumps {i24}; 24 wall balls {20}; 24 bench presses {195}; 24 box jumps {i24}; 24 wall balls {20}; 24 cleans {145}
Adrian | R7 | 3 forward rolls; 5 wall climbs; 7 toes-to-bar; 9 box jumps {i30}
Alec | FT | 3 rounds:; >8 burpees; >28 air squats; >9 push-ups; Corrida 1.000 m; 25 sandbag cleans por cima do ombro; Corrida 1.000 m; 5 rounds:; >10 deadlifts; >14 box jumps; >10 burpees
Alexander | R5 | 31 back squats {135}; 12 power cleans {185}
Andy | FT | 25 thrusters {115}; 50 box jumps {i24}; 75 deadlifts {115}; Corrida 1,5 milha; 75 deadlifts {115}; 50 box jumps {i24}; 25 thrusters {115} | @V
Arnie | FT | 21 Turkish get-ups, braço direito; 50 KB swings; 21 overhead squats, braço esquerdo; 50 KB swings; 21 overhead squats, braço direito; 50 KB swings; 21 Turkish get-ups, braço esquerdo | Um único kettlebell {k2} do começo ao fim.
Artie | A20 | 5 pull-ups; 10 push-ups; 15 air squats; 5 pull-ups; 10 thrusters {95}
Badger | R3 | 30 squat cleans {95}; 30 pull-ups; Corrida 800 m
Barraza | A18 | Corrida 200 m; 9 deadlifts {275}; 6 burpee bar muscle-ups
Bell | R3 | 21 deadlifts {185}; 15 pull-ups; 9 front squats {185}
Bert | FT | 50 burpees; Corrida 400 m; 100 push-ups; Corrida 400 m; 150 walking lunges; Corrida 400 m; 200 air squats; Corrida 400 m; 150 walking lunges; Corrida 400 m; 100 push-ups; Corrida 400 m; 50 burpees
Big Sexy | R5 | 6 deadlifts {315}; 6 burpees; 5 cleans {225}; 5 chest-to-bar pull-ups; 4 thrusters {155}; 4 muscle-ups
Blake | R4 | 100 ft (30 m) walking lunge com anilha overhead {45}; 30 box jumps {i24}; 20 wall balls {20}; 10 handstand push-ups
Bowen | R3 | Corrida 800 m; 7 deadlifts {275}; 10 burpee pull-ups; 14 single-arm KB thrusters, 7 por braço {k1.5}; 20 box jumps {i24}
Bradley | R10 | Sprint 100 m; 10 pull-ups; Sprint 100 m; 10 burpees; Descanso 30 s
Bradshaw | R10 | 3 handstand push-ups; 6 deadlifts {225}; 12 pull-ups; 24 double-unders
Brehm | FT | 10 rope climbs; 20 back squats {225}; 30 handstand push-ups; Remo 40 cal
Brenton | R5 | 100 ft (30 m) bear crawl; 100 ft (30 m) broad jump, com 3 burpees a cada 5 saltos | @v
Brian | R3 | 5 rope climbs; 25 back squats {185}
Bruck | R4 | Corrida 400 m; 24 back squats {185}; 24 jerks {135}
Bulger | R10 | Corrida 150 m; 7 chest-to-bar pull-ups; 7 front squats {135}; 7 handstand push-ups
Bull | R2 | 200 double-unders; 50 overhead squats {135}; 50 pull-ups; Corrida 1 milha
Buriak | A20 | 5 squat cleans; 10 burpees por cima da barra; 15 pull-ups; Corrida 200 m
Cameron | FT | 50 walking lunges; 25 chest-to-bar pull-ups; 50 box jumps {i24}; 25 triple-unders; 50 back extensions; 25 ring dips; 50 knees-to-elbows; 25 wall balls 2-for-1 {20}; 50 sit-ups; 5 rope climbs
Capoot | FT | 100 push-ups; Corrida 800 m; 75 push-ups; Corrida 1.200 m; 50 push-ups; Corrida 1.600 m; 25 push-ups; Corrida 2.000 m
Carse | L21-18-15-12-9-6-3 | Squat cleans {95}; Double-unders; Deadlifts {185}; Box jumps {i24} | Comece cada round com 50 m de bear crawl.
CHAD1000x | FT | 1.000 box step-ups com mochila ou colete
City 100 | FT | 31 shuttle runs de 7 m; 10 rounds:; >7 deadlifts; >7 hang power cleans; >7 m overhead walking lunge | @p Durante os 10 rounds, o parceiro segura a barra em front rack.
Clovis | FT | Corrida 10 milhas; 150 burpee pull-ups | Divida como quiser.
Coe | R10 | 10 thrusters {95}; 10 ring push-ups
Coffey | FT | Corrida 800 m; 50 back squats {135}; 50 bench presses {135}; Corrida 800 m; 35 back squats {135}; 35 bench presses {135}; Corrida 800 m; 20 back squats {135}; 20 bench presses {135}; Corrida 800 m; 1 muscle-up
Coffland | FT | Acumule 6 min pendurado na barra; A cada queda:; >Corrida 800 m; >30 push-ups
Collin | R6 | Carregar sandbag por 400 m {50}; 12 push presses {115}; 12 box jumps {i24}; 12 sumo deadlift high pulls {95}
Crain | R2 | 34 push-ups; 34 deadlifts {135}; 34 box jumps {i24}; 34 clean & jerks {95}; 34 burpees; 34 wall balls {20}; 34 pull-ups | Faça um sprint de 50 jardas (45 m) entre os exercícios.
Dae Han | R3 | Corrida 800 m com barra vazia {45}; 3 rope climbs; 12 thrusters {135}
Dallas 5 | I300/60/5 | 1ª estação: burpees; 2ª estação: 7 deadlifts {155} + 7 box jumps {i24}; 3ª estação: Turkish get-ups {40}; 4ª estação: 7 snatches {75} + 7 push-ups; 5ª estação: remo por calorias
Daniel | FT | 50 pull-ups; Corrida 400 m; 21 thrusters {95}; Corrida 800 m; 21 thrusters {95}; Corrida 400 m; 50 pull-ups
Daniel Ray | R5 | 25 ft (8 m) front-rack lunge com 2 KBs; 9 strict pull-ups; 50 ft (15 m) overhead carry com 2 KBs; 16 hand-release push-ups; 75 ft (23 m) front-rack carry com 2 KBs; 23 air squats; 100 ft (30 m) farmers carry com 2 KBs; Corrida 400 m | @v
Danny | A20 | 30 box jumps {i24}; 20 push presses {115}; 30 pull-ups
Del | FT | 25 burpees; Corrida 400 m com medicine ball {20}; 25 pull-ups com dumbbell {20}; Corrida 400 m com medicine ball {20}; 25 handstand push-ups; Corrida 400 m com medicine ball {20}; 25 chest-to-bar pull-ups; Corrida 400 m com medicine ball {20}; 25 burpees
Desforges | R5 | 12 deadlifts {225}; 20 pull-ups; 12 clean & jerks {135}; 20 knees-to-elbows
DG | A10 | 8 toes-to-bar; 8 DB thrusters {35}; 12 DB walking lunges {35}
Dobogai | R7 | 8 muscle-ups; 22 jardas (20 m) farmers carry {50}
Dominic J. Hall | C48 | 0:00 a 12:23:; >Máximo de box step-ups; Descanso até 15:00; 15:00 a 48:00, AMRAP de:; >9 deadlifts; >Corrida 400 m; >22 push-ups
Donny | L21-15-9-9-15-21 | Deadlifts {225}; Burpees
Dork | R6 | 60 double-unders; 30 KB swings {55/35}; 15 burpees
Dragon | FT | Corrida 5 km; 4 min para achar 4RM de deadlift; Corrida 5 km; 4 min para achar 4RM de push jerk
Drew | FT | Round 1:; >Corrida 200 m; >30 pull-ups; >30 hand-release push-ups; >4 deadlifts; Round 2:; >Corrida 400 m; >25 pull-ups; >25 hand-release push-ups; >4 deadlifts; Round 3:; >Corrida 600 m; >20 pull-ups; >20 hand-release push-ups; >4 deadlifts; Round 4:; >Corrida 800 m; >15 pull-ups; >15 hand-release push-ups; >4 deadlifts; 269 step-ups | Descanse 30 s entre os rounds.
DT | R5 | 12 deadlifts {155}; 9 hang power cleans {155}; 6 push jerks {155}
Dunn | A19 | 3 muscle-ups; 1 shuttle sprint de 5, 10 e 15 jardas; 6 burpee box jump-overs {i20}
DVB | FT | Corrida 1 milha com medicine ball {20}; 8 rounds:; >10 wall balls {20}; >1 rope climb; Corrida 800 m com medicine ball {20}; 4 rounds:; >10 wall balls {20}; >1 rope climb; Corrida 400 m com medicine ball {20}; 2 rounds:; >10 wall balls {20}; >1 rope climb
Emily | R10 | 30 double-unders; 15 pull-ups; 30 air squats; Sprint 100 m; Descanso 2 min
Erin | R5 | 15 DB split cleans {40}; 21 pull-ups
Estrada | FT | 100 box step-ups com mochila; 3 rounds:; >Corrida 800 m; >Bike 17 cal; >25 front squats
Eva Strong | R5 | 24 double-unders cada; 19 toes-to-bar no total; 2 clean & jerks no total; Corrida 400 m juntos | @p
Falkel | A25 | 8 handstand push-ups; 8 box jumps {i30}; 1 rope climb
Feeks | L2-4-6-8-10-12-14-16 | Shuttle sprints de 100 m; DB squat clean thrusters {65}
FERN | FT | Corrida 2 milhas; 9 rounds:; >Remo 20 cal; >20 burpees; 3 rounds:; >30 push-ups; >30 pull-ups; >30 burpees | Limite de 60 min.
Finseth | C18 | 83 wall balls; No tempo restante, AMRAP de:; >2 power cleans; >18 push-ups; >24 double-unders
Foo | C20 | 13 bench presses {170}, antes do relógio; AMRAP 20 min:; >7 chest-to-bar pull-ups; >77 double-unders; >2 squat clean thrusters {170}; >28 sit-ups
Forrest | R3 | 20 L pull-ups; 30 toes-to-bar; 40 burpees; Corrida 800 m
Fournier | FT | 50 shoulder-to-overheads; 50 ft (15 m) sled pull; 40 burpees; 50 ft (15 m) sled pull; 30 sumo deadlift high pulls; 50 ft (15 m) sled pull
Gage | FT | Remo 1.996 m; 3 rounds:; >12 power cleans; >11 back squats; >3 rope climbs; >27 burpees; Remo 2.024 m
Gale Force | A30 | 20 box step-ups com mochila; 23 burpees por cima da mochila; 19 air squats | Ao final, 19 air squats em grupo.
Gallant | FT | Corrida 1 milha com medicine ball {20}; 60 burpee pull-ups; Corrida 800 m com medicine ball {20}; 30 burpee pull-ups; Corrida 400 m com medicine ball {20}; 15 burpee pull-ups
Garbo | C21 | Corrida 400 m; No tempo restante, AMRAP de:; >10 hand-release push-ups; >4 strict pull-ups; >20 KB swings; >10 goblet squats
Garrett | R3 | 75 air squats; 25 ring handstand push-ups; 25 L pull-ups
Gator | R8 | 5 front squats {185}; 26 ring push-ups
Gavin | R20 | 5 pull-ups; 10 push-ups; 15 air squats; Corrida 200 m
Gaza | R5 | 35 KB swings {k1.5}; 30 push-ups; 25 pull-ups; 20 box jumps {i30}; Corrida 1 milha
Glen | FT | 30 clean & jerks {135}; Corrida 1 milha; 10 rope climbs; Corrida 1 milha; 100 burpees
Goose | FT | 106 deadlifts; 7 rounds:; >3 rope climbs; >15 thrusters; >15 KB swings; Corrida 400 m com anilha | @p
Griff | FT | Corrida 800 m; Corrida 400 m de costas; Corrida 800 m; Corrida 400 m de costas
Gunny | FT | Corrida 1 milha com carga {50}; 50 push-ups; 50 sit-ups; Corrida 1 milha com carga {50}; 50 push-ups; 50 sit-ups; Corrida 1 milha com carga {50}
Hall | R5 | 3 cleans {225}; Sprint 200 m; 20 KB snatches, 10 por braço {k1.5}; Descanso 2 min
Hamilton | R3 | Remo 1.000 m; 50 push-ups; Corrida 1.000 m; 50 pull-ups
Hammer | R5 | 5 power cleans {135}; 10 front squats {135}; 5 jerks {135}; 20 pull-ups; Descanso 90 s
Hammy | FT | Corrida 1.200 m; 80 box step-overs; 40 hand-release push-ups; Corrida 800 m; 40 burpees to target; 20 strict pull-ups; Corrida 400 m; 20 burpee box jumps; 10 ring muscle-ups; Corrida 400 m; 40 burpees to target; 20 strict pull-ups; Corrida 800 m; 80 box step-overs; 40 hand-release push-ups; Corrida 1.200 m
Hansen | R5 | 30 KB swings {k2}; 30 burpees; 30 GHD sit-ups
Harper | A23 | 9 chest-to-bar pull-ups; 15 power cleans {135}; 21 air squats; Corrida 400 m com anilha {45}
Havana | A25 | 150 double-unders; 50 push-ups; 15 power cleans {185/125}
Helton | R3 | Corrida 800 m; 30 DB squat cleans {50}; 30 burpees
Hidalgo | FT | Corrida 2 milhas; Descanso 2 min; 20 squat cleans {135}; 20 box jumps {i24}; 20 walking lunges com anilha overhead {45}; 20 box jumps {i24}; 20 squat cleans {135}; Descanso 2 min; Corrida 2 milhas | @v
Hildy | FT | Remo 100 cal; 75 thrusters {45}; 50 pull-ups; 75 wall balls {20}; Remo 100 cal | @v
Holbrook | R10 | 5 thrusters {115}; 10 pull-ups; Sprint 100 m; Descanso 1 min
Holleyman | R30 | 5 wall balls {20}; 3 handstand push-ups; 1 power clean {225}
Hollywood | FT | Corrida 2 km; 22 wall balls {30}; 22 muscle-ups; 22 wall balls {30}; 22 power cleans {185}; 22 wall balls {30}; Corrida 2 km
Hoover | R8 | Corrida 400 m; 15 burpee box jump-overs; Bike 10 cal; 6 DB snatches alternados
Hortman | A45 | Corrida 800 m; 80 air squats; 8 muscle-ups
Horton | R9 | 9 bar muscle-ups; 11 clean & jerks {155}; 50 jardas (45 m) carregando o parceiro | @p Sozinho: 5 reps de cada por round e sandbag pesado no carry.
Hotshots 19 | R6 | 30 air squats; 19 power cleans {135}; 7 strict pull-ups; Corrida 400 m
J.J. | FT | Squat cleans {185}: 1-2-3-4-5-6-7-8-9-10; Parallette handstand push-ups: 10-9-8-7-6-5-4-3-2-1 | Alterne: 1 clean e 10 HSPU, 2 cleans e 9 HSPU, até 10 cleans e 1 HSPU.
Jack | A20 | 10 push presses {115}; 10 KB swings {k1.5}; 10 box jumps {i24}
Jack's Triangle | C23 | 0:00 a 2:00:; >Máximo de deadlifts {225/155}; 2:00 a 21:00, AMRAP de:; >4 strict pull-ups; >11 box jumps; >13 hand-release push-ups; >Bike 23 cal; 21:00 a 23:00:; >Máximo de deadlifts {225/155}
Jag 28 | FT | Corrida 800 m; 28 KB swings {k2}; 28 strict pull-ups; 28 clean & jerks com 2 KBs {k2}; 28 strict pull-ups; Corrida 800 m
Jared | R4 | Corrida 800 m; 40 pull-ups; 70 push-ups
Jason | FT | 100 air squats; 5 muscle-ups; 75 air squats; 10 muscle-ups; 50 air squats; 15 muscle-ups; 25 air squats; 20 muscle-ups
JBo | A28 | 9 overhead squats {115}; 1 legless rope climb, saindo sentado; 12 bench presses {115}
Jennifer | A26 | 10 pull-ups; 15 KB swings {k1.5}; 20 box jumps {i24}
Jenny | A20 | 20 overhead squats {45}; 20 back squats {45}; Corrida 400 m
Jerry | FT | Corrida 1 milha; Remo 2 km; Corrida 1 milha
Johnson | A20 | 9 deadlifts {245}; 8 muscle-ups; 9 squat cleans {155}
Jonathon Farmer | FT | Remo 1.500 m; 2 rounds:; >53 push-ups; >11 pull-ups; >5 shoulder presses; >100 m farmers carry; >50 m sled push; >Sprint 300 m; Remo 1.500 m
Jorge | FT | 30 GHD sit-ups; 15 squat cleans {155}; 24 GHD sit-ups; 12 squat cleans {155}; 18 GHD sit-ups; 9 squat cleans {155}; 12 GHD sit-ups; 6 squat cleans {155}; 6 GHD sit-ups; 3 squat cleans {155}
Josh | FT | 21 overhead squats {95}; 42 pull-ups; 15 overhead squats {95}; 30 pull-ups; 9 overhead squats {95}; 18 pull-ups
Josh-O | FT | Corrida 400 m; 2 rounds:; >44 DB front squats; >44 floor presses; >44 hang clean & jerks; Remo 1.979 m; 2 rounds:; >44 DB deadlifts; >44 bent-over rows; >44 lunges; Corrida 400 m | @p
Joshie | R3 | 21 DB snatches, braço direito {40}; 21 L pull-ups; 21 DB snatches, braço esquerdo {40}; 21 L pull-ups
Josie | FT | Corrida 1 milha; 3 rounds:; >30 burpees; >4 power cleans {155/105}; >6 front squats {155/105}; Corrida 1 milha | @V
JT | L21-15-9 | Handstand push-ups; Ring dips; Push-ups
Justin | L30-20-10 | Back squats com peso corporal; Bench presses com peso corporal; Strict pull-ups
K27 | R27 | 5 hang power cleans; 5 burpees; 15 double-unders
Kelly Brown | R5 | Remo 440 m; 10 box jumps; 10 deadlifts; 10 wall balls
Kerrie | R10 | Sprint 100 m; 5 burpees; 20 sit-ups; 15 push-ups; Sprint 100 m; Descanso 2 min
Kev | A26 | 6 deadlifts cada {315}; 9 bar-facing burpees sincronizados; 9 bar muscle-ups cada; 55 ft (17 m) carregando a barra em dupla {315} | @p
Kevin | R3 | 32 deadlifts {185}; 32 hanging hip touches alternados; 800 m farmers carry {15}
Klepto | R4 | 27 box jumps {i24}; 20 burpees; 11 squat cleans {145}
Kutschbach | R7 | 11 back squats {185}; 10 jerks {135}
Larry | L21-18-15-12-9-6-3 | Front squats; Bar-facing burpees
Laura | A21 | Remo 30 cal; 20 burpees por cima do remo; 10 power cleans | @p
Ledesma | A20 | 5 parallette handstand push-ups; 10 toes-through-rings; 15 medicine ball cleans {20}
Lee | R5 | Corrida 400 m; 1 deadlift {345}; 3 squat cleans {185}; 5 push jerks {185}; 3 muscle-ups; 1 rope climb
Leehan | FT | 7 rounds:; >6 deadlifts; >6 air squats; >6 box jumps; Remo 1.742 m
Liam | FT | Corrida 800 m com anilha {45}; 100 toes-to-bar; 50 front squats {155}; 10 rope climbs; Corrida 800 m com anilha {45}
Locke | FT | Remo ou corrida 565 m; 7 rounds:; >9 deadlifts; >25 push-ups; >21 box step-ups; Remo ou corrida 565 m
Loredo | R6 | 24 air squats; 24 push-ups; 24 walking lunges; Corrida 400 m
Lorenzo | FT | Corrida 1.000 m; 5 rounds:; >15 push-ups; >20 medicine ball cleans; >21 burpees; Corrida 1.000 m
Luce | R3 | Corrida 1 km; 10 muscle-ups; 100 air squats | @V
Luke | FT | Corrida 400 m; 15 clean & jerks {155}; Corrida 400 m; 30 toes-to-bar; Corrida 400 m; 45 wall balls {20}; Corrida 400 m; 45 KB swings {k1.5}; Corrida 400 m; 30 ring dips; Corrida 400 m; 15 lunges com carga {155}; Corrida 400 m
Lumberjack 20 | FT | 20 deadlifts {275}; Corrida 400 m; 20 KB swings {k2}; Corrida 400 m; 20 overhead squats {115}; Corrida 400 m; 20 burpees; Corrida 400 m; 20 chest-to-bar pull-ups; Corrida 400 m; 20 box jumps {i24}; Corrida 400 m; 20 DB squat cleans {45}; Corrida 400 m
Maloney | R6 | Shuttle run 300 m; 16 deadlifts; 6 hang power cleans; Descanso 2 min
Manion | R7 | Corrida 400 m; 29 back squats {135}
Manuel | C50 | 5 rounds:; >3 min de rope climbs; >2 min de air squats; >2 min de push-ups; >3 min para correr 400 m e descansar o que sobrar | Use colete ou armadura.
Marco | R3 | 21 pull-ups; 15 handstand push-ups; 9 thrusters {135}
Marston | A20 | 1 deadlift {405}; 10 toes-to-bar; 15 bar-facing burpees
Martin | FT | Remo 2.000 m; 100 deadlifts com peso corporal; 50 thrusters; Remo 1.000 m; 100 hand-release push-ups; 50 pull-ups; Remo 500 m; 100 sit-ups; 100 wall balls | @p
Matt 16 | FT | 16 deadlifts {275}; 16 hang power cleans {185}; 16 push presses {135}; Corrida 800 m; 16 deadlifts {275}; 16 hang power cleans {185}; 16 push presses {135}; Corrida 800 m; 16 deadlifts {275}; 16 hang power cleans {185}; 16 push presses {135}
Maupin | R4 | Corrida 800 m; 49 push-ups; 49 sit-ups; 49 air squats
Maxim 56 | FT | 56 s de handstand hold ou wall sit cada; 56 burpees; 56 flutter kicks; 56 walking lunges; 56 hand-release push-ups; 56 air squats; Corrida 5.600 m | @p
Maxton | R13 | 8 strict pull-ups; 26 box step-ups; 21 burpees
McCartney | FT | Remo 2.000 m; 14 DB thrusters; 34 KB swings; 484 double-unders; 108 burpees; Remo 2.000 m; 18 deadlifts | @p Time de 3.
McCluskey | R3 | 9 muscle-ups; 15 burpee pull-ups; 21 pull-ups; Corrida 800 m | @v
McGhee | A30 | 5 deadlifts {275}; 13 push-ups; 9 box jumps {i24}
Meadows | FT | 20 muscle-ups; 25 descidas lentas nas argolas, saindo invertido; 30 ring handstand push-ups; 35 ring rows; 40 ring push-ups
Michael | R3 | Corrida 800 m; 50 back extensions; 50 sit-ups
Miron | R5 | Corrida 800 m; 23 back squats com 3/4 do peso corporal; 13 deadlifts com 1,5x o peso corporal
Monti | R5 | 50 step-ups com barra {45}, caixa {i20}; 15 cleans {135}; 50 step-ups com barra {45}, caixa {i20}; 10 snatches {135}
Moon | R7 | 10 DB hang split snatches, braço direito {40}; 1 rope climb; 10 DB hang split snatches, braço esquerdo {40}; 1 rope climb | Alterne a perna da frente no split.
Moore | C20 | Repita até o fim do tempo:; >1 rope climb; >Corrida 400 m; >Máximo de handstand push-ups | Placar: total de handstand push-ups.
Morrison | L50-40-30-20-10 | Wall balls {20}; Box jumps {i24}; KB swings {k1.5}
Mr. Joshua | R5 | Corrida 400 m; 30 GHD sit-ups; 15 deadlifts {250}
Muller | FT | Corrida 1.000 m; Carregar anilha por 710 m; 5 rounds:; >13 burpee pull-ups; >13 deadlifts; Carregar anilha por 710 m; Corrida 1.000 m
Murph | FT | Corrida 1 milha; 100 pull-ups; 200 push-ups; 300 air squats; Corrida 1 milha | @v Pode dividir pull-ups, push-ups e squats como quiser.
Nate | A20 | 2 muscle-ups; 4 handstand push-ups; 8 KB swings {k2}
Ned | R7 | 11 back squats com peso corporal; Remo 1.000 m
Nick | R12 | 10 DB hang squat cleans {45}; 6 handstand push-ups nos dumbbells
Nickman | R10 | 200 m farmers carry, um DB de {55} e um de {35}; 10 pull-ups com carga {35}; 20 DB power snatches alternados {55}
Northrup | FT | 26 back-rack step-ups; 3 rounds:; >17 power cleans; >19 sit-ups; >21 deadlifts; Remo 31 cal
Nukes | C30 | 0:00 a 8:00:; >Corrida 1 milha; >Máximo de deadlifts {315}; 8:00 a 18:00:; >Corrida 1 milha; >Máximo de power cleans {225}; 18:00 a 30:00:; >Corrida 1 milha; >Máximo de overhead squats {135} | Sem descanso entre os blocos.
Nunez | FT | Corrida 800 m; 60 burpee box jump-overs; 50 pull-ups; 40 squats; Corrida 600 m; 30 burpee box jump-overs; 25 chest-to-bar pull-ups; 20 squats; Corrida 400 m; 15 burpee box jump-overs; 12 bar muscle-ups; 10 squat cleans
Nutts | FT | 10 handstand push-ups; 15 deadlifts {250}; 25 box jumps {i30}; 50 pull-ups; 100 wall balls {20}; 200 double-unders; Corrida 400 m com anilha {45}
ODA 7313 | R7 | Corrida leve 300 m; 10 DB thrusters, braço esquerdo; 10 DB thrusters, braço direito; 7 strict pull-ups
Omar | FT | 10 thrusters {95}; 15 bar-facing burpees; 20 thrusters {95}; 25 bar-facing burpees; 30 thrusters {95}; 35 bar-facing burpees
Operation Red Wings | FT | Corrida 1.200 m; 16 rounds:; >8 toes-to-bar; >8 burpee box jump-overs; 47 goblet squats
Otis | C15 | Rounds de 1, 2, 3, 4… reps de:; >Back squats com 1,5x o peso corporal; >Shoulder presses com 3/4 do peso corporal; >Deadlifts com 1,5x o peso corporal
Owen | R5 | 24 back squats com peso corporal; Corrida 800 m
Ozzy | R7 | 11 deficit handstand push-ups; Corrida 1.000 m
Partner Weston | R5 | Remo 1.000 m; 200 m DB farmers carry; 50 m waiter's walk, braço direito; 50 m waiter's walk, braço esquerdo | @p
Pat | R6 | 25 pull-ups; 50 ft (15 m) front-rack lunge {75}; 25 push-ups; 50 ft (15 m) front-rack lunge {75} | @V
Paul | R5 | 50 double-unders; 35 knees-to-elbows; 20 jardas (18 m) overhead walk {185}
Paul Pena | R7 | Sprint 100 m; 19 KB swings {k2}; 10 burpee box jumps {i24}; Descanso 3 min
Peyton | FT | AMRAP 20 min:; >10 chest-to-bar pull-ups; >10 DB thrusters; Aos 20:00, corrida 2 milhas | Faça 40 double-unders a cada 2 min do AMRAP, começando no 0:00.
Pheezy | R3 | 5 front squats {165}; 18 pull-ups; 5 deadlifts {225}; 18 toes-to-bar; 5 push jerks {165}; 18 hand-release push-ups
Pike | R5 | 20 thrusters {75}; 10 strict ring dips; 20 push-ups; 10 strict handstand push-ups; 50 m bear crawl
Pikey | FT | Corrida 400 m; 12 burpee bar muscle-ups; 15 squat snatches; Corrida 800 m; 12 burpee bar muscle-ups; 20 clean & jerks; Corrida 800 m; 12 burpee bar muscle-ups; 18 thrusters; Corrida 400 m
PK | R5 | 10 back squats {225}; 10 deadlifts {275}; Sprint 400 m; Descanso 2 min
Rahoi | A12 | 12 box jumps {i24}; 6 thrusters {95}; 6 bar-facing burpees
Ralph | R4 | 8 deadlifts {250}; 16 burpees; 3 rope climbs; Corrida 600 m
Randy | FT | 75 power snatches {75}
Rankel | A20 | 6 deadlifts {225}; 7 burpee pull-ups; 10 KB swings {k2}; Corrida 200 m
René | R7 | Corrida 400 m; 21 walking lunges; 15 pull-ups; 9 burpees | @v
Restrepo | R5 | Corrida 400 m; 7 strict pull-ups; 7 strict handstand push-ups; 20 toes-to-bar; 22 DB snatches alternados {50/35}; 200 m carregando o dumbbell {50/35}
Rich | FT | 13 squat snatches {155}; 10 rounds:; >10 pull-ups; >Sprint 100 m; 13 squat cleans {155}
Ricky | A20 | 10 pull-ups; 5 DB deadlifts {75}; 8 push presses {135}
Riley | FT | Corrida 1,5 milha; 150 burpees; Corrida 1,5 milha | @v
RJ | R5 | Corrida 800 m; 5 rope climbs; 50 push-ups
Robbie | A25 | 8 freestanding handstand push-ups; 1 L-sit rope climb
Rocket | A30 | 50 jardas (45 m) de natação; 10 push-ups; 15 air squats
Roney | R4 | Corrida 200 m; 11 thrusters {135}; Corrida 200 m; 11 push presses {135}; Corrida 200 m; 11 bench presses {135}
Roy | R5 | 15 deadlifts {225}; 20 box jumps {i24}; 25 pull-ups
Ryan | R5 | 7 muscle-ups; 21 burpees
Ryan Comas | FT | 1.065 ft de versa climber ou 1.065 m de remo/ski; 10 rounds:; >13 deadlifts; >13 pull-ups; >Remo 13 cal; >13 back squats; >13 burpees; 1.065 ft de versa climber ou 1.065 m de remo/ski | @p Time de 3.
Ryan SO | FT | Corrida 1.600 m; 4 rounds:; >9 power cleans; >2 strict pull-ups; >14 burpees; 3 rounds:; >13 box jumps; >13 push-ups; >50 double-unders; Corrida 1.600 m
Santiago | R7 | 18 DB hang squat cleans {35}; 18 pull-ups; 10 power cleans {135}; 10 handstand push-ups
Santora | I300/60/3 | 1 min de squat cleans {155}; 1 min de shuttle sprints de 20 ft (6 m); 1 min de deadlifts {245}; 1 min de burpees; 1 min de jerks {155} | Troque de exercício a cada minuto.
Schmalls | FT | Corrida 800 m; 2 rounds:; >50 burpees; >40 pull-ups; >30 pistols; >20 KB swings {k1.5}; >10 handstand push-ups; Corrida 800 m
Scooter | C35 | AMRAP 30 min:; >30 double-unders; >15 pull-ups; >15 push-ups; >Sprint 100 m; 5 min para achar 1RM de deadlift em dupla | @p Sozinho: descanse 60 s entre os rounds.
Scotty | A11 | 5 deadlifts {315}; 18 wall balls {20}; 17 burpees por cima da barra
Sean | R10 | 11 chest-to-bar pull-ups; 22 front squats {75}
Servais | FT | Corrida 1,5 milha; 8 rounds:; >19 pull-ups; >19 push-ups; >19 burpees; 400 m com sandbag pesado; 1 milha de farmers carry {45}
Severin | FT | 50 strict pull-ups; 100 hand-release push-ups; Corrida 5 km | @v
Sham | R7 | 11 deadlifts com peso corporal; Sprint 100 m
Shawn | FT | Corrida 5 milhas | A cada 5 min de corrida, pare e faça 50 air squats e 50 push-ups.
Ship | R9 | 7 squat cleans {185}; 8 burpee box jumps {i36}
Sisson | A20 | 1 rope climb; 5 burpees; Corrida 200 m | @v
Small | R3 | Remo 1.000 m; 50 burpees; 50 box jumps {i24}; Corrida 800 m
Smykowski | FT | Corrida 6 km; 60 burpee pull-ups | Opcional: colete {30}.
Spehar | FT | 100 thrusters {135}; 100 chest-to-bar pull-ups; Corrida 6 milhas | Divida como quiser.
Stephen | L30-25-20-15-10-5 | GHD sit-ups; Back extensions; Knees-to-elbows; Stiff-legged deadlifts {95}
Strange | R8 | Corrida 600 m; 11 pull-ups com kettlebell {k1.5}; 11 walking lunges com 2 KBs {k1.5}; 11 KB thrusters {k1.5}
Swift 1-1 | R5 | Bike 31 cal; 33 DB lunges; 21 toes-to-bar; 21 push-ups; 19 DB snatches alternados
T | R5 | Sprint 100 m; 10 squat clean thrusters {115/75}; 15 KB swings; Sprint 100 m; Descanso 2 min
T.J. | FT | 10 bench presses {185}; 10 strict pull-ups; Máximo de thrusters sem soltar a barra {135} | Repita até somar 100 thrusters.
T.U.P. | L15-12-9-6-3 | Power cleans {135}; Pull-ups; Front squats {135}; Pull-ups
Tama | FT | 800 m single-arm barbell carry {45/35}; 31 toes-to-bar; 31 push-ups; 31 front squats {95/65}; 400 m single-arm barbell carry {95/65}; 31 toes-to-bar; 31 push-ups; 31 hang power cleans {135/95}; 200 m single-arm barbell carry {135/95}
Taylor | R4 | Corrida 400 m; 5 burpee muscle-ups | @v
Terry | FT | Corrida 1 milha; 100 push-ups; 100 m bear crawl; Corrida 1 milha; 100 m bear crawl; 100 push-ups; Corrida 1 milha
The Don | FT | 66 deadlifts {110}; 66 box jumps {i24}; 66 KB swings {k1.5}; 66 knees-to-elbows; 66 sit-ups; 66 pull-ups; 66 thrusters {55}; 66 wall balls {20}; 66 burpees; 66 double-unders
The Lyon | R5 | 7 squat cleans {165}; 7 shoulder-to-overheads {165}; 7 burpee chest-to-bar pull-ups; Descanso 2 min
The Seven | R7 | 7 handstand push-ups; 7 thrusters {135}; 7 knees-to-elbows; 7 deadlifts {245}; 7 burpees; 7 KB swings {k2}; 7 pull-ups
Thompson | R10 | 1 rope climb, saindo sentado; 29 back squats {95}; 10 m farmers carry com barras {135}
Tiff | C25 | Corrida 1,5 milha; No tempo restante, AMRAP de:; >11 chest-to-bar pull-ups; >7 hang squat cleans {155}; >7 push presses {155}
Timothy Helton | FT | Remo 2.364 m; 10 rounds:; >49 wall balls; >26 pull-ups; >Corrida 200 m; >8 ring muscle-ups; >40 deadlifts; Back squat pesado, um por integrante | @p Time de 3.
TK | A20 | 8 strict pull-ups; 8 box jumps {i36}; 12 KB swings {k2}
Tom | A25 | 7 muscle-ups; 11 thrusters {155}; 14 toes-to-bar
Tommy V | FT | 21 thrusters {115}; 12 rope climbs; 15 thrusters {115}; 9 rope climbs; 9 thrusters {115}; 6 rope climbs
TommyG3x | FT | 300 m farmers carry; 3 rounds:; >7 power cleans; >9 push-ups; 42 burpees; 3 rounds:; >5 pull-ups; >7 deadlifts; 200 m farmers carry
Topsy | A25 | 3 ring muscle-ups; 8 thrusters; Remo 17 cal
TPT9000 | FT | Corrida 100 m; 9 rounds:; >8 burpees; >26 KB swings; >21 wall balls; >Corrida 100 m
Triple Deuce | A20 | 22 burpees; 22 air squats; 22 pull-ups; 22 sandbag ground-to-shoulders; Sprint 722 m
Tully | R4 | Natação 200 m; 23 DB squat cleans {40}
Tumilson | R8 | Corrida 200 m; 11 DB burpee deadlifts {60}
Tyler | R5 | 7 muscle-ups; 21 sumo deadlift high pulls {95}
Viola | A20 | Corrida 400 m; 11 power snatches {95}; 17 pull-ups; 13 power cleans {95}
Wade | FT | Corrida 1.200 m; 4 rounds:; >12 strict pull-ups; >9 strict dips; >6 strict handstand push-ups; Corrida 1.200 m
Walsh | R4 | 22 burpee pull-ups; 22 back squats {185}; Corrida 200 m com anilha overhead {45}
War Frank | R3 | 25 muscle-ups; 100 air squats; 35 GHD sit-ups
Weaver | R4 | 10 L pull-ups; 15 push-ups; 15 chest-to-bar pull-ups; 15 push-ups; 20 pull-ups; 15 push-ups
Wes | FT | Corrida 800 m com anilha {25}; 14 rounds:; >5 strict pull-ups; >4 burpee box jumps {i24}; >3 cleans {185}; Corrida 800 m com anilha {25}
Wesley | C35 | Corrida 800 m; No tempo restante, AMRAP de:; >8 box jumps; >6 strict pull-ups; >21 jardas (19 m) walking lunge com anilha overhead {45}
Weston | R5 | Remo 1.000 m; 200 m DB farmers carry {45}; 50 m waiter's walk, braço direito {45}; 50 m waiter's walk, braço esquerdo {45}
White | R5 | 3 rope climbs; 10 toes-to-bar; 21 walking lunges com anilha overhead {45}; Corrida 400 m
Whitt | R3 | Corrida 800 m com medicine ball; 30 wall balls; 30 ball slams
Whitten | R5 | 22 KB swings {k2}; 22 box jumps {i24}; Corrida 400 m; 22 burpees; 22 wall balls {20}
Willy | R3 | Corrida 800 m; 5 front squats {225}; Corrida 200 m; 11 chest-to-bar pull-ups; Corrida 400 m; 12 KB swings {k2}
Wilmot | R6 | 50 air squats; 25 ring dips
Wittman | R7 | 15 KB swings {k1.5}; 15 power cleans {95}; 15 box jumps {i24}
Woehlke | R3 | 4 jerks {185}; 5 front squats {185}; 6 power cleans {185}; 40 pull-ups; 50 push-ups; 60 sit-ups; Descanso 3 min
Wood | R5 | Corrida 400 m; 10 burpee box jumps {i24}; 10 sumo deadlift high pulls {95}; 10 thrusters {95}; Descanso 1 min
Wyk | R5 | 5 front squats {225}; 5 rope climbs; Corrida 400 m com anilha {45}
Yeti | FT | 25 pull-ups; 10 muscle-ups; Corrida 1,5 milha; 10 muscle-ups; 25 pull-ups
Zembiec | R5 | 11 back squats {185}; 7 strict burpee pull-ups; Corrida 400 m
Zeus | R3 | 30 wall balls {20}; 30 sumo deadlift high pulls {75}; 30 box jumps {i20}; 30 push presses {75}; Remo 30 cal; 30 push-ups; 10 back squats com peso corporal
Zimmerman | A25 | 11 chest-to-bar pull-ups; 2 deadlifts {315}; 10 handstand push-ups
`;

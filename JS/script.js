let notes = [
  {nom: "1", note :[85, 72, 90, 85]},
  {nom: "2", note :[60, 68, 75, 80]},
  {nom: "3", note :[95, 88, 90, 91]},
  {nom: "4", note :[45, 52, 60, 65]}];
notes.forEach((note)=>{
    console.log(`Résultat des étudiants
    \nétudiant ${notes[0].nom}: ${notes[0].note[0]} - ${notes[0].note[1]} - ${notes[0].note[2]} - ${notes[0].note[3]} 
    \nétudiant ${notes[1].nom}: ${notes[1].note[0]} - ${notes[1].note[1]} - ${notes[1].note[2]} - ${notes[1].note[3]} 
    \nétudiant ${notes[2].nom}: ${notes[2].note[0]} - ${notes[2].note[1]} - ${notes[2].note[2]} - ${notes[2].note[3]} 
    \nétudiant ${notes[3].nom}: ${notes[3].note[0]} - ${notes[3].note[1]} - ${notes[3].note[2]} - ${notes[3].note[3]} `);
});
let moyenne = [
(notes[0].note[0] + notes[0].note[1] + notes[0].note[2] + notes[0].note[3])/4,
(notes[1].note[0] + notes[1].note[1] + notes[1].note[2] + notes[1].note[3])/4,
(notes[2].note[0] + notes[2].note[1] + notes[2].note[2] + notes[2].note[3])/4,
(notes[3].note[0] + notes[3].note[1] + notes[3].note[2] + notes[3].note[3])/4];
notes.forEach((note)=>{
    console.log(`Moyenne des étudiants
    \nétudiant ${notes[0].nom}: ${moyenne[0].toFixed(0)} 
    \nétudiant ${notes[1].nom}: ${moyenne[1].toFixed(0)}
    \nétudiant ${notes[2].nom}: ${moyenne[2].toFixed(0)} 
    \nétudiant ${notes[3].nom}: ${moyenne[3].toFixed(0)}`);
});
let reussite = [];
let echec = [];
    let x = 0;
    let y = 0;
for (let i = 0; i < moyenne.length; i++) {
    if(moyenne[i] >= 60){
        reussite[x] = notes[i].nom;
        x = x + 1;
    }
    else{
        echec[y] = notes[i].nom;
        y = y + 1;
    }
}
console.log(`Étudiants ayant réussi : ${reussite[0]},${reussite[1]},${reussite[2]}
    \n Étudiants en situation d'échec : ${echec[0]}`);
let moyenneCours = [
(notes[0].note[0] + notes[1].note[0] + notes[2].note[0] + notes[3].note[0])/4,
(notes[0].note[1] + notes[1].note[1] + notes[2].note[1] + notes[3].note[1])/4,
(notes[0].note[2] + notes[1].note[2] + notes[2].note[2] + notes[3].note[2])/4,
(notes[0].note[3] + notes[1].note[3] + notes[2].note[3] + notes[3].note[3])/4
];
console.log(`Outils informatiques : ${moyenneCours[0].toFixed(0)} % 
    \n Fonctionnement de l'ordinateur : ${moyenneCours[1].toFixed(0)} %
    \n Design Web : ${moyenneCours[2].toFixed(0)} %
    \n Programmation 1 : ${moyenneCours[3].toFixed(0)} %`);
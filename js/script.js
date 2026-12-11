var tabSortes = ["coeur", "carreau", "pique", "trefle"];

//=================================================================
// Fournit un nombre aléatoire entier entre 0 et pMax - 1
function randNumber(pMax)
{
	return (Math.floor(pMax * Math.random()));
}

// Une fonction qui rend toutes les cartes blanches
function retirerLesClasses()
{
	let lesCartes = document.getElementsByTagName("li");

	for(let carte of lesCartes){
		carte.className = "";
	}
}

//=================================================================
function exemple1()
{
	retirerLesClasses(); //Efface les anciennes cartes

	let lesCartes = document.getElementsByTagName("li"); //Récupère les six cartes dans ton HTML

	// Modifier le code pour appliquer le changement pour toutes les cartes
	// Il faut utiliser une boucle avec un index 
	for(let i = 0; i < lesCartes.length; i++){ //Continue jusqu'à la dernière carte
		//lesCartes[0].className = "coeur13";
		lesCartes[i].className = "coeur13"; //Affiche le roi de cœur
	}
}

//=================================================================
function exemple2()
{
	retirerLesClasses();
	
	let lesCartes = document.getElementsByTagName("li");

	for(let i = 0; i < lesCartes.length; i++){
		lesCartes[i].className = "pique" + (i + 1);
	}
}

//=================================================================
function exemple3()
{	
	retirerLesClasses();
	let lesCartes = document.getElementsByTagName("li");

    for(let i = 0; i < lesCartes.length; i++){

        lesCartes[i].className = "coeur" + (i + 8);
	}
}

//=================================================================
function exemple4()
{ 	
	retirerLesClasses();

	 let lesCartes = document.getElementsByTagName("li");

    for(let i = 0; i < lesCartes.length; i++){

        lesCartes[i].className = "carreau" + (6 - i);
    }
}

//=================================================================
function exemple5()
{
    retirerLesClasses();

    let lesCartes = document.getElementsByTagName("li");

    for(let i = 0; i < lesCartes.length; i++){

        lesCartes[i].className = "trefle" + (i * 2 + 1);
    }
}
//=================================================================
function exemple6()
{
    retirerLesClasses();

    let lesCartes = document.getElementsByTagName("li");

    for(let i = 0; i < lesCartes.length; i++){

        lesCartes[i].className = "carreau" + (i % 3 + 1);
    }
	//Par exemple, 5 % 3 donne 2, puisque 5 divisé par 3 donne 1 avec un reste de 2.
}

//=================================================================
function exemple7()
{
    retirerLesClasses();

    let lesCartes = document.getElementsByTagName("li");

    for(let i = 0; i < lesCartes.length; i++){

        if(i % 2 === 0){

            lesCartes[i].className = "pique" + (i + 1);

        } else {

            lesCartes[i].className = "coeur" + (i + 1);
        }
    }
	//Cette condition vérifie si i est un nombre pair.
	//- Si i est pair, on affiche un pique.
	//- Sinon, on affiche un cœur.
}

//=================================================================
function exemple8()
{
    retirerLesClasses();

    let lesCartes = document.getElementsByTagName("li");

    for(let i = 0; i < lesCartes.length; i++){

        let valeur = randNumber(13) + 1; //Génère un nombre aléatoire entre 1 et 13.

        lesCartes[i].className = "carreau" + valeur; //Combine la sorte de carte avec la valeur aléatoire.
    }
}

//=================================================================
function exemple9()
{
    retirerLesClasses();

    let lesCartes = document.getElementsByTagName("li");

    let debut = randNumber(8) + 1;

    for(let i = 0; i < lesCartes.length; i++){

        lesCartes[i].className = "pique" + (debut + i);
    }
}

//=================================================================
function exemple10()
{
    retirerLesClasses();

    let lesCartes = document.getElementsByTagName("li");

    for(let i = 0; i < lesCartes.length; i++){

        let sorte = tabSortes[randNumber(4)];

        let valeur = randNumber(13) + 1;

        lesCartes[i].className = sorte + valeur;
    }
}



//=================================================================
// Gestion des événements des boutons
// On obtient les boutons de la page
let liste = document.getElementsByTagName("button");

for(let button of liste){
	button.onclick = function() {
		// On utilise leur Id comme nom de fonction et on appel cette fonction!!
		// window permet d'appeler une fonction dont le nom est contenu dans une chaîne de caractères. 
		window[button.getAttribute("id")].call();
	};	
}

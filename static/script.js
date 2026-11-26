function buscapokemon() {
    var pokemon = document.getElementById("pokemon").value.toLowerCase();

    var url = "https://pokeapi.co/api/v2/pokemon/" + pokemon + "";

    fetch(url)
        .then(response => response.json())
        .then(data => {

            var tela = document.getElementById("tela");
            tela.innerHTML =
                '<h2>' + data.name + '</h2>'
                + '<p> Id: ' + data.id + '</p>'
                + '<img class= "pokemon" src="' + data.sprites.other['official-artwork'].front_default + '">'
                + '<p> tipo 1 : ' + data.types['0'].type.name + '</p>'


            if (data.types[1]) {
                tela.innerHTML += '<p> tipo 2: ' + data.types[1].type.name + '</p>';
            } else {
                tela.innerHTML += '<p> Não possui segunda tipagem. </p>';
            };

            var tela2 = document.getElementById("tela2");
            tela2.innerHTML =
                '<p> habilidade 1: ' + data.abilities['0'].ability.name + '</p>'

            if (data.abilities[1]) {
                tela2.innerHTML += '<p> Habilidade 2: ' + data.abilities[1].ability.name + '</p>';
            } else {
                tela2.innerHTML += '<p> Não possui segunda habilidade.</p>';
            };

            if (data.abilities[2]) {
                tela2.innerHTML += '<p> Habilidade 3: ' + data.abilities[2].ability.name + '</p>';
            } else {
                tela2.innerHTML += '<p> Não possui terceira habilidade.</p>';
            };


            tela3.innerHTML =
                '<p> altura: ' + data.height / 10 + 'm</p>'
                + '<p> Peso: ' + data.weight / 10 + 'kg </p>'
                + '<br>'
                + '<p> atributo hp: ' + data.stats['0'].base_stat + ' </p>'
                + '<p> atributo ataque: ' + data.stats['1'].base_stat + ' </p>'
                + '<p> atributo defesa: ' + data.stats['2'].base_stat + ' </p>'
                + '<p> atributo ataque especial: ' + data.stats['3'].base_stat + ' </p>'
                + '<p> atributo defesa especial: ' + data.stats['4'].base_stat + ' </p>'
                + '<p> atributo velocidade: ' + data.stats['5'].base_stat + ' </p>'

        })

}

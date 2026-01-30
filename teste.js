
{ // INTRODUÇÃO
// Não é necessário usar o ; mas funciona
console.log("Isso é escrito no terminal");
window.alert("Isso é aquele aviso de sites estranhos que querem te infernizar de notificação")

// É o # do Javascript
// Comentário, basicamente.
/* 
    Assim
    Também
    Dá
    Para
    Comentar
*/
}

{// Variáveis + Conversão de Variáveis
// Dá sim para usar só X = 5 mas isso retorna a variável na hora, então é melhor que ponhamos:
let x = 3
// Ou
let X
X = 3
// Iteração
X = X + 3
// OU
X += 3

let string = "Bob"
console.log("Opa", string)
// Retorna "Opa" "Bob"

// Conversão de Variáveis:
X = String(X)
X += 1
console.log(X) // <-- vai dar 91 ao invés de 9 + 1 = 10
// Para saber qual tipo é a variável, use:
console.log(X, typeof X);

}

{// Integrar com HTML/CSS
document.getElementById("nome_do_ID").innerHTML = "algo" + string
/*                   ^^ Pode ser por qualquer outra categorização de HTML também
    Basicamente leva a informação do arquivo para o html, não alterando as variáveis do HTML
    mas alterando sua exibição final */ 


}
{//Input: 2 Opções
    // 1ª Opção
    let prim_opc = window.prompt("Responda:")
    console.log(prim_opc)

    // 2ª Opção [HTML Linked]
    document.getElementsById("Nome_do_botão_de_submit").onclick = function(){
        // Essa função pega o input do usuário vvvvvv e permite usos variados 
        nome_teste = document.getElementById("área_de_input_usuário").value;
        document.getElementById("Texto+Input").innerHTML = "Texto" + nome_teste + "!"
    }
}
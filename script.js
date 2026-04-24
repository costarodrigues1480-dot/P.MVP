
document.addEventListener("DOMContentLoaded",function(){

const container = document.getElementById("lista-projetos");

const meusProjetos = [
{
titulo: "Portifólio Profissional",
descricao: "Primeira versão de meu Portifólio desenvolvido com HTML,CSS e JavaScript. ",
link: "https://github.com/risoneide295-star/RRCportfolio-mvp"
},
{
titulo: "App TEA Modify",
descricao:"Aplicativo pensado para trazer recursos educacionais acessíveis e funcionais." ,
link: "https://github.com/risoneide295-star"
},
{
titulo: "Sistema de Organizaçao de Tarefas",
descricao: "Aplicação simples para organizar atividades, estudos e compromissos.",
link: "https://github.com/risoneide295-star"
}
];
meusProjetos.forEach(function (projeto) { 
const card=document.createElement("div");
card.className = "card";
card.innerHTML = ` 
<h3>${projeto.titulo}</h3> 
<p>${projeto.descricao}</p> <a href="${projeto.link}" target="_blank"><i class="fab fa-github"></i> Ver Projeto</a> `; 
container.appendChild(card);
});

});                           
const btnTop = document.getElementById("backToTop");
 window.onscroll = function() { 
if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) { btnTop.style.display = "block"; 
} else { btnTop.style.display = "none"; 
} 
}; 
btnTop.addEventListener("click", function() { 
window.scrollTo({ top: 0, behavior: 'smooth' }); 
}); 
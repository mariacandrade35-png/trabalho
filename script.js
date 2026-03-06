const btnsim = documento .getElementByid("btnsim")
const btnsNão = documento .getElementByid("btnsNão")

function aceitar(){
   alert("você aceitou namorar comigo! :)")
   location.href = "https://youtube.com/playlist?list=PL_bKAgO9uCN3pOI1BqdFrhLwzxz_mFBBf&si=cnE6h9CpVt7cWoW5"
}

function desviar(){
    btnsNão.style.position = "absolute";
}
function geraPosicao(min,max){
    retura (Math .random() * (max-min) + min) + "%";
    
}
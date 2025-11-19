 const filtrar = (valor) =>{
    if ( valor>=18) {
        return valor 
    }
 }


const idades = [11,33,77,88,1,5,40,56];

const maior = idades.filter(filtrar)  

const menor = idades.filter((valor)=>{
        if(valor<18) {
            return valor 
        }
})  



alert(idades) 
alert(maior) 
alert(menor)  
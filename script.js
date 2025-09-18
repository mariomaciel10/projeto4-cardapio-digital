let usuario = prompt("verifique seu nome")
let cadastro = prompt("Você é estudante sim/não").toLowerCase()
let prato1 = parseFloat(prompt(`

    Escolha o primeiro prato com os números entre 1 e 4: 
  1 [ nome: "Hambúrguer" preço: 20   ]
  2 [ nome: "Pizza" preco: 35        ]
  3 [ nome: "Refrigerante" preço: 5  ]
  4 [ nome: "Batata Frita" preço: 12 ]
  5            [ sair ]
`))

 if (prato1 === 5){
    alert("volte novamente.")
 } else{ 
    switch (prato1) {
        
            case 1:
            Compra1 = "Hambúrguer"
            preço1 = 20
            alert("Hambúrguer - R$ 20")
            break
        
            case 2:
            Compra1 = "Pizza"
            preço1 = 35
            alert("Pizza - R$ 35")
            break
        
            case 3:
            Compra1 = "Refrigerante"
            preço1 = 5
            alert("Refrigerante - R$ 5")
            break
        
            case 4:
            Compra1 = "Batata Frita"
            preço1 = 12
            alert("Batata Frita - R$ 12")
            break
        
            default:
            alert(`Escolha uma das opções`)
   
    }
let prato2 = parseFloat(prompt(` 
    Escolha o primeiro prato com os números entre 1 e 4: 
   1 [ nome: "Hambúrguer" preço: 20   ]
  2 [ nome: "Pizza" preco: 35        ]
  3 [ nome: "Refrigerante" preço: 5  ]
  4 [ nome: "Batata Frita" preço: 12 ]
  5            [ sair ]
`))

  if (prato2 == 5){
    ("volte novamente.")
  } else {
    switch (prato2) {
            
            case 1:
            Compra2 = "Hambúrguer"
            preço2 = 20
            alert("Hambúrguer - R$ 20")
            break
       
            case 2:
            Compra2 = "Pizza"
            preço2 = 35
            alert("Pizza - R$ 35")
            break
        
            case 3:
            Compra2 = "Refrigerante"
            preço2 = 5
            alert("Refrigerante - R$ 5")
            break
        
            case 4:
            Compra2 = "Batata Frita"
            preço2 = 12
            alert("Batata Frita - R$ 12")
            break
           default:
            alert(`Escolha uma opção`)
        }
 
let prato3 =parseFloat(prompt(`
    Escolha o primeiro prato com os números entre 1 e 4: 
   1 [ nome: "Hambúrguer" preço: 20   ]
  2 [ nome: "Pizza" preco: 35        ]
  3 [ nome: "Refrigerante" preço: 5  ]
  4 [ nome: "Batata Frita" preço: 12 ]
  5            [ sair ]
  `))
  if (prato3 == 5) {
    ("volte novamente.")
  } else {
    switch (prato2) { 
       
            case 1:
            Compra3 = "Hambúrguer"
            preço3 = 20
            alert("Hambúrguer - R$ 20")
            break
        
            case 2:
            Compra3 = "Pizza"
            preço3 = 35
            alert("Pizza - R$ 35")
            break
        
            case 3:
            Compra3 = "Refrigerante"
            preço3 = 5
            alert("Refrigerante - R$ 5")
            break
        
            case 4:
            Compra3 = "Batata Frita"
            preço3 = 12
            alert("Batata Frita - R$ 12")
            break
             default:
          alert(`Escolha uma opção`)
        }

    if (cadastro === "sim" && preço1 + preço2 + preço3 >= 50 )
        {
        alert(`agradeço a preferencia ${usuario}
        Pratos escolhidos: 
        ${Compra1} de ${preço1}
        ${Compra2} de ${preço2} 
        ${Compra3} de ${preço3}
        Total sem desconto: R$ ${preço1 + preço2 + preço3}
        Total com desconto: R$ ${preço1 + preço2 + preço3 - (((preço1 + preço2 + preço3) * 0.10) + ((preço1 + preço2 + preço3) * 0.05 ))}`)
        }  
    
    else if  (cadastro  === "não" && preço + preço2 + preço3 >= 50) 
        {
        alert(`Obrigado ${usuario}
        Pratos escolhidos: 
        ${Compra1} de ${preço1}
        ${Compra2} de ${preço2} 
        ${Compra3} de ${preço3}
        Total sem desconto: R$ ${preço1 + preço2 + preço3}
        Total com desconto: R$ ${preço1 + preço2 + preço3 - ((preço1 + preço2 + preço3) * 0.05)}`)
        }

    else if (cadastro  === "sim" && preço1 + preço2 + preço3 <= 50) 
        
          {
        alert(`Obrigado ${usuario}
        Pratos escolhidos: 
        ${Compra1} de ${preço1}
        ${Compra2} de ${preço2} 
        ${Compra3} de ${preço3}
        Total sem desconto: R$ ${preço1 + preço2 + preço3}
        Total com desconto: R$ ${preço1 + preço2 + preço3 - ((preço1 + preço2 + preço3) * 0.10)}`)
        }

    else {alert(`Obrigado ${usuario}
            Pratos escolhidos: 
            ${Compra1} de ${preço1}
            ${Compra2} de ${preço2} 
            ${Compra3} de ${preço3}
            Total sem desconto: R$ ${preço1 + preço2 + preço3} 
            Total com desonto: você não possui nenhum desconto.`)
         }  
       }    
    }
 }
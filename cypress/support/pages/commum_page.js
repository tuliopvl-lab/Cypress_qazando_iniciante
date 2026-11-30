/// <reference types="cypress" />

export default{
    acessarCadastroUsuario(){
       cy.visit('/register')
       cy.contains('h3', 'Cadastro de usuário')

    }

}
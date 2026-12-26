# Cadastro de Clientes (Fetch API + CrudCrud)

Aplicação web que cadastra (POST), lista (GET) e exclui (DELETE) clientes usando a API do
[CrudCrud](https://crudcrud.com) com `fetch`.

## Como usar

1. Acesse https://crudcrud.com e copie o endpoint gerado (algo como `https://crudcrud.com/api/<seu-id>`).
2. Abra o arquivo `scripts.js` e cole o endpoint, seguido de `/clientes`, na constante `API_URL`:

   ```js
   const API_URL = "https://crudcrud.com/api/<seu-id>/clientes";
   ```
3. Abra o `index.html` no navegador.

> O endpoint gratuito do CrudCrud **expira em 24 horas** e aceita até 100 requisições por dia.
> Para testar o projeto depois desse prazo, gere um novo endpoint em crudcrud.com e troque a constante `API_URL`.

## Arquivos

- `index.html`: formulário de cadastro e lista de clientes
- `scripts.js`: integração com a API (GET, POST e DELETE)
- `styles.css`: estilos

import criarUsuario, {validarIdade} from "./usuario.js";

const nome ="Ryan"
const idade="17"

console.log(criarUsuario(nome, idade));

console.log(validarIdade(idade));
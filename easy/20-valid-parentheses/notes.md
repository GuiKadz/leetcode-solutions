# 20-valid-parentheses

**Dificuldade:** easy
**Padrão:** Stack
**Complexidade:** O(n)

## Raciocínio

É definido uma variavel stack onde os caracter `({[` serão empilhados, outra constante de de pairs onde é definido um Record de chave string e valor string com todos os caracteres e seus pares correspondentes. Depois é definido um laco de repeticao for de caracteres na string s, nele é definido que se os caracteres `({[` estao no char da string ele puxa para a stack. Se nao ele remove o ultimo char da string e verifica se é diferente do par da stack e retorna o falso. ao final ele retorna um booleano de que a stack deve ser diferente de 0.

## O que aprendi

Como tratar strings e funcionamento de padrao de stack.

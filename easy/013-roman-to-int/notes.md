# 013-roman-to-int

**Dificuldade:** easy
**Padrão:** Hash Map + Linear Scan
**Complexidade:** O(n)

## Raciocínio

Percorrer a string da esquerda para direita comparando o valor do caractere atual com o proximo. Se o atual for menor
que o proximo, significa que é um caso de subtração (IV, IX, CM...) entao subtrai. Caso contrario, soma. A lógica funciona porque os numeros romanos sempre escrevem do maior para o menor, exceto nesses casos especiais de subtração

## O que aprendi

- O `Record<K, V>` é a forma idiomática do typescript para tipar dicionarios
- Não precisa tratar os pares especiais explicitamente, a comparacao com o proximo caractere já resolve tudo de forma genérica
- Acessar `s[i + 1]` no ultimo indice retorna `undefined` entao o `&&` antes da comparacao evita bug silencioso.

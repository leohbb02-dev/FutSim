# FutSim — migração PWA
Base: FutSim 1.0.17 Beta — Athlete Model & Control, 13/12/2026. O código do jogo foi preservado; foram adicionados manifesto, registro de service worker e ícone provisório.

## Publicar no GitHub Pages
1. Crie um repositório FutSim e envie os arquivos extraídos deste ZIP para a raiz. Não envie o ZIP fechado. Escolha a visibilidade conscientemente: GitHub Pages público expõe o código e o jogo.
2. Em Settings > Pages, selecione Deploy from a branch, main, / (root). Salve. Use a URL exibida pelo GitHub Pages.
3. No Chrome Android, abra a URL HTTPS e use o menu > Instalar app ou Adicionar à tela inicial, conforme disponível. O modo paisagem é solicitado pelo manifesto; o navegador decide se o respeita.

## Saves
Antes de mudar do HTML local para a URL, exporte um backup do universo no jogo antigo e guarde-o. Importe na versão publicada. O armazenamento do navegador é separado por origem; não apague o arquivo antigo nem os dados do navegador até testar a importação. Configurações do editor fora do universo podem precisar de exportação separada. Nunca envie saves pessoais a um repositório público.

## Atualizações
Mantenha o mesmo endereço e repositório. O service worker tenta a rede primeiro e recorre ao cache quando offline. Após uma primeira visita online completa, teste offline. Feche e reabra o app após alterações; incremente a versão CACHE do service worker se os recursos mudarem. A atualização não substitui o armazenamento local do jogo.

O laboratório Football Motion Lab no Replit é independente e não deve ser sobrescrito. Para usar Replit como host alternativo, importe os arquivos em um projeto novo e sirva-os como site estático HTTPS; não reescreva o motor. O ícone FS é provisório, não uma alteração da identidade dentro do jogo.

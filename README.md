# Gerenciador de Faturas

Aplicação web progressiva (PWA) para acompanhar faturas compartilhadas, compras parceladas, pagamentos, gastos do titular e compras recorrentes.

## Funcionalidades

- Cadastro de devedores e despesas individuais/conjuntas.
- Parcelamento, pagamentos e antecipação com desconto.
- Registro de vários pagamentos parciais por pessoa e fatura.
- Opção por pagamento para carregar excedente como crédito; por padrão, não é reaproveitado.
- Edição e exclusão de cada pagamento registrado.
- Exclusão de um devedor remove também seus pagamentos, compras e recorrências.
- Gastos do titular separados por fatura.
- Categorias para despesas individuais, conjuntas e recorrentes.
- Recorrências mensais, semanais ou anuais, com período opcional.
- Exportação de fatura como imagem.
- Backup JSON com recorrências, opção de criptografia por senha e validação na restauração.
- Lembretes semanais ou mensais para baixar backup.
- Instalação como PWA, estado online/offline e aviso de atualizações.
- Alternância entre tema claro e escuro.
- Aparência com animações configuráveis e suporte à redução de movimento do sistema.
- Recursos visuais locais, sem dependência de CDNs para abrir o aplicativo offline.

## Usar online

https://viniciusfrosa.github.io/Gerenciador-de-Faturas/

## Executar localmente

Requer Python 3 para servir os arquivos estáticos:

```bash
git clone https://github.com/viniciusfrosa/Gerenciador-de-Faturas.git
cd Gerenciador-de-Faturas
python3 -m http.server 8080
```

Acesse `http://localhost:8080`.

O CSS estático é gerado com o Tailwind standalone 3.4.17 a partir de `tailwind.input.css`, `index.html` e dos módulos JavaScript:

```bash
tailwindcss -i tailwind.input.css -o app.css --config tailwind.config.js --minify
```

O executável standalone não faz parte do repositório; instale no `PATH` a versão 3.4.17 publicada pelo projeto Tailwind para regenerar `app.css`.

## Dados e recorrências

As informações ficam no armazenamento local do navegador (`localStorage`); não são enviadas a um servidor nem sincronizadas entre dispositivos. Faça backups em **Configurações > Backup & Restauração** antes de limpar os dados do navegador ou trocar de dispositivo. Backups criptografados usam AES-GCM e PBKDF2; a senha não pode ser recuperada.

Os estilos, ícones e o desenho da fatura são processados localmente. A exportação como imagem não depende de biblioteca ou fonte hospedada por terceiros.

As recorrências são locais ao navegador/dispositivo. Ao abrir o app, os lançamentos vencidos são gerados uma única vez para cada ocorrência e incluídos nos arquivos de backup. Os lembretes de backup só aparecem quando o app é aberto; o navegador não pode baixar arquivos enquanto o app estiver fechado.

## Testes

Com Node.js 18 ou superior:

```bash
npm test
```

## Licença

MIT. Consulte [LICENSE](LICENSE).

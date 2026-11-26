# BinanceUSDT Angola

Aplicação demonstrativa para gestão de pedidos de compra e liquidação de USDT em AOA. Stack: Next.js 14 App Router, TypeScript, Tailwind CSS e armazenamento JSON local. Não usa Supabase nem Resend.

## Executar
1. Instala Node.js 20+.
2. `npm install`
3. Copia `.env.example` para `.env.local` e altera os segredos.
4. `npm run dev` e abre http://localhost:3000.

A base local é criada automaticamente em `data/store.json`. Em Vercel usa `/tmp/binance-usdt-angola-db.json`, que é efémero: os dados podem desaparecer em reinícios/novas instâncias. Para produção real, substitui por uma base de dados durável e armazenamento partilhado.

## Acessos privados
- Equipa: `/acesso-equipa`
- Super Admin: `/controle-mestre`
- Credenciais iniciais de desenvolvimento: `admin@binanceusdtangola.local` / `TrocaEstaSenha!2026` / PIN `739164`. Define valores próprios em `.env.local` antes de qualquer utilização real. Estes dados não são mostrados aos clientes na interface pública.

## Segurança e limitações importantes
- Palavras-passe são guardadas com bcrypt, nunca em texto simples. O painel não revela palavras-passe; pedidos de recuperação são registados e o administrador pode definir uma senha temporária manualmente por um canal seguro. Não é tecnicamente seguro nem possível recuperar a senha original a partir do hash.
- Sessões usam cookie HttpOnly assinado. Para produção, configura HTTPS, `SESSION_SECRET` forte, rate limiting, auditoria, proteção CSRF adicional e base de dados durável.
- A cotação tenta consultar Binance USDT/BRL e converte para AOA usando `AOA_PER_BRL`; se falhar, usa o preço manual configurado pelo administrador. Não é uma cotação oficial nem garantia de execução.
- Comprovativos são recebidos como texto/referência neste MVP; não há upload binário de documentos.
- Esta aplicação não é afiliada à Binance. Confirma requisitos legais, cambiais, fiscais, KYC/AML e licenças aplicáveis em Angola antes de operar.
